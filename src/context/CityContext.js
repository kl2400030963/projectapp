import React, { createContext, useContext, useState } from 'react';
import * as svc from '../services/cityService';

const CityContext = createContext(null);

export const CityProvider = ({ children }) => {
  const [services,       setServices]       = useState(svc.getServices());
  const [infrastructure, setInfrastructure] = useState(svc.getInfrastructure());
  const [amenities]                         = useState(svc.getAmenities());
  const [issues,         setIssues]         = useState(svc.getIssues());
  const [feedback,       setFeedback]       = useState(svc.getFeedback());

  return (
    <CityContext.Provider value={{
      services,       saveService:        (item) => setServices(svc.saveService(item)),
      infrastructure, saveInfrastructure: (item) => setInfrastructure(svc.saveInfrastructure(item)),
      amenities,
      issues,         addIssue:           (item) => setIssues(svc.addIssue(item)),
                      updateIssueStatus:  (id, status) => setIssues(svc.updateIssueStatus(id, status)),
      feedback,       addFeedback:        (item) => setFeedback(svc.addFeedback(item)),
    }}>
      {children}
    </CityContext.Provider>
  );
};

export const useCity = () => useContext(CityContext);
