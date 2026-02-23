import React, { useState } from 'react'

interface FileUploadProps {
    onFileSelect: (file: File | null) => void
}

export default function FileUpload({ onFileSelect }: FileUploadProps) {
    const [selectedFileName, setSelectedFileName] = useState<string | null>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0]
            setSelectedFileName(file.name)
            onFileSelect(file)
        } else {
            setSelectedFileName(null)
            onFileSelect(null)
        }
    }

    return (
        <div className="file-upload-wrapper">
            <label className="file-upload-label">
                첨부파일 선택
                <input type="file" onChange={handleFileChange} />
            </label>
            {selectedFileName && <span className="file-name">{selectedFileName}</span>}

            <style>{`
        .file-upload-wrapper {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin: 1rem 0;
        }
        .file-upload-label {
          background: rgba(255, 255, 255, 0.1);
          border: 1px dashed rgba(255, 255, 255, 0.4);
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          cursor: pointer;
          color: #fff;
          transition: all 0.2s;
        }
        .file-upload-label:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        .file-upload-label input {
          display: none;
        }
        .file-name {
          color: #cbd5e0;
          font-size: 0.9rem;
          background: rgba(0, 0, 0, 0.2);
          padding: 0.4rem 0.8rem;
          border-radius: 4px;
        }
      `}</style>
        </div>
    )
}
