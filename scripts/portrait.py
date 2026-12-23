import sys
from PIL import Image, ImageOps, ImageFilter
src,out=sys.argv[1],sys.argv[2]
cut=Image.open(src).convert("RGBA")
bbox=cut.getchannel("A").point(lambda a:255 if a>40 else 0).getbbox()
cut=cut.crop(bbox)
a=cut.getchannel("A").filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1.2)); cut.putalpha(a)
W,H=800,1000
# person fills ~88% height, bottom aligned, centered
sc=min(H*0.9/cut.height, W*0.95/cut.width); cut=cut.resize((round(cut.width*sc),round(cut.height*sc)),Image.LANCZOS)
g=ImageOps.autocontrast(ImageOps.grayscale(cut.convert("RGB")),cutoff=1)
duo=ImageOps.colorize(g,black="#11151C",white="#F8F5EF",mid="#80838F").convert("RGBA")
duo.putalpha(cut.getchannel("A"))
bg=Image.new("RGBA",(W,H),"#D9CBB0")
bg.alpha_composite(duo,((W-duo.width)//2,H-duo.height))
bg.convert("RGB").resize((480,600),Image.LANCZOS).save(out,quality=86)
