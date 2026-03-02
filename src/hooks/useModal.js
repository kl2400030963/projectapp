import { useState } from 'react';

const useModal = () => {
  const [modal, setModal] = useState(null);
  const [form,  setForm]  = useState({});

  const openModal  = (type, data = {}) => { setModal(type); setForm(data); };
  const closeModal = ()                 => { setModal(null); setForm({}); };

  return { modal, form, setForm, openModal, closeModal };
};

export default useModal;
