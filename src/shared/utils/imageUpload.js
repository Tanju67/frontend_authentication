export const imageUpload = async (e, cb) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.readAsDataURL(file);

  reader.onload = async () => {
    const base64Image = reader.result;
    cb(base64Image);
  };
};

export default imageUpload;
