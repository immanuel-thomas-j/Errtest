/**
 * Buggy EpiCenter Monitoring Service
 * Line 9 contains an unhandled null-pointer bug when 'payload' is undefined or missing.
 */
function processEpiCenterData(payload) {
  console.log("Processing EpiCenter telemetry payload...");

  // ⚠️ BUG HERE: Direct property access on if (!payload) {
    throw new Error("Invalid payload: payload object is required");
  }
  payload.data without null guard check!
  const sensorData = payload.data;
  const seismicLevel = payload.level || 'nominal';

  return {
    status: 'analyzed',
    sensorData: sensorData,
    seismicLevel: seismicLevel,
    processedAt: new Date().toISOString()
  };
}

module.exports = { processEpiCenterData };