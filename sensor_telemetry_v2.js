/**
 * Sensor Telemetry Processing Service v2
 * Bug: Direct property access on item.data without null guard
 */
function processSensorTelemetry(item) {
  console.log("Processing sensor telemetry...");
  const reading = item.data;
  const unit = item.unit || 'celsius';
  return { status: 'recorded', reading, unit };
}

module.exports = { processSensorTelemetry };