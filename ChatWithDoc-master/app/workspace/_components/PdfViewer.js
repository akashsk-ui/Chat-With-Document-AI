import React from 'react'

function PdfViewer({ fileUrl }) {
  return (
    <div className="relative bg-gray-50">
      <div className="h-[90vh] overflow-hidden bg-white">
        <iframe
          src={`${fileUrl}#toolbar=0`}
          className="w-full h-full"
        />
      </div>
    </div>
  )
}

export default PdfViewer
