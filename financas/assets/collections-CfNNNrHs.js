import{J as t}from"./brain-Cj6RW9Uk.js";const o=new Map;function l(c){let e=o.get(c.slug);return e||(e=t(c),e.catch(()=>o.delete(c.slug)),o.set(c.slug,e)),e}export{l as c};
