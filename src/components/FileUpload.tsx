import React from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onUpload: (files: FileList) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, className }) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      onUpload(event.target.files);
    }
  };

  return (
    <div className={`file-upload-container ${className}`} aria-label="file upload">
      <input 
        type="file" 
        onChange={handleFileChange} 
        className="block w-full text-sm text-gray-500
          file:mr-4 file:py-2 file:px-4
          file:rounded-full file:border-0
          file:text-sm file:font-semibold
          file:bg-blue-50 file:text-blue-700
          hover:file:bg-blue-100
        "
      />
    </div>
  );
};

FileUpload.propTypes = {
  onUpload: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default FileUpload;