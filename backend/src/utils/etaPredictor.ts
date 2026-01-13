import { IDelayReport } from '../modules/delays/delay.model';

export interface ETAPrediction {
  trainNumber: string;
  fromStationId: string;
  toStationId: string;
  estimatedDepartureTime: string;
  estimatedArrivalTime: string;
  confidenceScore: number;
  delayMinutes: number;
  notes: string;
}

/**
 * Predict ETA based on schedule and recent delay reports
 */
export const predictETA = (
  trainNumber: string,
  scheduledDeparture: string,
  scheduledArrival: string,
  recentDelays: IDelayReport[]
): ETAPrediction => {
  // Filter delays for this train in the last 7 days
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const relevantDelays = recentDelays.filter(
    (d) =>
      d.trainNumber === trainNumber &&
      new Date(d.createdAt) >= sevenDaysAgo
  );

  let avgDelay = 0;
  let confidenceScore = 0.5; // Base confidence

  if (relevantDelays.length > 0) {
    avgDelay = Math.round(
      relevantDelays.reduce((sum, d) => sum + d.delayMinutes, 0) /
        relevantDelays.length
    );

    // Increase confidence with more data points
    confidenceScore = Math.min(0.95, 0.5 + (relevantDelays.length * 0.05));
  }

  // Parse times
  const depHours = parseInt(scheduledDeparture.substring(0, 2), 10);
  const depMins = parseInt(scheduledDeparture.substring(2, 4), 10);
  const arrHours = parseInt(scheduledArrival.substring(0, 2), 10);
  const arrMins = parseInt(scheduledArrival.substring(2, 4), 10);

  // Calculate new times with delay
  const depDate = new Date();
  depDate.setHours(depHours, depMins + avgDelay, 0);

  const arrDate = new Date();
  arrDate.setHours(arrHours, arrMins + avgDelay, 0);

  const estimatedDeparture = `${String(depDate.getHours()).padStart(2, '0')}${String(
    depDate.getMinutes()
  ).padStart(2, '0')}`;
  const estimatedArrival = `${String(arrDate.getHours()).padStart(2, '0')}${String(
    arrDate.getMinutes()
  ).padStart(2, '0')}`;

  return {
    trainNumber,
    fromStationId: '',
    toStationId: '',
    estimatedDepartureTime: estimatedDeparture,
    estimatedArrivalTime: estimatedArrival,
    confidenceScore,
    delayMinutes: avgDelay,
    notes:
      relevantDelays.length === 0
        ? 'No recent delay data available'
        : `Based on ${relevantDelays.length} delay report(s)`,
  };
};
