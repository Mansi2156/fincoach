import React from 'react';

const Loader = ({ fullPage = false }) => {
  if (fullPage) {
    return (
      <div className="loader-fullpage">
        <div className="loader-spinner" />
      </div>
    );
  }
  return <div className="loader-spinner" />;
};

export default Loader;
