// Photo ke choto JPEG kore Firestore-e rakhar jonno (Firebase Storage lagbe na)
export async function toPhoto(file){
  if(!file.type.startsWith("image/")) throw new Error("শুধু ছবি (JPG/PNG) দাও।");
  const url=URL.createObjectURL(file), img=new Image();
  try{ img.src=url; await img.decode(); }catch{ throw new Error("ছবিটা পড়া যায়নি, অন্য JPG/PNG দাও।"); }
  finally{ URL.revokeObjectURL(url); }
  const k=Math.min(1,400/Math.max(img.width,img.height)), c=document.createElement("canvas");
  c.width=Math.round(img.width*k); c.height=Math.round(img.height*k);
  const x=c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,c.width,c.height); x.drawImage(img,0,0,c.width,c.height);
  return c.toDataURL("image/jpeg",0.8);
}
