from PIL import Image,ImageDraw,ImageFont
import re, json, base64, io
from pathlib import Path
font='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
label=ImageFont.truetype(font,16)
small=ImageFont.truetype(font,10)
colors=['#162B47','#24456B','#926222']
sections=[]
for block in Path('src/stories.txt').read_text().strip().split('\n@'):
    lines=block.lstrip('@').splitlines()
    path=lines[0].strip('/').replace('/','-')
    for i,line in enumerate(lines[1:]):
        if not line.strip(): continue
        h,steps,p=line.split('|')
        sections.append((path,i+1,steps.split(' / ')))
manifest=[{} for _ in range(4)]
for k,(path,j,steps) in enumerate(sections):
    W,H=560,250
    # Illustration, not a data chart: three contextual stages, varying composition.
    dark=k%3==1
    bg='#152841' if dark else '#F2F5F8'
    fg='#F7F9FC' if dark else '#152841'
    card='#253E5A' if dark else '#FFFFFF'
    stroke='#365775' if dark else '#D8E2EC'
    accent='#F9B64F' if dark else '#BB690F'
    im=Image.new('RGB',(W,H),bg);d=ImageDraw.Draw(im)
    d.rounded_rectangle((15,15,545,235),radius=18,outline=stroke,width=1)
    # visual variations: cards arranged along a progression
    ys=[49,49,49] if k%3==0 else ([58,43,28] if k%3==1 else [30,48,66])
    for n,(y,step) in enumerate(zip(ys,steps)):
        x=26+n*177
        d.rounded_rectangle((x,y,x+154,y+146),radius=14,fill=card,outline=stroke,width=1)
        cx=x+77; cy=y+43
        d.ellipse((cx-19,cy-19,cx+19,cy+19),fill=accent if n==2 else None,outline=accent,width=2)
        c='#162B47' if n==2 else accent
        # different concept badges via geometric forms
        mode=(sum(ord(v) for v in step)+n)%5
        if mode==0:
            d.ellipse((cx-8,cy-8,cx+4,cy+4),outline=c,width=2);d.line((cx+3,cy+3,cx+10,cy+10),fill=c,width=2)
        elif mode==1:
            d.line((cx-9,cy+6,cx-3,cy,cx+1,cy+4,cx+9,cy-6),fill=c,width=2)
        elif mode==2:
            for z in range(3):d.rectangle((cx-9+z*7,cy+7-(z+1)*5,cx-5+z*7,cy+7),fill=c)
        elif mode==3:
            d.rounded_rectangle((cx-9,cy-7,cx+9,cy+7),radius=3,outline=c,width=2);d.line((cx-5,cy,cx-1,cy+4,cx+6,cy-4),fill=c,width=2)
        else:
            d.line((cx,cy-10,cx,cy+10),fill=c,width=2);d.line((cx-10,cy,cx+10,cy),fill=c,width=2)
        words=step.split(); rows=[]; line=''
        for w in words:
            t=(line+' '+w).strip()
            if d.textlength(t,font=label)>140 and line: rows.append(line);line=w
            else: line=t
        if line:rows.append(line)
        for q,l in enumerate(rows): d.text((cx,y+83+q*18),l,font=label,fill=fg,anchor='mt')
        if n<2:
            ax=x+160;ay=y+73
            d.line((ax,ay,ax+10,ay),fill=accent,width=2);d.line((ax+6,ay-4,ax+10,ay,ax+6,ay+4),fill=accent,width=2)
    # preserve legibility while compact
    buf=io.BytesIO();im.save(buf,format='WEBP',lossless=True,method=6)
    manifest[k%4][f'{path}-{j}.webp']=base64.b64encode(buf.getvalue()).decode()
for i,m in enumerate(manifest):
    Path(f'src/story-visuals-{i}.json').write_text(json.dumps(m,separators=(',',':')))
print('Created',len(sections),'unique WebP diagrams',sum(Path(f'src/story-visuals-{i}.json').stat().st_size for i in range(4)),'bytes encoded')
