import * as fs from 'fs';
require('dotenv').config()

export class FileUpload  {

  public uploadFiles(folderPath: string, fileName: string, files: any[]): any[] {
      fileName=fileName.replace(/ /g,"_");
      const fileUploadPath = "../public_html/upload/"+ folderPath+"/"+fileName;
      if (!fs.existsSync(fileUploadPath)){
        fs.mkdirSync(fileUploadPath, { recursive: true });
      }else{
        fs.rmdirSync(fileUploadPath, { recursive: true });
        fs.mkdirSync(fileUploadPath, { recursive: true });
      }
      let fileList:any[] = [];
      let countVal = 0;
      const uploadedFilePath = process.env.UPLOADED_FILE_PATH;
      const fullpath = uploadedFilePath+folderPath+"/"+fileName;

      for (let file of files) {
        countVal++;
        const uploadedFileName = fileName+"_"+countVal;
        const ext = file.name.split('.').pop();
        const reader = fs.createReadStream(file.path);
        let fileSavingPath = `${fileUploadPath}/${uploadedFileName.toString()}.${ext}`;
        const upStream = fs.createWriteStream(fileSavingPath);
        let serverPath = `${fullpath}/${uploadedFileName.toString()}.${ext}`;
        let imageObject = {
          src: serverPath
        }
        fileList.push(imageObject);
        reader.pipe(upStream);
        }
      return fileList;      
  }
}