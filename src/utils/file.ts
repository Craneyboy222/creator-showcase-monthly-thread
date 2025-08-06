import fs from 'fs';
import path from 'path';

export const uploadFile = (file: any, uploadPath: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    const fileName = `${Date.now()}-${file.originalname}`;
    const filePath = path.join(uploadPath, fileName);

    fs.writeFile(filePath, file.buffer, (err) => {
      if (err) return reject(err);
      resolve(fileName);
    });
  });
};

export const deleteFile = (filePath: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    fs.unlink(filePath, (err) => {
      if (err) return reject(err);
      resolve();
    });
  });
};
