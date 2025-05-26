import React from 'react';

interface NamespaceManagerProps {
  userType: string;
  departmentId: string;
  namespaceType: string;
}

const NamespaceManager: React.FC<NamespaceManagerProps> = ({ userType, departmentId, namespaceType }) => {
  return (
    <div>
      <h2>Namespace Manager</h2>
      <p>User Type: {userType}</p>
      <p>Department ID: {departmentId}</p>
      <p>Namespace Type: {namespaceType}</p>
    </div>
  );
};

export default NamespaceManager; 