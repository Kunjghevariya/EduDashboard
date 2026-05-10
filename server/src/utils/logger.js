const getTimeStamp = () => {
  return new Date().toISOString();
};

export const logger = {
  info: (message) => {
    console.log(
      `[INFO] ${getTimeStamp()} - ${message}`
    );
  },

  success: (message) => {
    console.log(
      `[SUCCESS] ${getTimeStamp()} - ${message}`
    );
  },

  warning: (message) => {
    console.warn(
      `[WARNING] ${getTimeStamp()} - ${message}`
    );
  },

  error: (message) => {
    console.error(
      `[ERROR] ${getTimeStamp()} - ${message}`
    );
  },
};