const CardTutorial = ({ title, description, videoUrl }) => {
  return (
    <div className="bg-white shadow rounded p-4 m-2 max-w-sm">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-700 mb-4">{description}</p>
      {videoUrl && (
        <iframe
          className="w-full h-48"
          src={videoUrl}
          title={title}
          allowFullScreen
        ></iframe>
      )}
    </div>
  );
};

export default CardTutorial;
