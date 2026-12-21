Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
public static class PortraitEditor {
 public static void Edit(string input, string output) {
  using(var source = new Bitmap(input))
  using(var image = new Bitmap(source.Width,source.Height,PixelFormat.Format32bppArgb)) {
   using(var g = Graphics.FromImage(image)) g.DrawImageUnscaled(source,0,0);
   int w=image.Width,h=image.Height,stride=w*4;
   var box=new Rectangle(0,0,w,h);
   var bits=image.LockBits(box,ImageLockMode.ReadWrite,PixelFormat.Format32bppArgb);
   byte[] pixels=new byte[stride*h];
   Marshal.Copy(bits.Scan0,pixels,0,pixels.Length);
   bool[] seen=new bool[w*h], bg=new bool[w*h];
   int[] queue=new int[w*h]; int head=0,tail=0;
   Action<int> visit = i => {
    if(i<0 || i>=w*h || seen[i]) return;
    seen[i]=true; int p=i*4;
    int b=pixels[p],g=pixels[p+1],r=pixels[p+2];
    if(Math.Min(r,Math.Min(g,b))>110 && Math.Max(r,Math.Max(g,b))-Math.Min(r,Math.Min(g,b))<30) {
     bg[i]=true; queue[tail++]=i;
    }
   };
   for(int x=0;x<w;x++) visit(x);
   for(int y=0;y<h;y++){visit(y*w);visit(y*w+w-1);}
   while(head<tail){int i=queue[head++]; if(i%w>0)visit(i-1);if(i%w<w-1)visit(i+1);visit(i-w);visit(i+w);}
   // Remove the remaining neutral gray matte along the connected background edge.
   bool[] edge = new bool[w*h];
   for(int i=0;i<w*h;i++) {
    if(bg[i]) continue;
    int x=i%w,y=i/w;
    for(int dy=-2;dy<=2;dy++) for(int dx=-2;dx<=2;dx++) {
     int xx=x+dx,yy=y+dy;
     if(xx>=0 && xx<w && yy>=0 && yy<h && bg[yy*w+xx]) edge[i]=true;
    }
   }
   for(int i=0;i<w*h;i++){
    int p=i*4;
    if(bg[i]) {pixels[p]=58;pixels[p+1]=94;pixels[p+2]=83;}
    else if(edge[i]) {
     int b=pixels[p],g=pixels[p+1],r=pixels[p+2];
     double lum=(r+g+b)/3.0;
     double neutral=Math.Max(0,1-(Math.Max(r,Math.Max(g,b))-Math.Min(r,Math.Min(g,b)))/40.0);
     double matte=Math.Max(0,Math.Min(1,(lum-45)/160.0))*neutral;
     pixels[p]=(byte)Math.Max(0,Math.Min(255,b+(58-205)*matte));
     pixels[p+1]=(byte)Math.Max(0,Math.Min(255,g+(94-205)*matte));
     pixels[p+2]=(byte)Math.Max(0,Math.Min(255,r+(83-205)*matte));
    }
    else {
     // Gentle warmth, retaining the original facial detail.
     pixels[p+2]=(byte)Math.Min(255,pixels[p+2]*1.015);
    }
   }
   Marshal.Copy(pixels,0,bits.Scan0,pixels.Length);
   image.UnlockBits(bits);
   var codec=Array.Find(ImageCodecInfo.GetImageEncoders(), c=>c.MimeType=="image/jpeg");
   using(var opts=new EncoderParameters(1)){
    opts.Param[0]=new EncoderParameter(System.Drawing.Imaging.Encoder.Quality,96L);
    image.Save(output,codec,opts);
   }
  }
 }
}
"@
[PortraitEditor]::Edit((Resolve-Path aswinprofile-original.jpeg).Path, (Join-Path (Get-Location) 'public/aswinprofile.jpeg'))


