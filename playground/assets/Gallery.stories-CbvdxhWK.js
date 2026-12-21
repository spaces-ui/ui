import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{i as r,n as i,t as a}from"./constants-2RT9JEP0.js";import{n as o,t as s}from"./createStoryParameters-CR1WVSgf.js";import{n as c,r as l}from"./getValueByKey-C-8dyqcm.js";import{n as u,t as d}from"./Gallery-8MRMmva0.js";var f=t({Playground:()=>h,__namedExportsOrder:()=>g,default:()=>m}),p,m,h,g;function _(){return(_=e((()=>{l(),r(),o(),u(),p=n(),m={title:`Data Display/Gallery`,component:d,parameters:s(`Gallery`,a,i,{liveCodeEditor:{scope:{getValueByKey:c}}}),tags:[`Data display`]},h=e=>(0,p.jsxs)(d,{...e,style:{width:800,height:400,maxWidth:`100%`,maxHeight:`100%`,border:`1px solid black`,...e.style},slideWidth:`90%`,"aria-label":`Gallery with a picture`,slideLabel:(e,t)=>{let n=c(e,{0:`Picture with two bears`,1:`Red background`,2:`Accent background`},``);return`${e+1} of ${t} ${n}`},children:[(0,p.jsx)(`img`,{src:`https://placebear.com/1024/640`,style:{display:`block`},alt:`Two bears`}),(0,p.jsx)(`div`,{style:{backgroundColor:`var(--spaces--color_background_negative)`}}),(0,p.jsx)(`div`,{style:{backgroundColor:`var(--spaces--color_background_accent)`}})]}),g=[`Playground`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(args: GalleryProps) => (
  <Gallery
    {...args}
    style={{
      width: 800,
      height: 400,
      maxWidth: '100%',
      maxHeight: '100%',
      border: '1px solid black',
      ...args.style,
    }}
    slideWidth="90%"
    aria-label="Gallery with a picture"
    slideLabel={(index, slidesCount) => {
      const additionLabel = getValueByKey(
        index,
        {
          0: 'Picture with two bears',
          1: 'Red background',
          2: 'Accent background',
        },
        '',
      );
      return \`\${index + 1} of \${slidesCount} \${additionLabel}\`;
    }}
  >
    <img src="https://placebear.com/1024/640" style={{ display: 'block' }} alt="Two bears" />
    <div style={{ backgroundColor: 'var(--spaces--color_background_negative)' }} />
    <div style={{ backgroundColor: 'var(--spaces--color_background_accent)' }} />
  </Gallery>
)`,...h.parameters?.docs?.source}}}})))()}export{h as n,_ as r,f as t};