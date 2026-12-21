export const setup = () => {
  // to make sure date-related tests do not
  // give different results depending on the time zone of the machine
  // they run on.
  // UTC is chosen to simplify debugging date tests and not
  // get confused when the local zone (+03) should show the next day
  // while the logs show the previous one.
  process.env.TZ = 'UTC';
};
