import * as fs from 'fs';

export class FileUpload  {

  public uploadFiles(folderPath: string, fileName: string, files: any[]): any[] {
      fileName=fileName.replace(/ /g,"_");
      const fileUploadPath = "upload/"+ folderPath+"/"+fileName;
      if (!fs.existsSync(fileUploadPath)){
        fs.mkdirSync(fileUploadPath, { recursive: true });
      }else{
        fs.rmdirSync(fileUploadPath, { recursive: true });
        fs.mkdirSync(fileUploadPath, { recursive: true });
      }
      let fileList:any[] = [];
      let countVal = 0;
      for (let file of files) {
        countVal++;
        const uploadedFileName = fileName+"_"+countVal;
        const ext = file.name.split('.').pop();
        const reader = fs.createReadStream(file.path);
        let serverPath = `${fileUploadPath}/${uploadedFileName.toString()}.${ext}`;
        fileList.push(serverPath);
        const upStream = fs.createWriteStream(serverPath);
        reader.pipe(upStream);
        }
      return fileList;      
  }
}