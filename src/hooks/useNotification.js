import { useState } from 'react';

const useNotification = () => {
  const [notification, setNotification] = useState(null);

  const notify = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  return { notification, notify };
};

export default useNotification;
