const axios = require('axios');
const { FRIGATE, MQTT } = require('../constants')();

const frigate = this;

module.exports.subLabel = async (topic, id, best) => {
  console.verbose(
    `FRIGATE.URL: ${FRIGATE.URL}; FRIGATE.UPDATE_SUB_LABELS: ${FRIGATE.UPDATE_SUB_LABELS}; best.length: ${best.length}`
  );
  if (!FRIGATE.URL || !FRIGATE.UPDATE_SUB_LABELS || !best.length) return;
  const names = best
    .map(({ name }) => name)
    .sort()
    .join(', ');
  const confidences = Math.max(...best.map(({ confidence }) => confidence)) / 100;
  if (confidences < 0 || confidences > 1) {
    throw new Error(
      `Confidences must be greater than 0 and smaller than 1, but now it's ${confidences}`
    );
  }
  await axios({
    method: 'post',
    url: `${this.topicURL(topic)}/api/events/${id}/sub_label`,
    data: { subLabel: names, subLabelScore: confidences },
  }).catch((error) =>
    console.error(`post sublabel to frigate for event ${id} error: ${error.message}`)
  );
};

// CHANGED: Added function to find and update sub_label for snapshot-based matches
// Queries Frigate API to find the most recent person/face event for the camera
module.exports.subLabelForSnapshot = async (camera, best) => {
  if (!FRIGATE.URL || !FRIGATE.UPDATE_SUB_LABELS || !best.length) return;
  
  try {
    // Query Frigate for recent person/face events from this camera
    const response = await axios({
      method: 'get',
      url: `${FRIGATE.URL}/api/events`,
      params: {
        cameras: camera,
        labels: 'person,face',
        limit: 10,
        has_snapshot: 1,
      },
      timeout: 5000,
    });
    
    const events = Array.isArray(response.data) ? response.data : [];
    if (events.length === 0) {
      console.verbose(`No recent person/face events found for camera ${camera}`);
      return;
    }
    
    // Use the most recent event (first in list, as Frigate returns newest first)
    const event = events[0];
    const eventId = event.id;
    const topic = `frigate/${camera}`;
    
    console.verbose(`Found event ${eventId} for camera ${camera}, sending sub_label update`);
    await this.subLabel(topic, eventId, best);
  } catch (error) {
    console.verbose(`Could not find Frigate event for snapshot match: ${error.message}`);
    throw error;
  }
};

module.exports.checks = async ({
  id,
  frigateEventType: type,
  topic,
  label,
  camera,
  area,
  zones,
  PROCESSING,
  IDS,
}) => {
  try {
    if (!FRIGATE.URL) throw Error('Frigate URL not configured');

    const cameraMatch = FRIGATE.ZONES
      ? FRIGATE.ZONES.filter(({ CAMERA }) => camera === CAMERA).length
        ? FRIGATE.ZONES.filter(({ CAMERA }) => camera === CAMERA)[0]
        : false
      : false;

    if (FRIGATE.CAMERAS.length > 0 && !FRIGATE.CAMERAS.includes(camera) && !cameraMatch) {
      return `${id} - ${camera} not on approved list`;
    }

    if (FRIGATE.ZONES) {
      if (cameraMatch) {
        const [match] = FRIGATE.ZONES.filter(
          ({ CAMERA, ZONE }) => camera === CAMERA && zones.includes(ZONE)
        );

        if (!match) {
          return `${id} - ${camera} zone not on approved list`;
        }
      }
    }

    if (PROCESSING && type === 'update') {
      return `${id} - still processing previous request`;
    }

    if (type === 'end') {
      return `${id} - skip processing on ${type} events`;
    }

    if (!FRIGATE.LABELS.includes(label)) {
      return `${id} - ${label} label not in (${FRIGATE.LABELS.join(', ')})`;
    }

    if (FRIGATE.MIN_AREA > area) {
      return `skipping object area smaller than ${FRIGATE.MIN_AREA} (${area})`;
    }

    if (IDS.includes(id)) {
      return `already processed ${id}`;
    }

    await frigate.status(topic);

    return true;
  } catch (error) {
    throw new Error(error.message);
  }
};

module.exports.status = async (topic) => {
  try {
    const request = await axios({
      method: 'get',
      url: `${this.topicURL(topic)}/api/version`,
      timeout: 5 * 1000,
    });
    return request.data;
  } catch (error) {
    throw new Error(`frigate status error: ${error.message}`);
  }
};

module.exports.topicURL = (topic) => {
  try {
    if (typeof FRIGATE.URL === 'string') return FRIGATE.URL;
    return FRIGATE.URL[MQTT.TOPICS.FRIGATE.indexOf(topic)];
  } catch (error) {
    error.message = `frigate topic url error: ${error.message}`;
    throw error;
  }
};
