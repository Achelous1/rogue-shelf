(()=>{var Ee=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var I1=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function di(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function Kt(n,t,e){return Math.max(t,Math.min(e,n))}function ah(n,t){return(n%t+t)%t}function P1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function L1(n,t,e){return n!==t?(e-n)/(t-n):0}function Cr(n,t,e){return(1-e)*n+e*t}function D1(n,t,e,i){return Cr(n,t,1-Math.exp(-e*i))}function U1(n,t=1){return t-Math.abs(ah(n,t*2)-t)}function N1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function F1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function B1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function O1(n,t){return n+Math.random()*(t-n)}function z1(n){return n*(.5-Math.random())}function k1(n){n!==void 0&&(uu=n);let t=uu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function V1(n){return n*Er}function G1(n){return n*Hs}function H1(n){return(n&n-1)===0&&n!==0}function W1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function X1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function q1(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),f=r((t-i)/2),d=a((t-i)/2),h=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*f,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*f,o*c);break;case"ZXZ":n.set(l*f,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*h,o*c);break;case"YXY":n.set(l*h,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*h,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function lh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lf(){let n=Ur("canvas");return n.style.display="block",n}function Gi(n){n in fu||(fu[n]=!0,console.warn(n))}function Df(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Uf(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Nf(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function Y1(){let n={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Lr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ss]:{primaries:t,whitePoint:i,transfer:Lr,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),n}function pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function hc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function fc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ki.fromArray(n,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),u=i.dot(Ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function wc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function o0(n,t,e,i,s,r,a,o){let l;if(t.side===He?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===mi,o),l===null)return null;$o.copy(o),$o.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo($o);return c<e.near||c>e.far?null:{distance:c,point:$o.clone(),object:n}}function Ko(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,qo),n.getVertexPosition(l,Yo),n.getVertexPosition(c,Zo);let u=o0(n,t,e,i,qo,Yo,Zo,Au);if(u){let f=new B;fi.getBarycoord(Au,qo,Yo,Zo,f),s&&(u.uv=fi.getInterpolatedAttribute(s,o,l,c,f,new St)),r&&(u.uv1=fi.getInterpolatedAttribute(r,o,l,c,f,new St)),a&&(u.normal=fi.getInterpolatedAttribute(a,o,l,c,f,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};fi.getNormal(qo,Yo,Zo,d.normal),u.face=d,u.barycoord=f}return u}function ms(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function je(n){let t={};for(let e=0;e<n.length;e++){let i=ms(n[e]);for(let s in i)t[s]=i[s]}return t}function a0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ch(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}function ta(n,t,e,i,s,r){zs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Sr.x=r*zs.x-s*zs.y,Sr.y=s*zs.x+r*zs.y):Sr.copy(zs),n.copy(t),n.x+=Sr.x,n.y+=Sr.y,n.applyMatrix4(Of)}function sa(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(ba.fromBufferAttribute(o,s),Ta.fromBufferAttribute(o,r),e.distanceSqToSegment(ba,Ta,Ic,Uu)>i)return;Ic.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ic);if(!(c<t.near||c>t.far))return{distance:c,point:Uu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}function Ou(n,t,e,i,s,r,a){let o=zc.distanceSqToPoint(n);if(o<e){let l=new B;zc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function hh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,h*=u,s(a,o,d,h)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}function zu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function p0(n,t){let e=1-n;return e*e*t}function m0(n,t){return 2*(1-n)*n*t}function g0(n,t){return n*n*t}function Rr(n,t,e,i){return p0(n,t)+m0(n,e)+g0(n,i)}function x0(n,t){let e=1-n;return e*e*e*t}function _0(n,t){let e=1-n;return 3*e*e*n*t}function y0(n,t){return 3*(1-n)*n*n*t}function v0(n,t){return n*n*n*t}function Ir(n,t,e,i,s){return x0(n,t)+_0(n,e)+y0(n,i)+v0(n,s)}function zf(n,t,e,i,s){let r,a;if(s===B0(n,t,e,i)>0)for(r=t;r<e;r+=i)a=ku(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=ku(r,n[r],n[r+1],a);return a&&zl(a,a.next)&&(Jr(a),a=a.next),a}function ls(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(zl(e,e.next)||Me(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Yr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&P0(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?b0(n,i,s,r):S0(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Jr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=T0(ls(n),t,e),Yr(n,t,e,i,s,r,2)):a===2&&w0(n,t,e,i,s,r):Yr(ls(n),t,e,i,s,r,1);break}}}function S0(n){let t=n.prev,e=n,i=n.next;if(Me(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,h=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=f&&m.y<=h&&Vs(s,o,r,l,a,c,m.x,m.y)&&Me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function b0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Me(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,h=o<l?o<c?o:c:l<c?l:c,m=u<f?u<d?u:d:f<d?f:d,x=o>l?o>c?o:c:l>c?l:c,g=u>f?u>d?u:d:f>d?f:d,p=Vc(h,m,t,e,i),S=Vc(x,g,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=p&&_&&_.z<=S;){if(y.x>=h&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Vs(o,u,l,f,c,d,y.x,y.y)&&Me(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=h&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Vs(o,u,l,f,c,d,_.x,_.y)&&Me(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=h&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Vs(o,u,l,f,c,d,y.x,y.y)&&Me(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=S;){if(_.x>=h&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Vs(o,u,l,f,c,d,_.x,_.y)&&Me(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function T0(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!zl(s,r)&&kf(s,i,i.next,r)&&Zr(s,r)&&Zr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Jr(i),Jr(i.next),i=n=r),i=i.next}while(i!==n);return ls(i)}function w0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&U0(a,o)){let l=Vf(a,o);a=ls(a,a.next),l=ls(l,l.next),Yr(a,t,e,i,s,r,0),Yr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function A0(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=zf(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(D0(c));for(s.sort(E0),r=0;r<s.length;r++)e=C0(s[r],e);return e}function E0(n,t){return n.x-t.x}function C0(n,t){let e=R0(n,t);if(!e)return t;let i=Vf(e,n);return ls(i,i.next),ls(e,e.next)}function R0(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Vs(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Zr(e,n)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&I0(s,e)))&&(s=e,u=f)),e=e.next;while(e!==o);return s}function I0(n,t){return Me(n.prev,n,t.prev)<0&&Me(t.next,n,n.next)<0}function P0(n,t,e,i){let s=n;do s.z===0&&(s.z=Vc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function Vc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function D0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Vs(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function U0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!N0(n,t)&&(Zr(n,t)&&Zr(t,n)&&F0(n,t)&&(Me(n.prev,n,t.prev)||Me(n,t.prev,t))||zl(n,t)&&Me(n.prev,n,n.next)>0&&Me(t.prev,t,t.next)>0)}function Me(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function zl(n,t){return n.x===t.x&&n.y===t.y}function kf(n,t,e,i){let s=ca(Me(n,t,e)),r=ca(Me(n,t,i)),a=ca(Me(e,i,n)),o=ca(Me(e,i,t));return!!(s!==r&&a!==o||s===0&&la(n,e,t)||r===0&&la(n,i,t)||a===0&&la(e,n,i)||o===0&&la(e,t,i))}function la(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ca(n){return n>0?1:n<0?-1:0}function N0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&kf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Zr(n,t){return Me(n.prev,n,n.next)<0?Me(n,t,n.next)>=0&&Me(n,n.prev,t)>=0:Me(n,t,n.prev)<0||Me(n,n.next,t)<0}function F0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vf(n,t){let e=new Gc(n.i,n.x,n.y),i=new Gc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ku(n,t,e,i){let s=new Gc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Jr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function B0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}function Vu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Gu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function ha(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function O0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function dh(n,t,e,i){let s=Y0(i);switch(e){case Qc:return n*t;case eh:return n*t;case nh:return n*t*2;case ll:return n*t/s.components*s.byteLength;case cl:return n*t/s.components*s.byteLength;case ih:return n*t*2/s.components*s.byteLength;case hl:return n*t*2/s.components*s.byteLength;case th:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case ul:return n*t*4/s.components*s.byteLength;case oo:case ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lo:case co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:case ml:return Math.max(n,16)*Math.max(t,8)/4;case fl:case pl:return Math.max(n,8)*Math.max(t,8)/2;case gl:case xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ho:case Dl:case Ul:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sh:case Nl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fl:case Bl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y0(n){switch(n){case ti:case $c:return{byteLength:1,components:1};case js:case Kc:case Qs:return{byteLength:2,components:1};case ol:case al:return{byteLength:2,components:4};case Vi:case rl:case qn:return{byteLength:4,components:1};case jc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var Xu,qc,qu,no,Yu,Qn,mi,He,Be,_i,gi,yi,Yc,Zc,Zu,Di,Ju,$u,Ku,ju,Qu,tf,ef,nf,fa,da,sf,rf,of,af,lf,cf,hf,uf,ff,Za,Ja,$a,ns,Ka,ja,Qa,tl,io,el,df,vi,pf,mf,gf,xf,_f,yf,vf,Jc,fs,ds,nl,il,so,Ui,Li,pa,Je,Mf,ro,yn,sl,ki,ti,$c,Kc,js,rl,Vi,qn,Qs,ol,al,ps,jc,Qc,th,Ln,eh,nh,es,is,ll,cl,ih,hl,ul,oo,ao,lo,co,fl,dl,pl,ml,gl,xl,_l,yl,vl,Ml,Sl,bl,Tl,wl,Al,El,Cl,Rl,Il,Pl,Ll,ho,Dl,Ul,sh,Nl,Fl,Bl,Pr,ma,ua,Nc,Fc,Bc,Sf,bf,Ol,Tf,Mi,Re,ss,Lr,ce,ts,Oc,wf,Af,Ef,rh,Cf,Rf,If,Pf,ga,uo,oh,$n,Dr,xi,qe,uu,Er,Hs,sn,St,Ht,cc,fu,du,pu,ne,Ts,xa,Z1,Ws,J1,$e,Se,_a,Kn,Nr,ya,Wn,B,uc,mu,An,ai,kn,Fo,ws,As,Es,Ai,Ei,$i,xr,Bo,Oo,Ki,$1,_r,dc,cn,li,pc,zo,Ci,mc,ko,gc,jn,he,Cs,Vn,K1,j1,Ri,Vo,xn,gu,xu,hn,Fr,Q1,_u,Rs,ci,Go,yr,t0,e0,yu,vu,Mu,Su,n0,Is,xc,ge,Gn,hi,_c,ui,Ps,Ls,bu,yc,vc,Mc,Sc,bc,Tc,fi,Ff,Ii,Ho,Rt,Ye,i0,En,ye,Ce,Wo,s0,we,Br,Or,Gt,r0,wn,Ac,Ds,_n,vr,Fe,ue,Tu,ji,Xo,wu,qo,Yo,Zo,Ec,Jo,Au,$o,Wt,Ve,Bf,l0,c0,De,rs,Pi,Eu,Cu,Ze,Us,Ns,va,os,Ma,nn,h0,Xs,qs,Ni,zr,en,Ys,Zs,Fs,Mr,Bs,Os,zs,Sr,Of,jo,br,Qo,Ru,Cc,Iu,kr,Sa,Fi,ks,Pu,ea,Lu,u0,Tr,wr,Cn,Rc,f0,d0,Jn,Qi,na,Js,Vr,ba,Ta,Du,Ar,ia,Ic,Uu,wa,Nu,Fu,Aa,Ea,Bu,zc,ra,oa,Gr,Hr,vn,Wr,Rn,Xr,Ca,aa,Pc,Lc,Dc,Bi,Ra,Ia,Pa,La,Da,qr,Ua,M0,Ke,Na,as,kc,cs,un,hs,Xn,$r,In,Ge,Fa,Ba,us,Oa,za,ka,Pn,Oi,Va,Ga,Ha,Kr,zi,Wa,Xa,Gf,qa,jr,$s,Uc,Hu,Wu,Hc,Qr,Wc,Ks,to,Ya,uh,z0,fh,k0,V0,G0,H0,W0,X0,q0,Xc,me,s5,eo,ph=Ee(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Xu=0,qc=1,qu=2,no=1,Yu=2,Qn=3,mi=0,He=1,Be=2,_i=0,gi=1,yi=2,Yc=3,Zc=4,Zu=5,Di=100,Ju=101,$u=102,Ku=103,ju=104,Qu=200,tf=201,ef=202,nf=203,fa=204,da=205,sf=206,rf=207,of=208,af=209,lf=210,cf=211,hf=212,uf=213,ff=214,Za=0,Ja=1,$a=2,ns=3,Ka=4,ja=5,Qa=6,tl=7,io=0,el=1,df=2,vi=0,pf=1,mf=2,gf=3,xf=4,_f=5,yf=6,vf=7,Jc=300,fs=301,ds=302,nl=303,il=304,so=306,Ui=1e3,Li=1001,pa=1002,Je=1003,Mf=1004,ro=1005,yn=1006,sl=1007,ki=1008,ti=1009,$c=1010,Kc=1011,js=1012,rl=1013,Vi=1014,qn=1015,Qs=1016,ol=1017,al=1018,ps=1020,jc=35902,Qc=1021,th=1022,Ln=1023,eh=1024,nh=1025,es=1026,is=1027,ll=1028,cl=1029,ih=1030,hl=1031,ul=1033,oo=33776,ao=33777,lo=33778,co=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,xl=37492,_l=37496,yl=37808,vl=37809,Ml=37810,Sl=37811,bl=37812,Tl=37813,wl=37814,Al=37815,El=37816,Cl=37817,Rl=37818,Il=37819,Pl=37820,Ll=37821,ho=36492,Dl=36494,Ul=36495,sh=36283,Nl=36284,Fl=36285,Bl=36286,Pr=2300,ma=2301,ua=2302,Nc=2400,Fc=2401,Bc=2402,Sf=3200,bf=3201,Ol=0,Tf=1,Mi="",Re="srgb",ss="srgb-linear",Lr="linear",ce="srgb",ts=7680,Oc=519,wf=512,Af=513,Ef=514,rh=515,Cf=516,Rf=517,If=518,Pf=519,ga=35044,uo=35048,oh="300 es",$n=2e3,Dr=2001,xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,Er=Math.PI/180,Hs=180/Math.PI;sn={DEG2RAD:Er,RAD2DEG:Hs,generateUUID:di,clamp:Kt,euclideanModulo:ah,mapLinear:P1,inverseLerp:L1,lerp:Cr,damp:D1,pingpong:U1,smoothstep:N1,smootherstep:F1,randInt:B1,randFloat:O1,randFloatSpread:z1,seededRandom:k1,degToRad:V1,radToDeg:G1,isPowerOfTwo:H1,ceilPowerOfTwo:W1,floorPowerOfTwo:X1,setQuaternionFromProperEuler:q1,normalize:le,denormalize:Hn},St=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],m=i[8],x=s[0],g=s[3],p=s[6],S=s[1],y=s[4],_=s[7],R=s[2],A=s[5],b=s[8];return r[0]=a*x+o*S+l*R,r[3]=a*g+o*y+l*A,r[6]=a*p+o*_+l*b,r[1]=c*x+u*S+f*R,r[4]=c*g+u*y+f*A,r[7]=c*p+u*_+f*b,r[2]=d*x+h*S+m*R,r[5]=d*g+h*y+m*A,r[8]=d*p+h*_+m*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,d=o*l-u*r,h=c*r-a*l,m=e*f+i*d+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=h*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(cc.makeScale(t,e)),this}rotate(t){return this.premultiply(cc.makeRotation(-t)),this}translate(t,e){return this.premultiply(cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cc=new Ht;fu={};du=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne=Y1();xa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=Ur("canvas")),Ts.width=t.width,Ts.height=t.height;let i=Ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ts}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(pi(e[i]/255)*255):e[i]=pi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Z1=0,Ws=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hc(s[a].image)):r.push(hc(s[a]))}else r=hc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};J1=0,$e=class n extends xi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Li,s=Li,r=yn,a=ki,o=Ln,l=ti,c=n.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=di(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Jc;$e.DEFAULT_ANISOTROPY=1;Se=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(h+1)/2,R=(p+1)/2,A=(u+d)/4,b=(f+x)/4,w=(m+g)/4;return y>_&&y>R?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=b/i):_>R?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=w/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=b/r,s=w/r),this.set(i,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(f-x)/S,this.z=(d-u)/S,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends xi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new $e(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends _a{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Nr=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ya=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],d=r[a+0],h=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=h,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==d||c!==h||u!==m){let g=1-o,p=l*d+c*h+u*m+f*x,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let R=Math.sqrt(y),A=Math.atan2(R,p*S);g=Math.sin(g*A)/R,o=Math.sin(o*A)/R}let _=o*S;if(l=l*g+d*_,c=c*g+h*_,u=u*g+m*_,f=f*g+x*_,g===1-o){let R=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=R,c*=R,u*=R,f*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],d=r[a+1],h=r[a+2],m=r[a+3];return t[e]=o*m+u*f+l*h-c*d,t[e+1]=l*m+u*d+c*f-o*h,t[e+2]=c*m+u*h+o*d-l*f,t[e+3]=u*m-o*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),d=l(i/2),h=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"YXZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"ZXY":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"ZYX":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"YZX":this._x=d*u*f+c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f-d*h*m;break;case"XZY":this._x=d*u*f-c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f+d*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=i+o+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>f){let h=2*Math.sqrt(1+i-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-i-f);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-e;return this._w=h*a+e*this._w,this._x=h*i+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return uc.copy(this).projectOnVector(t),this.sub(uc)}reflect(t){return this.sub(uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uc=new B,mu=new Wn,An=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fo.copy(i.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),Bo.subVectors(this.max,xr),ws.subVectors(t.a,xr),As.subVectors(t.b,xr),Es.subVectors(t.c,xr),Ai.subVectors(As,ws),Ei.subVectors(Es,As),$i.subVectors(ws,Es);let e=[0,-Ai.z,Ai.y,0,-Ei.z,Ei.y,0,-$i.z,$i.y,Ai.z,0,-Ai.x,Ei.z,0,-Ei.x,$i.z,0,-$i.x,-Ai.y,Ai.x,0,-Ei.y,Ei.x,0,-$i.y,$i.x,0];return!fc(e,ws,As,Es,Bo)||(e=[1,0,0,0,1,0,0,0,1],!fc(e,ws,As,Es,Bo))?!1:(Oo.crossVectors(Ai,Ei),e=[Oo.x,Oo.y,Oo.z],fc(e,ws,As,Es,Bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new B,new B,new B,new B,new B,new B,new B,new B],kn=new B,Fo=new An,ws=new B,As=new B,Es=new B,Ai=new B,Ei=new B,$i=new B,xr=new B,Bo=new B,Oo=new B,Ki=new B;$1=new An,_r=new B,dc=new B,cn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(_r,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(dc)),this.expandByPoint(_r.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new B,pc=new B,zo=new B,Ci=new B,mc=new B,ko=new B,gc=new B,jn=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){pc.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(pc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(zo),o=Ci.dot(this.direction),l=-Ci.dot(zo),c=Ci.lengthSq(),u=Math.abs(1-a*a),f,d,h,m;if(u>0)if(f=a*l-o,d=a*o-l,m=r*u,f>=0)if(d>=-m)if(d<=m){let x=1/u;f*=x,d*=x,h=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(pc).addScaledVector(zo,d),h}intersectSphere(t,e){li.subVectors(t.center,this.origin);let i=li.dot(this.direction),s=li.dot(li)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,i,s,r){mc.subVectors(e,t),ko.subVectors(i,t),gc.crossVectors(mc,ko);let a=this.direction.dot(gc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,t);let l=o*this.direction.dot(ko.crossVectors(Ci,ko));if(l<0)return null;let c=o*this.direction.dot(mc.cross(Ci));if(c<0||l+c>a)return null;let u=-o*Ci.dot(gc);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class n{constructor(t,e,i,s,r,a,o,l,c,u,f,d,h,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,f,d,h,m,x,g)}set(t,e,i,s,r,a,o,l,c,u,f,d,h,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),a=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,h=a*f,m=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+h*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,m=c*u,x=c*f;e[0]=d+x*o,e[4]=m*o-h,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=h*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,m=c*u,x=c*f;e[0]=d-x*o,e[4]=-a*f,e[8]=m+h*o,e[1]=h+m*o,e[5]=a*u,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,h=a*f,m=o*u,x=o*f;e[0]=l*u,e[4]=m*c-h,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=h*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,h=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=x-d*f,e[8]=m*f+h,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*f+m,e[10]=d-x*f}else if(t.order==="XZY"){let d=a*l,h=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+x,e[5]=a*u,e[9]=h*f-m,e[2]=m*f-h,e[6]=o*u,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(K1,t,j1)}lookAt(t,e,i){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ri.crossVectors(i,xn),Ri.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ri.crossVectors(i,xn)),Ri.normalize(),Vo.crossVectors(xn,Ri),s[0]=Ri.x,s[4]=Vo.x,s[8]=xn.x,s[1]=Ri.y,s[5]=Vo.y,s[9]=xn.y,s[2]=Ri.z,s[6]=Vo.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],m=i[2],x=i[6],g=i[10],p=i[14],S=i[3],y=i[7],_=i[11],R=i[15],A=s[0],b=s[4],w=s[8],M=s[12],v=s[1],C=s[5],L=s[9],U=s[13],P=s[2],N=s[6],D=s[10],z=s[14],F=s[3],Y=s[7],tt=s[11],ot=s[15];return r[0]=a*A+o*v+l*P+c*F,r[4]=a*b+o*C+l*N+c*Y,r[8]=a*w+o*L+l*D+c*tt,r[12]=a*M+o*U+l*z+c*ot,r[1]=u*A+f*v+d*P+h*F,r[5]=u*b+f*C+d*N+h*Y,r[9]=u*w+f*L+d*D+h*tt,r[13]=u*M+f*U+d*z+h*ot,r[2]=m*A+x*v+g*P+p*F,r[6]=m*b+x*C+g*N+p*Y,r[10]=m*w+x*L+g*D+p*tt,r[14]=m*M+x*U+g*z+p*ot,r[3]=S*A+y*v+_*P+R*F,r[7]=S*b+y*C+_*N+R*Y,r[11]=S*w+y*L+_*D+R*tt,r[15]=S*M+y*U+_*z+R*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*o*d+i*c*d+s*o*h-i*l*h)+x*(+e*l*h-e*c*d+r*a*d-s*a*h+s*c*u-r*l*u)+g*(+e*c*f-e*o*h-r*a*f+i*a*h+r*o*u-i*c*u)+p*(-s*o*u-e*l*f+e*o*d+s*a*f-i*a*d+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],m=t[12],x=t[13],g=t[14],p=t[15],S=f*g*c-x*d*c+x*l*h-o*g*h-f*l*p+o*d*p,y=m*d*c-u*g*c-m*l*h+a*g*h+u*l*p-a*d*p,_=u*x*c-m*f*c+m*o*h-a*x*h-u*o*p+a*f*p,R=m*f*l-u*x*l-m*o*d+a*x*d+u*o*g-a*f*g,A=e*S+i*y+s*_+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return t[0]=S*b,t[1]=(x*d*r-f*g*r-x*s*h+i*g*h+f*s*p-i*d*p)*b,t[2]=(o*g*r-x*l*r+x*s*c-i*g*c-o*s*p+i*l*p)*b,t[3]=(f*l*r-o*d*r-f*s*c+i*d*c+o*s*h-i*l*h)*b,t[4]=y*b,t[5]=(u*g*r-m*d*r+m*s*h-e*g*h-u*s*p+e*d*p)*b,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*b,t[7]=(a*d*r-u*l*r+u*s*c-e*d*c-a*s*h+e*l*h)*b,t[8]=_*b,t[9]=(m*f*r-u*x*r-m*i*h+e*x*h+u*i*p-e*f*p)*b,t[10]=(a*x*r-m*o*r+m*i*c-e*x*c-a*i*p+e*o*p)*b,t[11]=(u*o*r-a*f*r-u*i*c+e*f*c+a*i*h-e*o*h)*b,t[12]=R*b,t[13]=(u*x*s-m*f*s+m*i*d-e*x*d-u*i*g+e*f*g)*b,t[14]=(m*o*s-a*x*s-m*i*l+e*x*l+a*i*g-e*o*g)*b,t[15]=(a*f*s-u*o*s+u*i*l-e*f*l-a*i*d+e*o*d)*b,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,d=r*c,h=r*u,m=r*f,x=a*u,g=a*f,p=o*f,S=l*c,y=l*u,_=l*f,R=i.x,A=i.y,b=i.z;return s[0]=(1-(x+p))*R,s[1]=(h+_)*R,s[2]=(m-y)*R,s[3]=0,s[4]=(h-_)*A,s[5]=(1-(d+p))*A,s[6]=(g+S)*A,s[7]=0,s[8]=(m+y)*b,s[9]=(g-S)*b,s[10]=(1-(d+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Cs.set(s[0],s[1],s[2]).length(),a=Cs.set(s[4],s[5],s[6]).length(),o=Cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);let c=1/r,u=1/a,f=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=f,Vn.elements[9]*=f,Vn.elements[10]*=f,e.setFromRotationMatrix(Vn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=$n){let l=this.elements,c=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),h,m;if(o===$n)h=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Dr)h=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=$n){let l=this.elements,c=1/(e-t),u=1/(i-s),f=1/(a-r),d=(e+t)*c,h=(i+s)*u,m,x;if(o===$n)m=(a+r)*f,x=-2*f;else if(o===Dr)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Cs=new B,Vn=new he,K1=new B(0,0,0),j1=new B(1,1,1),Ri=new B,Vo=new B,xn=new B,gu=new he,xu=new Wn,hn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Q1=0,_u=new B,Rs=new Wn,ci=new he,Go=new B,yr=new B,t0=new B,e0=new Wn,yu=new B(1,0,0),vu=new B(0,1,0),Mu=new B(0,0,1),Su={type:"added"},n0={type:"removed"},Is={type:"childadded",child:null},xc={type:"childremoved",child:null},ge=class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new hn,i=new Wn,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Ht}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Go.copy(t):Go.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(yr,Go,this.up):ci.lookAt(Go,yr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(ci),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Su),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(n0),xc.child=t,this.dispatchEvent(xc),xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Su),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,t0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),h=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ge.DEFAULT_UP=new B(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Gn=new B,hi=new B,_c=new B,ui=new B,Ps=new B,Ls=new B,bu=new B,yc=new B,vc=new B,Mc=new B,Sc=new Se,bc=new Se,Tc=new Se,fi=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gn.subVectors(s,e),hi.subVectors(i,e),_c.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(hi),l=Gn.dot(_c),c=hi.dot(hi),u=hi.dot(_c),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-h-m,m,h)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Sc.setScalar(0),bc.setScalar(0),Tc.setScalar(0),Sc.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,i),Tc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sc,r.x),a.addScaledVector(bc,r.y),a.addScaledVector(Tc,r.z),a}static isFrontFacing(t,e,i,s){return Gn.subVectors(i,e),hi.subVectors(t,e),Gn.cross(hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Gn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,i),Ls.subVectors(r,i),yc.subVectors(t,i);let l=Ps.dot(yc),c=Ls.dot(yc);if(l<=0&&c<=0)return e.copy(i);vc.subVectors(t,s);let u=Ps.dot(vc),f=Ls.dot(vc);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(Ps,a);Mc.subVectors(t,r);let h=Ps.dot(Mc),m=Ls.dot(Mc);if(m>=0&&h<=m)return e.copy(r);let x=h*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Ls,o);let g=u*m-h*f;if(g<=0&&f-u>=0&&h-m>=0)return bu.subVectors(r,s),o=(f-u)/(f-u+(h-m)),e.copy(s).addScaledVector(bu,o);let p=1/(g+x+d);return a=x*p,o=d*p,e.copy(i).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ho={h:0,s:0,l:0};Rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=ah(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Re){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let i=Ff[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ne.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Kt(Ye.r*255,0,255))*65536+Math.round(Kt(Ye.g*255,0,255))*256+Math.round(Kt(Ye.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ye.copy(this),e);let i=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Re){ne.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,s=Ye.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(Ho);let i=Cr(Ii.h,Ho.h,e),s=Cr(Ii.s,Ho.s,e),r=Cr(Ii.l,Ho.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Rt;Rt.NAMES=Ff;i0=0,En=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=di(),this.name="",this.type="Material",this.blending=gi,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=da,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(i.blending=this.blending),this.side!==mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fa&&(i.blendSrc=this.blendSrc),this.blendDst!==da&&(i.blendDst=this.blendDst),this.blendEquation!==Di&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ye=class extends En{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ce=new B,Wo=new St,s0=0,we=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ga,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Hn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ga&&(t.usage=this.usage),t}},Br=class extends we{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Or=class extends we{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Gt=class extends we{constructor(t,e,i){super(new Float32Array(t),e,i)}},r0=0,wn=new he,Ac=new ge,Ds=new B,_n=new An,vr=new An,Fe=new B,ue=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lh(t)?Or:Br)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,i){return wn.makeTranslation(t,e,i),this.applyMatrix4(wn),this}scale(t,e,i){return wn.makeScale(t,e,i),this.applyMatrix4(wn),this}lookAt(t){return Ac.lookAt(t),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(_n.min,vr.min),_n.expandByPoint(Fe),Fe.addVectors(_n.max,vr.max),_n.expandByPoint(Fe)):(_n.expandByPoint(vr.min),_n.expandByPoint(vr.max))}_n.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Fe.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),Fe.add(Ds)),s=Math.max(s,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<i.count;w++)o[w]=new B,l[w]=new B;let c=new B,u=new B,f=new B,d=new St,h=new St,m=new St,x=new B,g=new B;function p(w,M,v){c.fromBufferAttribute(i,w),u.fromBufferAttribute(i,M),f.fromBufferAttribute(i,v),d.fromBufferAttribute(r,w),h.fromBufferAttribute(r,M),m.fromBufferAttribute(r,v),u.sub(c),f.sub(c),h.sub(d),m.sub(d);let C=1/(h.x*m.y-m.x*h.y);isFinite(C)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(C),g.copy(f).multiplyScalar(h.x).addScaledVector(u,-m.x).multiplyScalar(C),o[w].add(x),o[M].add(x),o[v].add(x),l[w].add(g),l[M].add(g),l[v].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,M=S.length;w<M;++w){let v=S[w],C=v.start,L=v.count;for(let U=C,P=C+L;U<P;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new B,_=new B,R=new B,A=new B;function b(w){R.fromBufferAttribute(s,w),A.copy(R);let M=o[w];y.copy(M),y.sub(R.multiplyScalar(R.dot(M))).normalize(),_.crossVectors(A,M);let C=_.dot(l[w])<0?-1:1;a.setXYZW(w,y.x,y.y,y.z,C)}for(let w=0,M=S.length;w<M;++w){let v=S[w],C=v.start,L=v.count;for(let U=C,P=C+L;U<P;U+=3)b(t.getX(U+0)),b(t.getX(U+1)),b(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,f=new B;if(t)for(let d=0,h=t.count;d<h;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),h=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[h++]}return new we(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=t(d,i);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tu=new he,ji=new jn,Xo=new cn,wu=new B,qo=new B,Yo=new B,Zo=new B,Ec=new B,Jo=new B,Au=new B,$o=new B,Wt=class extends ge{constructor(t=new ue,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Jo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Ec.fromBufferAttribute(f,t),a?Jo.addScaledVector(Ec,u):Jo.addScaledVector(Ec.sub(e),u))}e.add(Jo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(Xo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Xo,wu)===null||ji.origin.distanceToSquared(wu)>(t.far-t.near)**2))&&(Tu.copy(r).invert(),ji.copy(t.ray).applyMatrix4(Tu),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],S=Math.max(g.start,h.start),y=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let _=S,R=y;_<R;_+=3){let A=o.getX(_),b=o.getX(_+1),w=o.getX(_+2);s=Ko(this,p,t,i,c,u,f,A,b,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){let S=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);s=Ko(this,a,t,i,c,u,f,S,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],S=Math.max(g.start,h.start),y=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let _=S,R=y;_<R;_+=3){let A=_,b=_+1,w=_+2;s=Ko(this,p,t,i,c,u,f,A,b,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){let S=g,y=g+1,_=g+2;s=Ko(this,a,t,i,c,u,f,S,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};Ve=class n extends ue{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,h=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(f,2));function m(x,g,p,S,y,_,R,A,b,w,M){let v=_/b,C=R/w,L=_/2,U=R/2,P=A/2,N=b+1,D=w+1,z=0,F=0,Y=new B;for(let tt=0;tt<D;tt++){let ot=tt*C-U;for(let ht=0;ht<N;ht++){let ut=ht*v-L;Y[x]=ut*S,Y[g]=ot*y,Y[p]=P,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[p]=A>0?1:-1,u.push(Y.x,Y.y,Y.z),f.push(ht/b),f.push(1-tt/w),z+=1}}for(let tt=0;tt<w;tt++)for(let ot=0;ot<b;ot++){let ht=d+ot+N*tt,ut=d+ot+N*(tt+1),X=d+(ot+1)+N*(tt+1),q=d+(ot+1)+N*tt;l.push(ht,ut,q),l.push(ut,X,q),F+=6}o.addGroup(h,F,M),h+=F,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Bf={clone:ms,merge:je},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends En{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=a0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},rs=class extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new B,Eu=new St,Cu=new St,Ze=class extends rs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,Cu),e.subVectors(Cu,Eu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Er*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Us=-90,Ns=1,va=class extends ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Us,Ns,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Us,Ns,t,e);r.layers=this.layers,this.add(r);let a=new Ze(Us,Ns,t,e);a.layers=this.layers,this.add(a);let o=new Ze(Us,Ns,t,e);o.layers=this.layers,this.add(o);let l=new Ze(Us,Ns,t,e);l.layers=this.layers,this.add(l);let c=new Ze(Us,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},os=class extends $e{constructor(t,e,i,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ma=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new os(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ve(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He,blending:_i});r.uniforms.tEquirect.value=e;let a=new Wt(s,r),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=yn),new va(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},nn=class extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new nn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},qs=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ni=class extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},zr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ga,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new B,Ys=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Hn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zs=class extends En{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mr=new B,Bs=new B,Os=new B,zs=new St,Sr=new St,Of=new he,jo=new B,br=new B,Qo=new B,Ru=new St,Cc=new St,Iu=new St,kr=class extends ge{constructor(t=new Zs){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zr(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new Ys(i,3,0,!1)),Fs.setAttribute("uv",new Ys(i,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new St(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),Of.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-Os.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ta(jo.set(-.5,-.5,0),Os,a,Bs,s,r),ta(br.set(.5,-.5,0),Os,a,Bs,s,r),ta(Qo.set(.5,.5,0),Os,a,Bs,s,r),Ru.set(0,0),Cc.set(1,0),Iu.set(1,1);let o=t.ray.intersectTriangle(jo,br,Qo,!1,Mr);if(o===null&&(ta(br.set(-.5,.5,0),Os,a,Bs,s,r),Cc.set(0,1),o=t.ray.intersectTriangle(jo,Qo,br,!1,Mr),o===null))return;let l=t.ray.origin.distanceTo(Mr);l<t.near||l>t.far||e.push({distance:l,point:Mr.clone(),uv:fi.getInterpolation(Mr,jo,br,Qo,Ru,Cc,Iu,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Sa=class extends $e{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Je,u=Je,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fi=class extends we{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new he,Pu=new he,ea=[],Lu=new An,u0=new he,Tr=new Wt,wr=new cn,Cn=class extends Wt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,u0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new An),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),Lu.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(Lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),wr.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(i),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),Pu.multiplyMatrices(i,ks),Tr.matrixWorld=Pu,Tr.raycast(t,ea);for(let a=0,o=ea.length;a<o;a++){let l=ea[a];l.instanceId=r,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sa(new Float32Array(s*this.count),s,this.count,ll,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rc=new B,f0=new B,d0=new Ht,Jn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rc.subVectors(i,e).cross(f0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Rc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||d0.getNormalMatrix(t),s=this.coplanarPoint(Rc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new cn,na=new B,Js=class{constructor(t=new Jn,e=new Jn,i=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$n){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],d=s[7],h=s[8],m=s[9],x=s[10],g=s[11],p=s[12],S=s[13],y=s[14],_=s[15];if(i[0].setComponents(l-r,d-c,g-h,_-p).normalize(),i[1].setComponents(l+r,d+c,g+h,_+p).normalize(),i[2].setComponents(l+a,d+u,g+m,_+S).normalize(),i[3].setComponents(l-a,d-u,g-m,_-S).normalize(),i[4].setComponents(l-o,d-f,g-x,_-y).normalize(),e===$n)i[5].setComponents(l+o,d+f,g+x,_+y).normalize();else if(e===Dr)i[5].setComponents(o,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vr=class extends En{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ba=new B,Ta=new B,Du=new he,Ar=new jn,ia=new cn,Ic=new B,Uu=new B,wa=class extends ge{constructor(t=new ue,e=new Vr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ba.fromBufferAttribute(e,s-1),Ta.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ba.distanceTo(Ta);t.setAttribute("lineDistance",new Gt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;Du.copy(s).invert(),Ar.copy(t.ray).applyMatrix4(Du);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let h=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=h,g=m-1;x<g;x+=c){let p=u.getX(x),S=u.getX(x+1),y=sa(this,t,Ar,l,p,S,x);y&&e.push(y)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(h),p=sa(this,t,Ar,l,x,g,m-1);p&&e.push(p)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=h,g=m-1;x<g;x+=c){let p=sa(this,t,Ar,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=sa(this,t,Ar,l,m-1,h,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Nu=new B,Fu=new B,Aa=class extends wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Nu.fromBufferAttribute(e,s),Fu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Nu.distanceTo(Fu);t.setAttribute("lineDistance",new Gt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ea=class extends En{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bu=new he,zc=new jn,ra=new cn,oa=new B,Gr=class extends ge{constructor(t=new ue,e=new Ea){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,t.ray.intersectsSphere(ra)===!1)return;Bu.copy(s).invert(),zc.copy(t.ray).applyMatrix4(Bu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let m=d,x=h;m<x;m++){let g=c.getX(m);oa.fromBufferAttribute(f,g),Ou(oa,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let m=d,x=h;m<x;m++)oa.fromBufferAttribute(f,m),Ou(oa,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Hr=class extends $e{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Je,this.minFilter=Je,this.generateMipmaps=!1,this.needsUpdate=!0}},vn=class extends $e{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wr=class extends $e{constructor(t,e,i,s,r,a,o,l,c,u=es){if(u!==es&&u!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===es&&(i=Vi),i===void 0&&u===is&&(i=ps),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,h=(a-u)/d;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new St:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new he;for(let h=0;h<=t;h++){let m=h/t;s[h]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Kt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,m))}a[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Kt(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],h*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xr=class extends Rn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new St){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ca=class extends Xr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};aa=new B,Pc=new hh,Lc=new hh,Dc=new hh,Bi=class extends Rn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(aa.subVectors(s[0],s[1]).add(s[0]),c=aa);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(aa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=aa),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(u),h);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Pc.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,m,x,g),Lc.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,m,x,g),Dc.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Lc.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Dc.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(Pc.calc(l),Lc.calc(l),Dc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Ra=class extends Rn{constructor(t=new St,e=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends Rn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y),Ir(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pa=class extends Rn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends Rn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends Rn{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Rr(t,s.x,r.x,a.x),Rr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends Rn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Rr(t,s.x,r.x,a.x),Rr(t,s.y,r.y,a.y),Rr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(zu(o,l.x,c.x,u.x,f.x),zu(o,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},M0=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:Bi,CubicBezierCurve:Ra,CubicBezierCurve3:Ia,EllipseCurve:Xr,LineCurve:Pa,LineCurve3:La,QuadraticBezierCurve:Da,QuadraticBezierCurve3:qr,SplineCurve:Ua}),Ke=class n extends ue{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],m=0,x=[],g=i/2,p=0;S(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(h,2));function S(){let _=new B,R=new B,A=0,b=(e-t)/i;for(let w=0;w<=r;w++){let M=[],v=w/r,C=v*(e-t)+t;for(let L=0;L<=s;L++){let U=L/s,P=U*l+o,N=Math.sin(P),D=Math.cos(P);R.x=C*N,R.y=-v*i+g,R.z=C*D,f.push(R.x,R.y,R.z),_.set(N,b,D).normalize(),d.push(_.x,_.y,_.z),h.push(U,1-v),M.push(m++)}x.push(M)}for(let w=0;w<s;w++)for(let M=0;M<r;M++){let v=x[M][w],C=x[M+1][w],L=x[M+1][w+1],U=x[M][w+1];(t>0||M!==0)&&(u.push(v,C,U),A+=3),(e>0||M!==r-1)&&(u.push(C,L,U),A+=3)}c.addGroup(p,A,0),p+=A}function y(_){let R=m,A=new St,b=new B,w=0,M=_===!0?t:e,v=_===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*v,0),d.push(0,v,0),h.push(.5,.5),m++;let C=m;for(let L=0;L<=s;L++){let P=L/s*l+o,N=Math.cos(P),D=Math.sin(P);b.x=M*D,b.y=g*v,b.z=M*N,f.push(b.x,b.y,b.z),d.push(0,v,0),A.x=N*.5+.5,A.y=D*.5*v+.5,h.push(A.x,A.y),m++}for(let L=0;L<s;L++){let U=R+L,P=C+L;_===!0?u.push(P,P+1,U):u.push(P+1,P,U),w+=3}c.addGroup(p,w,_===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Na=class n extends ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let y=new B,_=new B,R=new B;for(let A=0;A<e.length;A+=3)h(e[A+0],y),h(e[A+1],_),h(e[A+2],R),l(y,_,R,S)}function l(S,y,_,R){let A=R+1,b=[];for(let w=0;w<=A;w++){b[w]=[];let M=S.clone().lerp(_,w/A),v=y.clone().lerp(_,w/A),C=A-w;for(let L=0;L<=C;L++)L===0&&w===A?b[w][L]=M:b[w][L]=M.clone().lerp(v,L/C)}for(let w=0;w<A;w++)for(let M=0;M<2*(A-w)-1;M++){let v=Math.floor(M/2);M%2===0?(d(b[w][v+1]),d(b[w+1][v]),d(b[w][v])):(d(b[w][v+1]),d(b[w+1][v+1]),d(b[w+1][v]))}}function c(S){let y=new B;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(S),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let S=new B;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];let _=g(S)/2/Math.PI+.5,R=p(S)/Math.PI+.5;a.push(_,1-R)}m(),f()}function f(){for(let S=0;S<a.length;S+=6){let y=a[S+0],_=a[S+2],R=a[S+4],A=Math.max(y,_,R),b=Math.min(y,_,R);A>.9&&b<.1&&(y<.2&&(a[S+0]+=1),_<.2&&(a[S+2]+=1),R<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function h(S,y){let _=S*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function m(){let S=new B,y=new B,_=new B,R=new B,A=new St,b=new St,w=new St;for(let M=0,v=0;M<r.length;M+=9,v+=6){S.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),A.set(a[v+0],a[v+1]),b.set(a[v+2],a[v+3]),w.set(a[v+4],a[v+5]),R.copy(S).add(y).add(_).divideScalar(3);let C=g(R);x(A,v+0,S,C),x(b,v+2,y,C),x(w,v+4,_,C)}}function x(S,y,_,R){R<0&&S.x===1&&(a[y]=S.x-1),_.x===0&&_.z===0&&(a[y]=R/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},as=class n extends Na{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},kc=class{static triangulate(t,e,i=2){let s=e&&e.length,r=s?e[0]*i:t.length,a=zf(t,0,r,i,!0),o=[];if(!a||a.next===a.prev)return o;let l,c,u,f,d,h,m;if(s&&(a=A0(t,e,a,i)),t.length>80*i){l=u=t[0],c=f=t[1];for(let x=i;x<r;x+=i)d=t[x],h=t[x+1],d<l&&(l=d),h<c&&(c=h),d>u&&(u=d),h>f&&(f=h);m=Math.max(u-l,f-c),m=m!==0?32767/m:0}return Yr(a,o,i,l,c,m,0),o}};cs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Vu(t),Gu(i,t);let a=t.length;e.forEach(Vu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Gu(i,e[l]);let o=kc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};un=class n extends ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,h=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let S=p*d-a;for(let y=0;y<c;y++){let _=y*f-r;m.push(_,-S,0),x.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let y=S+c*p,_=S+c*(p+1),R=S+1+c*(p+1),A=S+1+c*p;h.push(y,_,A),h.push(_,R,A)}this.setIndex(h),this.setAttribute("position",new Gt(m,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},hs=class n extends ue{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,d=(e-t)/s,h=new B,m=new St;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*a;h.x=f*Math.cos(p),h.y=f*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),m.x=(h.x/e+1)/2,m.y=(h.y/e+1)/2,u.push(m.x,m.y)}f+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let S=p+g,y=S,_=S+i+1,R=S+i+2,A=S+1;o.push(y,_,A),o.push(_,R,A)}}this.setIndex(o),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Xn=class n extends ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new B,d=new B,h=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let S=[],y=p/i,_=0;p===0&&a===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let A=R/e;f.x=-t*Math.cos(s+A*r)*Math.sin(a+y*o),f.y=t*Math.cos(a+y*o),f.z=t*Math.sin(s+A*r)*Math.sin(a+y*o),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(A+_,1-y),S.push(c++)}u.push(S)}for(let p=0;p<i;p++)for(let S=0;S<e;S++){let y=u[p][S+1],_=u[p][S],R=u[p+1][S],A=u[p+1][S+1];(p!==0||a>0)&&h.push(y,_,A),(p!==i-1||l<Math.PI)&&h.push(_,R,A)}this.setIndex(h),this.setAttribute("position",new Gt(m,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},$r=class n extends ue{constructor(t=new qr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new St,u=new B,f=[],d=[],h=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(h,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),S(),p()}function g(y){u=t.getPointAt(y/e,u);let _=a.normals[y],R=a.binormals[y];for(let A=0;A<=s;A++){let b=A/s*Math.PI*2,w=Math.sin(b),M=-Math.cos(b);l.x=M*_.x+w*R.x,l.y=M*_.y+w*R.y,l.z=M*_.z+w*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let R=(s+1)*(y-1)+(_-1),A=(s+1)*y+(_-1),b=(s+1)*y+_,w=(s+1)*(y-1)+_;m.push(R,A,w),m.push(A,b,w)}}function S(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new M0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},In=class extends En{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Rt(16777215),this.specular=new Rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ge=class extends En{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fa=class extends En{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ba=class extends En{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oa=class extends us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=t,o=2*e-i;break;case Bc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:a=t,l=2*i-e;break;case Bc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,S=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-h)*g+(1.5+h)*x+.5*m,_=h*g-h*x;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+S*a[c+R]+y*a[l+R]+_*a[f+R];return r}},za=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},ka=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ha(e,this.TimeBufferType),this.values=ha(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ha(t.times,Array),values:ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case ma:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&O0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,d=f-i,h=f+i;for(let m=0;m!==i;++m){let x=e[f+m];if(x!==e[d+m]||x!==e[h+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,d=a*i;for(let h=0;h!==i;++h)e[d+h]=e[f+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=ma;Oi=class extends Pn{constructor(t,e,i){super(t,e,i)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Pr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;Va=class extends Pn{};Va.prototype.ValueTypeName="color";Ga=class extends Pn{};Ga.prototype.ValueTypeName="number";Ha=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Kr=class extends Pn{InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;zi=class extends Pn{constructor(t,e,i){super(t,e,i)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Pr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;Wa=class extends Pn{};Wa.prototype.ValueTypeName="vector";Xa=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],m=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null}}},Gf=new Xa,qa=class{constructor(t){this.manager=t!==void 0?t:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";jr=class extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$s=class extends jr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uc=new he,Hu=new B,Wu=new B,Hc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),Uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qr=class extends rs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wc=class extends Hc{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new Wc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},to=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ya=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}},uh="\\[\\]\\.:\\/",z0=new RegExp("["+uh+"]","g"),fh="[^"+uh+"]",k0="[^"+uh.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",fh),G0=/(WCOD+)?/.source.replace("WCOD",k0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),W0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),X0=new RegExp("^"+V0+G0+H0+W0+"$"),q0=["material","materials","bones","map"],Xc=class{constructor(t,e,i){let s=i||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(t){let e=X0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);q0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Xc;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];s5=new Float32Array(1),eo=class extends Aa{constructor(t=10,e=10,i=4473924,s=8947848){i=new Rt(i),s=new Rt(s);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let d=0,h=0,m=-o;d<=e;d++,m+=a){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);let x=d===r?i:s;x.toArray(c,h),h+=3,x.toArray(c,h),h+=3,x.toArray(c,h),h+=3,x.toArray(c,h),h+=3}let u=new ue;u.setAttribute("position",new Gt(l,3)),u.setAttribute("color",new Gt(c,3));let f=new Vr({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174")});function fd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function j0(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<f.length;h++){let m=f[d],x=f[h];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let h=0,m=f.length;h<m;h++){let x=f[h];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function D3(n,t,e,i,s,r,a){let o=new Rt(0),l=r===!0?0:1,c,u,f=null,d=0,h=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,R=m(y);R===null?p(o,l):R&&R.isColor&&(p(R,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,_){let R=m(_);R&&(R.isCubeTexture||R.mapping===so)?(u===void 0&&(u=new Wt(new Ve(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:ms(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),gs.copy(_.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(L3.makeRotationFromEuler(gs)),u.material.toneMapped=ne.getTransfer(R.colorSpace)!==ce,(f!==R||d!==R.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=R,d=R.version,h=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Wt(new un(2,2),new De({name:"BackgroundMaterial",uniforms:ms(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ne.getTransfer(R.colorSpace)!==ce,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||d!==R.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=R,d=R.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(kl,ch(n)),i.buffers.color.setClear(kl.r,kl.g,kl.b,_,a)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:g,dispose:S}}function U3(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(v,C,L,U,P){let N=!1,D=f(U,L,C);r!==D&&(r=D,c(r.object)),N=h(v,U,L,P),N&&m(v,U,L,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,_(v,C,L,U),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function f(v,C,L){let U=L.wireframe===!0,P=i[v.id];P===void 0&&(P={},i[v.id]=P);let N=P[C.id];N===void 0&&(N={},P[C.id]=N);let D=N[U];return D===void 0&&(D=d(l()),N[U]=D),D}function d(v){let C=[],L=[],U=[];for(let P=0;P<e;P++)C[P]=0,L[P]=0,U[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:U,object:v,attributes:{},index:null}}function h(v,C,L,U){let P=r.attributes,N=C.attributes,D=0,z=L.getAttributes();for(let F in z)if(z[F].location>=0){let tt=P[F],ot=N[F];if(ot===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor)),tt===void 0||tt.attribute!==ot||ot&&tt.data!==ot.data)return!0;D++}return r.attributesNum!==D||r.index!==U}function m(v,C,L,U){let P={},N=C.attributes,D=0,z=L.getAttributes();for(let F in z)if(z[F].location>=0){let tt=N[F];tt===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(tt=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(tt=v.instanceColor));let ot={};ot.attribute=tt,tt&&tt.data&&(ot.data=tt.data),P[F]=ot,D++}r.attributes=P,r.attributesNum=D,r.index=U}function x(){let v=r.newAttributes;for(let C=0,L=v.length;C<L;C++)v[C]=0}function g(v){p(v,0)}function p(v,C){let L=r.newAttributes,U=r.enabledAttributes,P=r.attributeDivisors;L[v]=1,U[v]===0&&(n.enableVertexAttribArray(v),U[v]=1),P[v]!==C&&(n.vertexAttribDivisor(v,C),P[v]=C)}function S(){let v=r.newAttributes,C=r.enabledAttributes;for(let L=0,U=C.length;L<U;L++)C[L]!==v[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function y(v,C,L,U,P,N,D){D===!0?n.vertexAttribIPointer(v,C,L,P,N):n.vertexAttribPointer(v,C,L,U,P,N)}function _(v,C,L,U){x();let P=U.attributes,N=L.getAttributes(),D=C.defaultAttributeValues;for(let z in N){let F=N[z];if(F.location>=0){let Y=P[z];if(Y===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor)),Y!==void 0){let tt=Y.normalized,ot=Y.itemSize,ht=t.get(Y);if(ht===void 0)continue;let ut=ht.buffer,X=ht.type,q=ht.bytesPerElement,st=X===n.INT||X===n.UNSIGNED_INT||Y.gpuType===rl;if(Y.isInterleavedBufferAttribute){let et=Y.data,dt=et.stride,wt=Y.offset;if(et.isInstancedInterleavedBuffer){for(let ct=0;ct<F.locationSize;ct++)p(F.location+ct,et.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ct=0;ct<F.locationSize;ct++)g(F.location+ct);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let ct=0;ct<F.locationSize;ct++)y(F.location+ct,ot/F.locationSize,X,tt,dt*q,(wt+ot/F.locationSize*ct)*q,st)}else{if(Y.isInstancedBufferAttribute){for(let et=0;et<F.locationSize;et++)p(F.location+et,Y.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let et=0;et<F.locationSize;et++)g(F.location+et);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let et=0;et<F.locationSize;et++)y(F.location+et,ot/F.locationSize,X,tt,ot*q,ot/F.locationSize*et*q,st)}}else if(D!==void 0){let tt=D[z];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(F.location,tt);break;case 3:n.vertexAttrib3fv(F.location,tt);break;case 4:n.vertexAttrib4fv(F.location,tt);break;default:n.vertexAttrib1fv(F.location,tt)}}}}S()}function R(){w();for(let v in i){let C=i[v];for(let L in C){let U=C[L];for(let P in U)u(U[P].object),delete U[P];delete C[L]}delete i[v]}}function A(v){if(i[v.id]===void 0)return;let C=i[v.id];for(let L in C){let U=C[L];for(let P in U)u(U[P].object),delete U[P];delete C[L]}delete i[v.id]}function b(v){for(let C in i){let L=i[C];if(L[v.id]===void 0)continue;let U=L[v.id];for(let P in U)u(U[P].object),delete U[P];delete L[v.id]}}function w(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function N3(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function a(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),e.update(u,i,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let h=0;for(let m=0;m<f;m++)h+=u[m];e.update(h,i,1)}function l(c,u,f,d){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<c.length;m++)a(c[m],u[m],d[m]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x]*d[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function F3(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Ln&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let w=b===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ti&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==qn&&!w)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:R,maxSamples:A}}function B3(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Jn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let S=r?0:i,y=S*4,_=p.clippingState||null;l.value=_,_=u(m,d,y,h);for(let R=0;R!==y;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,h,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=h+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=h;y!==x;++y,_+=4)a.copy(f[y]).applyMatrix4(S,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function O3(n){let t=new WeakMap;function e(a,o){return o===nl?a.mapping=fs:o===il&&(a.mapping=ds),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===nl||o===il)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ma(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function k3(n){let t=[],e=[],i=[],s=n,r=n-er+1+Hf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-er?l=Hf[a-n+er-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,m=6,x=3,g=2,p=1,S=new Float32Array(x*m*h),y=new Float32Array(g*m*h),_=new Float32Array(p*m*h);for(let A=0;A<h;A++){let b=A%3*2/3-1,w=A>2?0:-1,M=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];S.set(M,x*m*A),y.set(d,g*m*A);let v=[A,A,A,A,A,A];_.set(v,p*m*A)}let R=new ue;R.setAttribute("position",new we(S,x)),R.setAttribute("uv",new we(y,g)),R.setAttribute("faceIndex",new we(_,p)),t.push(R),s>er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function qf(n,t,e){let i=new Kn(n,t,e);return i.texture.mapping=so,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function V3(n,t,e){let i=new Float32Array(ys),s=new B(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Yf(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Zf(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Rh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function G3(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===nl||l===il,u=l===fs||l===ds;if(c||u){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Hl(n)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let h=o.image;return c&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new Hl(n)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function H3(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Gi("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function W3(n,t,e,i){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let h=r.get(d);h&&(t.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let h in d)t.update(d[h],n.ARRAY_BUFFER)}function c(f){let d=[],h=f.index,m=f.attributes.position,x=0;if(h!==null){let S=h.array;x=h.version;for(let y=0,_=S.length;y<_;y+=3){let R=S[y+0],A=S[y+1],b=S[y+2];d.push(R,A,A,b,b,R)}}else if(m!==void 0){let S=m.array;x=m.version;for(let y=0,_=S.length/3-1;y<_;y+=3){let R=y+0,A=y+1,b=y+2;d.push(R,A,A,b,b,R)}}else return;let g=new(lh(d)?Or:Br)(d,1);g.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function u(f){let d=r.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function X3(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,d*a,m),e.update(h,i,m))}function u(d,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=h[p];e.update(g,i,1)}function f(d,h,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,h[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,r,d,0,x,0,m);let p=0;for(let S=0;S<m;S++)p+=h[S]*x[S];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function q3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Y3(n,t,e){let i=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==f){let M=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],y=0;h===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*R*4*f),b=new Nr(A,_,R,f);b.type=qn,b.needsUpdate=!0;let w=y*4;for(let v=0;v<f;v++){let C=g[v],L=p[v],U=S[v],P=_*R*4*v;for(let N=0;N<C.count;N++){let D=N*w;h===!0&&(s.fromBufferAttribute(C,N),A[P+D+0]=s.x,A[P+D+1]=s.y,A[P+D+2]=s.z,A[P+D+3]=0),m===!0&&(s.fromBufferAttribute(L,N),A[P+D+4]=s.x,A[P+D+5]=s.y,A[P+D+6]=s.z,A[P+D+7]=0),x===!0&&(s.fromBufferAttribute(U,N),A[P+D+8]=s.x,A[P+D+9]=s.y,A[P+D+10]=s.z,A[P+D+11]=U.itemSize===4?s.w:1)}}d={count:f,texture:b,size:new St(_,R)},i.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let m=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Z3(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}function ir(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Xl(n,t){let e=Kf[t];e===void 0&&(e=new Int32Array(t),Kf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function J3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function $3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function K3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function j3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function Q3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;td.set(i),n.uniformMatrix2fv(this.addr,!1,td),Ne(e,i)}}function tm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Qf.set(i),n.uniformMatrix3fv(this.addr,!1,Qf),Ne(e,i)}}function em(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;jf.set(i),n.uniformMatrix4fv(this.addr,!1,jf),Ne(e,i)}}function nm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function im(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function sm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function rm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function om(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function am(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function lm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function cm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function hm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Jf.compareFunction=rh,r=Jf):r=dd,e.setTexture2D(t||r,s)}function um(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||md,s)}function fm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||gd,s)}function dm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||pd,s)}function pm(n){switch(n){case 5126:return J3;case 35664:return $3;case 35665:return K3;case 35666:return j3;case 35674:return Q3;case 35675:return tm;case 35676:return em;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return om;case 36294:return am;case 36295:return lm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return dm}}function mm(n,t){n.uniform1fv(this.addr,t)}function gm(n,t){let e=ir(t,this.size,2);n.uniform2fv(this.addr,e)}function xm(n,t){let e=ir(t,this.size,3);n.uniform3fv(this.addr,e)}function _m(n,t){let e=ir(t,this.size,4);n.uniform4fv(this.addr,e)}function ym(n,t){let e=ir(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function vm(n,t){let e=ir(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Mm(n,t){let e=ir(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Sm(n,t){n.uniform1iv(this.addr,t)}function bm(n,t){n.uniform2iv(this.addr,t)}function Tm(n,t){n.uniform3iv(this.addr,t)}function wm(n,t){n.uniform4iv(this.addr,t)}function Am(n,t){n.uniform1uiv(this.addr,t)}function Em(n,t){n.uniform2uiv(this.addr,t)}function Cm(n,t){n.uniform3uiv(this.addr,t)}function Rm(n,t){n.uniform4uiv(this.addr,t)}function Im(n,t,e){let i=this.cache,s=t.length,r=Xl(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||dd,r[a])}function Pm(n,t,e){let i=this.cache,s=t.length,r=Xl(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||md,r[a])}function Lm(n,t,e){let i=this.cache,s=t.length,r=Xl(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||gd,r[a])}function Dm(n,t,e){let i=this.cache,s=t.length,r=Xl(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pd,r[a])}function Um(n){switch(n){case 5126:return mm;case 35664:return gm;case 35665:return xm;case 35666:return _m;case 35674:return ym;case 35675:return vm;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return bm;case 35668:case 35672:return Tm;case 35669:case 35673:return wm;case 5125:return Am;case 36294:return Em;case 36295:return Cm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}function ed(n,t){n.seq.push(t),n.map[t.id]=t}function Nm(n,t,e){let i=n.name,s=i.length;for(vh.lastIndex=0;;){let r=vh.exec(i),a=vh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ed(e,c===void 0?new Mh(o,n,t):new Sh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new bh(o),ed(e,f)),e=f}}}function nd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function Om(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function zm(n){ne._getMatrix(id,ne.workingColorSpace,n);let t=`mat3( ${id.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case Lr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Om(n.getShaderSource(t),a)}else return s}function km(n,t){let e=zm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vm(n,t){let e;switch(t){case pf:e="Linear";break;case mf:e="Reinhard";break;case gf:e="Cineon";break;case xf:e="ACESFilmic";break;case yf:e="AgX";break;case vf:e="Neutral";break;case _f:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Gm(){ne.getLuminanceCoefficients(Gl);let n=Gl.x.toFixed(4),t=Gl.y.toFixed(4),e=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function Wm(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Xm(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function fo(n){return n!==""}function rd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function od(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Th(n){return n.replace(qm,Zm)}function Zm(n,t){let e=Zt[t];if(e===void 0){let i=Ym.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Th(e)}function ad(n){return n.replace(Jm,$m)}function $m(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Km(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===no?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Yu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function jm(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fs:case ds:t="ENVMAP_TYPE_CUBE";break;case so:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qm(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ds&&(t="ENVMAP_MODE_REFRACTION"),t}function t4(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case io:t="ENVMAP_BLENDING_MULTIPLY";break;case el:t="ENVMAP_BLENDING_MIX";break;case df:t="ENVMAP_BLENDING_ADD";break}return t}function e4(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function n4(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Km(e),c=jm(e),u=Qm(e),f=t4(e),d=e4(e),h=Hm(e),m=Wm(r),x=s.createProgram(),g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fo).join(`
`),p.length>0&&(p+=`
`)):(g=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),p=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==vi?Vm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,km("linearToOutputTexel",e.outputColorSpace),Gm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fo).join(`
`)),a=Th(a),a=rd(a,e),a=od(a,e),o=Th(o),o=rd(o,e),o=od(o,e),a=ad(a),o=ad(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=S+g+a,_=S+p+o,R=nd(s,s.VERTEX_SHADER,y),A=nd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,R),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(R).trim(),P=s.getShaderInfoLog(A).trim(),N=!0,D=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,R,A);else{let z=sd(s,R,"vertex"),F=sd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+z+`
`+F)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||P==="")&&(D=!1);D&&(C.diagnostics={runnable:N,programLog:L,vertexShader:{log:U,prefix:g},fragmentShader:{log:P,prefix:p}})}s.deleteShader(R),s.deleteShader(A),w=new nr(s,x),M=Xm(s,x)}let w;this.getUniforms=function(){return w===void 0&&b(this),w};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Fm)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}function s4(n,t,e,i,s,r,a){let o=new Fr,l=new wh,c=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,h=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,v,C,L,U){let P=L.fog,N=U.geometry,D=M.isMeshStandardMaterial?L.environment:null,z=(M.isMeshStandardMaterial?e:t).get(M.envMap||D),F=z&&z.mapping===so?z.image.height:null,Y=m[M.type];M.precision!==null&&(h=s.getMaxPrecision(M.precision),h!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));let tt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=tt!==void 0?tt.length:0,ht=0;N.morphAttributes.position!==void 0&&(ht=1),N.morphAttributes.normal!==void 0&&(ht=2),N.morphAttributes.color!==void 0&&(ht=3);let ut,X,q,st;if(Y){let ae=ei[Y];ut=ae.vertexShader,X=ae.fragmentShader}else ut=M.vertexShader,X=M.fragmentShader,l.update(M),q=l.getVertexShaderID(M),st=l.getFragmentShaderID(M);let et=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),wt=U.isInstancedMesh===!0,ct=U.isBatchedMesh===!0,Pt=!!M.map,Bt=!!M.matcap,Nt=!!z,O=!!M.aoMap,Le=!!M.lightMap,Xt=!!M.bumpMap,Ct=!!M.normalMap,mt=!!M.displacementMap,Ot=!!M.emissiveMap,pt=!!M.metalnessMap,I=!!M.roughnessMap,T=M.anisotropy>0,W=M.clearcoat>0,j=M.dispersion>0,nt=M.iridescence>0,$=M.sheen>0,xt=M.transmission>0,at=T&&!!M.anisotropyMap,ft=W&&!!M.clearcoatMap,kt=W&&!!M.clearcoatNormalMap,rt=W&&!!M.clearcoatRoughnessMap,vt=nt&&!!M.iridescenceMap,Ft=nt&&!!M.iridescenceThicknessMap,It=$&&!!M.sheenColorMap,At=$&&!!M.sheenRoughnessMap,te=!!M.specularMap,Yt=!!M.specularColorMap,fe=!!M.specularIntensityMap,V=xt&&!!M.transmissionMap,_t=xt&&!!M.thicknessMap,K=!!M.gradientMap,it=!!M.alphaMap,bt=M.alphaTest>0,Mt=!!M.alphaHash,qt=!!M.extensions,be=vi;M.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(be=n.toneMapping);let Xe={shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:ut,fragmentShader:X,defines:M.defines,customVertexShaderID:q,customFragmentShaderID:st,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:ct,batchingColor:ct&&U._colorsTexture!==null,instancing:wt,instancingColor:wt&&U.instanceColor!==null,instancingMorph:wt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ss,alphaToCoverage:!!M.alphaToCoverage,map:Pt,matcap:Bt,envMap:Nt,envMapMode:Nt&&z.mapping,envMapCubeUVHeight:F,aoMap:O,lightMap:Le,bumpMap:Xt,normalMap:Ct,displacementMap:d&&mt,emissiveMap:Ot,normalMapObjectSpace:Ct&&M.normalMapType===Tf,normalMapTangentSpace:Ct&&M.normalMapType===Ol,metalnessMap:pt,roughnessMap:I,anisotropy:T,anisotropyMap:at,clearcoat:W,clearcoatMap:ft,clearcoatNormalMap:kt,clearcoatRoughnessMap:rt,dispersion:j,iridescence:nt,iridescenceMap:vt,iridescenceThicknessMap:Ft,sheen:$,sheenColorMap:It,sheenRoughnessMap:At,specularMap:te,specularColorMap:Yt,specularIntensityMap:fe,transmission:xt,transmissionMap:V,thicknessMap:_t,gradientMap:K,opaque:M.transparent===!1&&M.blending===gi&&M.alphaToCoverage===!1,alphaMap:it,alphaTest:bt,alphaHash:Mt,combine:M.combine,mapUv:Pt&&x(M.map.channel),aoMapUv:O&&x(M.aoMap.channel),lightMapUv:Le&&x(M.lightMap.channel),bumpMapUv:Xt&&x(M.bumpMap.channel),normalMapUv:Ct&&x(M.normalMap.channel),displacementMapUv:mt&&x(M.displacementMap.channel),emissiveMapUv:Ot&&x(M.emissiveMap.channel),metalnessMapUv:pt&&x(M.metalnessMap.channel),roughnessMapUv:I&&x(M.roughnessMap.channel),anisotropyMapUv:at&&x(M.anisotropyMap.channel),clearcoatMapUv:ft&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:kt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:It&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(M.sheenRoughnessMap.channel),specularMapUv:te&&x(M.specularMap.channel),specularColorMapUv:Yt&&x(M.specularColorMap.channel),specularIntensityMapUv:fe&&x(M.specularIntensityMap.channel),transmissionMapUv:V&&x(M.transmissionMap.channel),thicknessMapUv:_t&&x(M.thicknessMap.channel),alphaMapUv:it&&x(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ct||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(Pt||it),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:dt,skinning:U.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ht,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:be,decodeVideoTexture:Pt&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===ce,decodeVideoTextureEmissive:Ot&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Be,flipSided:M.side===He,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&M.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)v.push(C),v.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(S(v,M),y(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function S(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function y(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){let v=m[M.type],C;if(v){let L=ei[v];C=Bf.clone(L.uniforms)}else C=M.uniforms;return C}function R(M,v){let C;for(let L=0,U=u.length;L<U;L++){let P=u[L];if(P.cacheKey===v){C=P,++C.usedTimes;break}}return C===void 0&&(C=new n4(n,v,M,r),u.push(C)),C}function A(M){if(--M.usedTimes===0){let v=u.indexOf(M);u[v]=u[u.length-1],u.pop(),M.destroy()}}function b(M){l.remove(M)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:b,programs:u,dispose:w}}function r4(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function o4(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function cd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,d,h,m,x,g){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},n[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function o(f,d,h,m,x,g){let p=a(f,d,h,m,x,g);h.transmission>0?i.push(p):h.transparent===!0?s.push(p):e.push(p)}function l(f,d,h,m,x,g){let p=a(f,d,h,m,x,g);h.transmission>0?i.unshift(p):h.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||o4),i.length>1&&i.sort(d||cd),s.length>1&&s.sort(d||cd)}function u(){for(let f=t,d=n.length;f<d;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function a4(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new hd,n.set(i,[a])):s>=r.length?(a=new hd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function l4(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Rt};break;case"SpotLight":e={position:new B,direction:new B,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function c4(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function u4(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function f4(n){let t=new l4,e=c4(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new he,a=new he;function o(c){let u=0,f=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let h=0,m=0,x=0,g=0,p=0,S=0,y=0,_=0,R=0,A=0,b=0;c.sort(u4);for(let M=0,v=c.length;M<v;M++){let C=c[M],L=C.color,U=C.intensity,P=C.distance,N=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=L.r*U,f+=L.g*U,d+=L.b*U;else if(C.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(C.sh.coefficients[D],U);b++}else if(C.isDirectionalLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,F=e.get(C);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.directionalShadow[h]=F,i.directionalShadowMap[h]=N,i.directionalShadowMatrix[h]=C.shadow.matrix,S++}i.directional[h]=D,h++}else if(C.isSpotLight){let D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(L).multiplyScalar(U),D.distance=P,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,i.spot[x]=D;let z=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,z.updateMatrices(C),C.castShadow&&A++),i.spotLightMatrix[x]=z.matrix,C.castShadow){let F=e.get(C);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=N,_++}x++}else if(C.isRectAreaLight){let D=t.get(C);D.color.copy(L).multiplyScalar(U),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=D,g++}else if(C.isPointLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let z=C.shadow,F=e.get(C);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,F.shadowCameraNear=z.camera.near,F.shadowCameraFar=z.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=C.shadow.matrix,y++}i.point[m]=D,m++}else if(C.isHemisphereLight){let D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(U),D.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[p]=D,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let w=i.hash;(w.directionalLength!==h||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==S||w.numPointShadows!==y||w.numSpotShadows!==_||w.numSpotMaps!==R||w.numLightProbes!==b)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=b,w.directionalLength=h,w.pointLength=m,w.spotLength=x,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=S,w.numPointShadows=y,w.numSpotShadows=_,w.numSpotMaps=R,w.numLightProbes=b,i.version=h4++)}function l(c,u){let f=0,d=0,h=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let y=c[p];if(y.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(y.isSpotLight){let _=i.spot[h];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(y.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function ud(n){let t=new f4(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function d4(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ud(n),t.set(s,[o])):r>=a.length?(o=new ud(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function g4(n,t,e){let i=new Js,s=new St,r=new St,a=new Se,o=new Fa({depthPacking:bf}),l=new Ba,c={},u=e.maxTextureSize,f={[mi]:He,[He]:mi,[Be]:Be},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:p4,fragmentShader:m4}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let m=new ue;m.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Wt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=no;let p=this.type;this.render=function(A,b,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),v=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(_i),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=p!==Qn&&this.type===Qn,P=p===Qn&&this.type!==Qn;for(let N=0,D=A.length;N<D;N++){let z=A[N],F=z.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Y=F.getFrameExtents();if(s.multiply(Y),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,F.mapSize.y=r.y)),F.map===null||U===!0||P===!0){let ot=this.type!==Qn?{minFilter:Je,magFilter:Je}:{};F.map!==null&&F.map.dispose(),F.map=new Kn(s.x,s.y,ot),F.map.texture.name=z.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let tt=F.getViewportCount();for(let ot=0;ot<tt;ot++){let ht=F.getViewport(ot);a.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),L.viewport(a),F.updateMatrices(z,ot),i=F.getFrustum(),_(b,w,F.camera,z,this.type)}F.isPointLightShadow!==!0&&this.type===Qn&&S(F,w),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,v,C)};function S(A,b){let w=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Kn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(b,null,w,d,x,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(b,null,w,h,x,null)}function y(A,b,w,M){let v=null,C=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)v=C;else if(v=w.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let L=v.uuid,U=b.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let N=P[U];N===void 0&&(N=v.clone(),P[U]=N,b.addEventListener("dispose",R)),v=N}if(v.visible=b.visible,v.wireframe=b.wireframe,M===Qn?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:f[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=n.properties.get(v);L.light=w}return v}function _(A,b,w,M,v){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Qn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let U=t.update(A),P=A.material;if(Array.isArray(P)){let N=U.groups;for(let D=0,z=N.length;D<z;D++){let F=N[D],Y=P[F.materialIndex];if(Y&&Y.visible){let tt=y(A,Y,M,v);A.onBeforeShadow(n,A,b,w,U,tt,F),n.renderBufferDirect(w,null,U,tt,A,F),A.onAfterShadow(n,A,b,w,U,tt,F)}}}else if(P.visible){let N=y(A,P,M,v);A.onBeforeShadow(n,A,b,w,U,N,null),n.renderBufferDirect(w,null,U,N,A,null),A.onAfterShadow(n,A,b,w,U,N,null)}}let L=A.children;for(let U=0,P=L.length;U<P;U++)_(L[U],b,w,M,v)}function R(A){A.target.removeEventListener("dispose",R);for(let w in c){let M=c[w],v=A.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}function _4(n,t){function e(){let V=!1,_t=new Se,K=null,it=new Se(0,0,0,0);return{setMask:function(bt){K!==bt&&!V&&(n.colorMask(bt,bt,bt,bt),K=bt)},setLocked:function(bt){V=bt},setClear:function(bt,Mt,qt,be,Xe){Xe===!0&&(bt*=be,Mt*=be,qt*=be),_t.set(bt,Mt,qt,be),it.equals(_t)===!1&&(n.clearColor(bt,Mt,qt,be),it.copy(_t))},reset:function(){V=!1,K=null,it.set(-1,0,0,0)}}}function i(){let V=!1,_t=!1,K=null,it=null,bt=null;return{setReversed:function(Mt){if(_t!==Mt){let qt=t.get("EXT_clip_control");_t?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let be=bt;bt=null,this.setClear(be)}_t=Mt},getReversed:function(){return _t},setTest:function(Mt){Mt?et(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(Mt){K!==Mt&&!V&&(n.depthMask(Mt),K=Mt)},setFunc:function(Mt){if(_t&&(Mt=x4[Mt]),it!==Mt){switch(Mt){case Za:n.depthFunc(n.NEVER);break;case Ja:n.depthFunc(n.ALWAYS);break;case $a:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case Ka:n.depthFunc(n.EQUAL);break;case ja:n.depthFunc(n.GEQUAL);break;case Qa:n.depthFunc(n.GREATER);break;case tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=Mt}},setLocked:function(Mt){V=Mt},setClear:function(Mt){bt!==Mt&&(_t&&(Mt=1-Mt),n.clearDepth(Mt),bt=Mt)},reset:function(){V=!1,K=null,it=null,bt=null,_t=!1}}}function s(){let V=!1,_t=null,K=null,it=null,bt=null,Mt=null,qt=null,be=null,Xe=null;return{setTest:function(ae){V||(ae?et(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(ae){_t!==ae&&!V&&(n.stencilMask(ae),_t=ae)},setFunc:function(ae,On,oi){(K!==ae||it!==On||bt!==oi)&&(n.stencilFunc(ae,On,oi),K=ae,it=On,bt=oi)},setOp:function(ae,On,oi){(Mt!==ae||qt!==On||be!==oi)&&(n.stencilOp(ae,On,oi),Mt=ae,qt=On,be=oi)},setLocked:function(ae){V=ae},setClear:function(ae){Xe!==ae&&(n.clearStencil(ae),Xe=ae)},reset:function(){V=!1,_t=null,K=null,it=null,bt=null,Mt=null,qt=null,be=null,Xe=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,h=[],m=null,x=!1,g=null,p=null,S=null,y=null,_=null,R=null,A=null,b=new Rt(0,0,0),w=0,M=!1,v=null,C=null,L=null,U=null,P=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,z=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=z>=1):F.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=z>=2);let Y=null,tt={},ot=n.getParameter(n.SCISSOR_BOX),ht=n.getParameter(n.VIEWPORT),ut=new Se().fromArray(ot),X=new Se().fromArray(ht);function q(V,_t,K,it){let bt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(V,Mt),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<K;qt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(_t+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return Mt}let st={};st[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),st[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),st[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(n.DEPTH_TEST),a.setFunc(ns),Xt(!1),Ct(qc),et(n.CULL_FACE),O(_i);function et(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function dt(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function wt(V,_t){return f[V]!==_t?(n.bindFramebuffer(V,_t),f[V]=_t,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_t),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function ct(V,_t){let K=h,it=!1;if(V){K=d.get(_t),K===void 0&&(K=[],d.set(_t,K));let bt=V.textures;if(K.length!==bt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,qt=bt.length;Mt<qt;Mt++)K[Mt]=n.COLOR_ATTACHMENT0+Mt;K.length=bt.length,it=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,it=!0);it&&n.drawBuffers(K)}function Pt(V){return m!==V?(n.useProgram(V),m=V,!0):!1}let Bt={[Di]:n.FUNC_ADD,[Ju]:n.FUNC_SUBTRACT,[$u]:n.FUNC_REVERSE_SUBTRACT};Bt[Ku]=n.MIN,Bt[ju]=n.MAX;let Nt={[Qu]:n.ZERO,[tf]:n.ONE,[ef]:n.SRC_COLOR,[fa]:n.SRC_ALPHA,[lf]:n.SRC_ALPHA_SATURATE,[of]:n.DST_COLOR,[sf]:n.DST_ALPHA,[nf]:n.ONE_MINUS_SRC_COLOR,[da]:n.ONE_MINUS_SRC_ALPHA,[af]:n.ONE_MINUS_DST_COLOR,[rf]:n.ONE_MINUS_DST_ALPHA,[cf]:n.CONSTANT_COLOR,[hf]:n.ONE_MINUS_CONSTANT_COLOR,[uf]:n.CONSTANT_ALPHA,[ff]:n.ONE_MINUS_CONSTANT_ALPHA};function O(V,_t,K,it,bt,Mt,qt,be,Xe,ae){if(V===_i){x===!0&&(dt(n.BLEND),x=!1);return}if(x===!1&&(et(n.BLEND),x=!0),V!==Zu){if(V!==g||ae!==M){if((p!==Di||_!==Di)&&(n.blendEquation(n.FUNC_ADD),p=Di,_=Di),ae)switch(V){case gi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yi:n.blendFunc(n.ONE,n.ONE);break;case Yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}S=null,y=null,R=null,A=null,b.set(0,0,0),w=0,g=V,M=ae}return}bt=bt||_t,Mt=Mt||K,qt=qt||it,(_t!==p||bt!==_)&&(n.blendEquationSeparate(Bt[_t],Bt[bt]),p=_t,_=bt),(K!==S||it!==y||Mt!==R||qt!==A)&&(n.blendFuncSeparate(Nt[K],Nt[it],Nt[Mt],Nt[qt]),S=K,y=it,R=Mt,A=qt),(be.equals(b)===!1||Xe!==w)&&(n.blendColor(be.r,be.g,be.b,Xe),b.copy(be),w=Xe),g=V,M=!1}function Le(V,_t){V.side===Be?dt(n.CULL_FACE):et(n.CULL_FACE);let K=V.side===He;_t&&(K=!K),Xt(K),V.blending===gi&&V.transparent===!1?O(_i):O(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let it=V.stencilWrite;o.setTest(it),it&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ot(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(V){v!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),v=V)}function Ct(V){V!==Xu?(et(n.CULL_FACE),V!==C&&(V===qc?n.cullFace(n.BACK):V===qu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),C=V}function mt(V){V!==L&&(D&&n.lineWidth(V),L=V)}function Ot(V,_t,K){V?(et(n.POLYGON_OFFSET_FILL),(U!==_t||P!==K)&&(n.polygonOffset(_t,K),U=_t,P=K)):dt(n.POLYGON_OFFSET_FILL)}function pt(V){V?et(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function I(V){V===void 0&&(V=n.TEXTURE0+N-1),Y!==V&&(n.activeTexture(V),Y=V)}function T(V,_t,K){K===void 0&&(Y===null?K=n.TEXTURE0+N-1:K=Y);let it=tt[K];it===void 0&&(it={type:void 0,texture:void 0},tt[K]=it),(it.type!==V||it.texture!==_t)&&(Y!==K&&(n.activeTexture(K),Y=K),n.bindTexture(V,_t||st[V]),it.type=V,it.texture=_t)}function W(){let V=tt[Y];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function j(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function kt(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function vt(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ft(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function It(V){ut.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),ut.copy(V))}function At(V){X.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),X.copy(V))}function te(V,_t){let K=c.get(_t);K===void 0&&(K=new WeakMap,c.set(_t,K));let it=K.get(V);it===void 0&&(it=n.getUniformBlockIndex(_t,V.name),K.set(V,it))}function Yt(V,_t){let it=c.get(_t).get(V);l.get(_t)!==it&&(n.uniformBlockBinding(_t,it,V.__bindingPointIndex),l.set(_t,it))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Y=null,tt={},f={},d=new WeakMap,h=[],m=null,x=!1,g=null,p=null,S=null,y=null,_=null,R=null,A=null,b=new Rt(0,0,0),w=0,M=!1,v=null,C=null,L=null,U=null,P=null,ut.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:dt,bindFramebuffer:wt,drawBuffers:ct,useProgram:Pt,setBlending:O,setMaterial:Le,setFlipSided:Xt,setCullFace:Ct,setLineWidth:mt,setPolygonOffset:Ot,setScissorTest:pt,activeTexture:I,bindTexture:T,unbindTexture:W,compressedTexImage2D:j,compressedTexImage3D:nt,texImage2D:vt,texImage3D:Ft,updateUBOMapping:te,uniformBlockBinding:Yt,texStorage2D:kt,texStorage3D:rt,texSubImage2D:$,texSubImage3D:xt,compressedTexSubImage2D:at,compressedTexSubImage3D:ft,scissor:It,viewport:At,reset:fe}}function y4(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return h?new OffscreenCanvas(I,T):Ur("canvas")}function x(I,T,W){let j=1,nt=pt(I);if((nt.width>W||nt.height>W)&&(j=W/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(j*nt.width),xt=Math.floor(j*nt.height);f===void 0&&(f=m($,xt));let at=T?m($,xt):f;return at.width=$,at.height=xt,at.getContext("2d").drawImage(I,0,0,$,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+$+"x"+xt+")."),at}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,T,W,j,nt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=T;if(T===n.RED&&(W===n.FLOAT&&($=n.R32F),W===n.HALF_FLOAT&&($=n.R16F),W===n.UNSIGNED_BYTE&&($=n.R8)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.R8UI),W===n.UNSIGNED_SHORT&&($=n.R16UI),W===n.UNSIGNED_INT&&($=n.R32UI),W===n.BYTE&&($=n.R8I),W===n.SHORT&&($=n.R16I),W===n.INT&&($=n.R32I)),T===n.RG&&(W===n.FLOAT&&($=n.RG32F),W===n.HALF_FLOAT&&($=n.RG16F),W===n.UNSIGNED_BYTE&&($=n.RG8)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RG8UI),W===n.UNSIGNED_SHORT&&($=n.RG16UI),W===n.UNSIGNED_INT&&($=n.RG32UI),W===n.BYTE&&($=n.RG8I),W===n.SHORT&&($=n.RG16I),W===n.INT&&($=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGB8UI),W===n.UNSIGNED_SHORT&&($=n.RGB16UI),W===n.UNSIGNED_INT&&($=n.RGB32UI),W===n.BYTE&&($=n.RGB8I),W===n.SHORT&&($=n.RGB16I),W===n.INT&&($=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGBA8UI),W===n.UNSIGNED_SHORT&&($=n.RGBA16UI),W===n.UNSIGNED_INT&&($=n.RGBA32UI),W===n.BYTE&&($=n.RGBA8I),W===n.SHORT&&($=n.RGBA16I),W===n.INT&&($=n.RGBA32I)),T===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),T===n.RGBA){let xt=nt?Lr:ne.getTransfer(j);W===n.FLOAT&&($=n.RGBA32F),W===n.HALF_FLOAT&&($=n.RGBA16F),W===n.UNSIGNED_BYTE&&($=xt===ce?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(I,T){let W;return I?T===null||T===Vi||T===ps?W=n.DEPTH24_STENCIL8:T===qn?W=n.DEPTH32F_STENCIL8:T===js&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vi||T===ps?W=n.DEPTH_COMPONENT24:T===qn?W=n.DEPTH_COMPONENT32F:T===js&&(W=n.DEPTH_COMPONENT16),W}function R(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Je&&I.minFilter!==yn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function A(I){let T=I.target;T.removeEventListener("dispose",A),w(T),T.isVideoTexture&&u.delete(T)}function b(I){let T=I.target;T.removeEventListener("dispose",b),v(T)}function w(I){let T=i.get(I);if(T.__webglInit===void 0)return;let W=I.source,j=d.get(W);if(j){let nt=j[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(I),Object.keys(j).length===0&&d.delete(W)}i.remove(I)}function M(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let W=I.source,j=d.get(W);delete j[T.__cacheKey],a.memory.textures--}function v(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let nt=0;nt<T.__webglFramebuffer[j].length;nt++)n.deleteFramebuffer(T.__webglFramebuffer[j][nt]);else n.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)n.deleteFramebuffer(T.__webglFramebuffer[j]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let W=I.textures;for(let j=0,nt=W.length;j<nt;j++){let $=i.get(W[j]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(W[j])}i.remove(I)}let C=0;function L(){C=0}function U(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function P(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function N(I,T){let W=i.get(I);if(I.isVideoTexture&&mt(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let j=I.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,I,T);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function D(I,T){let W=i.get(I);if(I.version>0&&W.__version!==I.version){X(W,I,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function z(I,T){let W=i.get(I);if(I.version>0&&W.__version!==I.version){X(W,I,T);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function F(I,T){let W=i.get(I);if(I.version>0&&W.__version!==I.version){q(W,I,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}let Y={[Ui]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[pa]:n.MIRRORED_REPEAT},tt={[Je]:n.NEAREST,[Mf]:n.NEAREST_MIPMAP_NEAREST,[ro]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[sl]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},ot={[wf]:n.NEVER,[Pf]:n.ALWAYS,[Af]:n.LESS,[rh]:n.LEQUAL,[Ef]:n.EQUAL,[If]:n.GEQUAL,[Cf]:n.GREATER,[Rf]:n.NOTEQUAL};function ht(I,T){if(T.type===qn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===yn||T.magFilter===sl||T.magFilter===ro||T.magFilter===ki||T.minFilter===yn||T.minFilter===sl||T.minFilter===ro||T.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Y[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Y[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Y[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,tt[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,tt[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Je||T.minFilter!==ro&&T.minFilter!==ki||T.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ut(I,T){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",A));let j=T.source,nt=d.get(j);nt===void 0&&(nt={},d.set(j,nt));let $=P(T);if($!==I.__cacheKey){nt[$]===void 0&&(nt[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),nt[$].usedTimes++;let xt=nt[I.__cacheKey];xt!==void 0&&(nt[I.__cacheKey].usedTimes--,xt.usedTimes===0&&M(T)),I.__cacheKey=$,I.__webglTexture=nt[$].texture}return W}function X(I,T,W){let j=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=n.TEXTURE_3D);let nt=ut(I,T),$=T.source;e.bindTexture(j,I.__webglTexture,n.TEXTURE0+W);let xt=i.get($);if($.version!==xt.__version||nt===!0){e.activeTexture(n.TEXTURE0+W);let at=ne.getPrimaries(ne.workingColorSpace),ft=T.colorSpace===Mi?null:ne.getPrimaries(T.colorSpace),kt=T.colorSpace===Mi||at===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let rt=x(T.image,!1,s.maxTextureSize);rt=Ot(T,rt);let vt=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type),It=y(T.internalFormat,vt,Ft,T.colorSpace,T.isVideoTexture);ht(j,T);let At,te=T.mipmaps,Yt=T.isVideoTexture!==!0,fe=xt.__version===void 0||nt===!0,V=$.dataReady,_t=R(T,rt);if(T.isDepthTexture)It=_(T.format===is,T.type),fe&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,It,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,It,rt.width,rt.height,0,vt,Ft,null));else if(T.isDataTexture)if(te.length>0){Yt&&fe&&e.texStorage2D(n.TEXTURE_2D,_t,It,te[0].width,te[0].height);for(let K=0,it=te.length;K<it;K++)At=te[K],Yt?V&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,At.width,At.height,vt,Ft,At.data):e.texImage2D(n.TEXTURE_2D,K,It,At.width,At.height,0,vt,Ft,At.data);T.generateMipmaps=!1}else Yt?(fe&&e.texStorage2D(n.TEXTURE_2D,_t,It,rt.width,rt.height),V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt.width,rt.height,vt,Ft,rt.data)):e.texImage2D(n.TEXTURE_2D,0,It,rt.width,rt.height,0,vt,Ft,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Yt&&fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,It,te[0].width,te[0].height,rt.depth);for(let K=0,it=te.length;K<it;K++)if(At=te[K],T.format!==Ln)if(vt!==null)if(Yt){if(V)if(T.layerUpdates.size>0){let bt=dh(At.width,At.height,T.format,T.type);for(let Mt of T.layerUpdates){let qt=At.data.subarray(Mt*bt/At.data.BYTES_PER_ELEMENT,(Mt+1)*bt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Mt,At.width,At.height,1,vt,qt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,rt.depth,vt,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,It,At.width,At.height,rt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?V&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,rt.depth,vt,Ft,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,It,At.width,At.height,rt.depth,0,vt,Ft,At.data)}else{Yt&&fe&&e.texStorage2D(n.TEXTURE_2D,_t,It,te[0].width,te[0].height);for(let K=0,it=te.length;K<it;K++)At=te[K],T.format!==Ln?vt!==null?Yt?V&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,At.width,At.height,vt,At.data):e.compressedTexImage2D(n.TEXTURE_2D,K,It,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?V&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,At.width,At.height,vt,Ft,At.data):e.texImage2D(n.TEXTURE_2D,K,It,At.width,At.height,0,vt,Ft,At.data)}else if(T.isDataArrayTexture)if(Yt){if(fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,It,rt.width,rt.height,rt.depth),V)if(T.layerUpdates.size>0){let K=dh(rt.width,rt.height,T.format,T.type);for(let it of T.layerUpdates){let bt=rt.data.subarray(it*K/rt.data.BYTES_PER_ELEMENT,(it+1)*K/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,rt.width,rt.height,1,vt,Ft,bt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,vt,Ft,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,It,rt.width,rt.height,rt.depth,0,vt,Ft,rt.data);else if(T.isData3DTexture)Yt?(fe&&e.texStorage3D(n.TEXTURE_3D,_t,It,rt.width,rt.height,rt.depth),V&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,vt,Ft,rt.data)):e.texImage3D(n.TEXTURE_3D,0,It,rt.width,rt.height,rt.depth,0,vt,Ft,rt.data);else if(T.isFramebufferTexture){if(fe)if(Yt)e.texStorage2D(n.TEXTURE_2D,_t,It,rt.width,rt.height);else{let K=rt.width,it=rt.height;for(let bt=0;bt<_t;bt++)e.texImage2D(n.TEXTURE_2D,bt,It,K,it,0,vt,Ft,null),K>>=1,it>>=1}}else if(te.length>0){if(Yt&&fe){let K=pt(te[0]);e.texStorage2D(n.TEXTURE_2D,_t,It,K.width,K.height)}for(let K=0,it=te.length;K<it;K++)At=te[K],Yt?V&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,vt,Ft,At):e.texImage2D(n.TEXTURE_2D,K,It,vt,Ft,At);T.generateMipmaps=!1}else if(Yt){if(fe){let K=pt(rt);e.texStorage2D(n.TEXTURE_2D,_t,It,K.width,K.height)}V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Ft,rt)}else e.texImage2D(n.TEXTURE_2D,0,It,vt,Ft,rt);g(T)&&p(j),xt.__version=$.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function q(I,T,W){if(T.image.length!==6)return;let j=ut(I,T),nt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);let $=i.get(nt);if(nt.version!==$.__version||j===!0){e.activeTexture(n.TEXTURE0+W);let xt=ne.getPrimaries(ne.workingColorSpace),at=T.colorSpace===Mi?null:ne.getPrimaries(T.colorSpace),ft=T.colorSpace===Mi||xt===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let kt=T.isCompressedTexture||T.image[0].isCompressedTexture,rt=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let it=0;it<6;it++)!kt&&!rt?vt[it]=x(T.image[it],!0,s.maxCubemapSize):vt[it]=rt?T.image[it].image:T.image[it],vt[it]=Ot(T,vt[it]);let Ft=vt[0],It=r.convert(T.format,T.colorSpace),At=r.convert(T.type),te=y(T.internalFormat,It,At,T.colorSpace),Yt=T.isVideoTexture!==!0,fe=$.__version===void 0||j===!0,V=nt.dataReady,_t=R(T,Ft);ht(n.TEXTURE_CUBE_MAP,T);let K;if(kt){Yt&&fe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,te,Ft.width,Ft.height);for(let it=0;it<6;it++){K=vt[it].mipmaps;for(let bt=0;bt<K.length;bt++){let Mt=K[bt];T.format!==Ln?It!==null?Yt?V&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,0,0,Mt.width,Mt.height,It,Mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,te,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,0,0,Mt.width,Mt.height,It,At,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,te,Mt.width,Mt.height,0,It,At,Mt.data)}}}else{if(K=T.mipmaps,Yt&&fe){K.length>0&&_t++;let it=pt(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,te,it.width,it.height)}for(let it=0;it<6;it++)if(rt){Yt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,vt[it].width,vt[it].height,It,At,vt[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,te,vt[it].width,vt[it].height,0,It,At,vt[it].data);for(let bt=0;bt<K.length;bt++){let qt=K[bt].image[it].image;Yt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,0,0,qt.width,qt.height,It,At,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,te,qt.width,qt.height,0,It,At,qt.data)}}else{Yt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,It,At,vt[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,te,It,At,vt[it]);for(let bt=0;bt<K.length;bt++){let Mt=K[bt];Yt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,0,0,It,At,Mt.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,te,It,At,Mt.image[it])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),$.__version=nt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function st(I,T,W,j,nt,$){let xt=r.convert(W.format,W.colorSpace),at=r.convert(W.type),ft=y(W.internalFormat,xt,at,W.colorSpace),kt=i.get(T),rt=i.get(W);if(rt.__renderTarget=T,!kt.__hasExternalTextures){let vt=Math.max(1,T.width>>$),Ft=Math.max(1,T.height>>$);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,$,ft,vt,Ft,T.depth,0,xt,at,null):e.texImage2D(nt,$,ft,vt,Ft,0,xt,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Ct(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,nt,rt.__webglTexture,0,Xt(T)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,nt,rt.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function et(I,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let j=T.depthTexture,nt=j&&j.isDepthTexture?j.type:null,$=_(T.stencilBuffer,nt),xt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=Xt(T);Ct(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,$,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,$,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,$,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,I)}else{let j=T.textures;for(let nt=0;nt<j.length;nt++){let $=j[nt],xt=r.convert($.format,$.colorSpace),at=r.convert($.type),ft=y($.internalFormat,xt,at,$.colorSpace),kt=Xt(T);W&&Ct(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,ft,T.width,T.height):Ct(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt,ft,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ft,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(T.depthTexture);j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);let nt=j.__webglTexture,$=Xt(T);if(T.depthTexture.format===es)Ct(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(T.depthTexture.format===is)Ct(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function wt(I){let T=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let j=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=j}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");dt(T.__webglFramebuffer,I)}else if(W){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=n.createRenderbuffer(),et(T.__webglDepthbuffer[j],I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,$)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),et(T.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(I,T,W){let j=i.get(I);T!==void 0&&st(j.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&wt(I)}function Pt(I){let T=I.texture,W=i.get(I),j=i.get(T);I.addEventListener("dispose",b);let nt=I.textures,$=I.isWebGLCubeRenderTarget===!0,xt=nt.length>1;if(xt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=T.version,a.memory.textures++),$){W.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[at]=[];for(let ft=0;ft<T.mipmaps.length;ft++)W.__webglFramebuffer[at][ft]=n.createFramebuffer()}else W.__webglFramebuffer[at]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)W.__webglFramebuffer[at]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(xt)for(let at=0,ft=nt.length;at<ft;at++){let kt=i.get(nt[at]);kt.__webglTexture===void 0&&(kt.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Ct(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let at=0;at<nt.length;at++){let ft=nt[at];W.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[at]);let kt=r.convert(ft.format,ft.colorSpace),rt=r.convert(ft.type),vt=y(ft.internalFormat,kt,rt,ft.colorSpace,I.isXRRenderTarget===!0),Ft=Xt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,vt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,W.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),et(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),ht(n.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)st(W.__webglFramebuffer[at][ft],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ft);else st(W.__webglFramebuffer[at],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(T)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let at=0,ft=nt.length;at<ft;at++){let kt=nt[at],rt=i.get(kt);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture),ht(n.TEXTURE_2D,kt),st(W.__webglFramebuffer,I,kt,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,0),g(kt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(at=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,j.__webglTexture),ht(at,T),T.mipmaps&&T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)st(W.__webglFramebuffer[ft],I,T,n.COLOR_ATTACHMENT0,at,ft);else st(W.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,at,0);g(T)&&p(at),e.unbindTexture()}I.depthBuffer&&wt(I)}function Bt(I){let T=I.textures;for(let W=0,j=T.length;W<j;W++){let nt=T[W];if(g(nt)){let $=S(I),xt=i.get(nt).__webglTexture;e.bindTexture($,xt),p($),e.unbindTexture()}}}let Nt=[],O=[];function Le(I){if(I.samples>0){if(Ct(I)===!1){let T=I.textures,W=I.width,j=I.height,nt=n.COLOR_BUFFER_BIT,$=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(I),at=T.length>1;if(at)for(let ft=0;ft<T.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ft=0;ft<T.length;ft++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let kt=i.get(T[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,kt,0)}n.blitFramebuffer(0,0,W,j,0,0,W,j,nt,n.NEAREST),l===!0&&(Nt.length=0,O.length=0,Nt.push(n.COLOR_ATTACHMENT0+ft),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Nt.push($),O.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let ft=0;ft<T.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let kt=i.get(T[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Xt(I){return Math.min(s.maxSamples,I.samples)}function Ct(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function mt(I){let T=a.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function Ot(I,T){let W=I.colorSpace,j=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==ss&&W!==Mi&&(ne.getTransfer(W)===ce?(j!==Ln||nt!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function pt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=N,this.setTexture2DArray=D,this.setTexture3D=z,this.setTextureCube=F,this.rebindTextures=ct,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Ct}function v4(n,t){function e(i,s=Mi){let r,a=ne.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===al)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$c)return n.BYTE;if(i===Kc)return n.SHORT;if(i===js)return n.UNSIGNED_SHORT;if(i===rl)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Qs)return n.HALF_FLOAT;if(i===Qc)return n.ALPHA;if(i===th)return n.RGB;if(i===Ln)return n.RGBA;if(i===eh)return n.LUMINANCE;if(i===nh)return n.LUMINANCE_ALPHA;if(i===es)return n.DEPTH_COMPONENT;if(i===is)return n.DEPTH_STENCIL;if(i===ll)return n.RED;if(i===cl)return n.RED_INTEGER;if(i===ih)return n.RG;if(i===hl)return n.RG_INTEGER;if(i===ul)return n.RGBA_INTEGER;if(i===oo||i===ao||i===lo||i===co)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fl||i===dl||i===pl||i===ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gl||i===xl||i===_l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gl||i===xl)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_l)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yl||i===vl||i===Ml||i===Sl||i===bl||i===Tl||i===wl||i===Al||i===El||i===Cl||i===Rl||i===Il||i===Pl||i===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ml)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Al)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===El)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Il)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ll)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ho||i===Dl||i===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ho)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===Nl||i===Fl||i===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ho)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function T4(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,ch(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&h(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,S,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===He&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===He&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),y=S.envMap,_=S.envMapRotation;y&&(g.envMap.value=y,xs.copy(_),xs.x*=-1,xs.y*=-1,xs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),g.envMapRotation.value.setFromMatrix4(b4.makeRotationFromEuler(xs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function w4(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let _=y.program;i.uniformBlockBinding(S,_)}function c(S,y){let _=s[S.id];_===void 0&&(m(S),_=u(S),s[S.id]=_,S.addEventListener("dispose",g));let R=y.program;i.updateUBOMapping(S,R);let A=t.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function u(S){let y=f();S.__bindingPointIndex=y;let _=n.createBuffer(),R=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let y=s[S.id],_=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,b=_.length;A<b;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,v=w.length;M<v;M++){let C=w[M];if(h(C,A,M,R)===!0){let L=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],P=0;for(let N=0;N<U.length;N++){let D=U[N],z=x(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,L+P,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,P),P+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,y,_,R){let A=S.value,b=y+"_"+_;if(R[b]===void 0)return typeof A=="number"||typeof A=="boolean"?R[b]=A:R[b]=A.clone(),!0;{let w=R[b];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return R[b]=A,!0}else if(w.equals(A)===!1)return w.copy(A),!0}return!1}function m(S){let y=S.uniforms,_=0,R=16;for(let b=0,w=y.length;b<w;b++){let M=Array.isArray(y[b])?y[b]:[y[b]];for(let v=0,C=M.length;v<C;v++){let L=M[v],U=Array.isArray(L.value)?L.value:[L.value];for(let P=0,N=U.length;P<N;P++){let D=U[P],z=x(D),F=_%R,Y=F%z.boundary,tt=F+Y;_+=Y,tt!==0&&R-tt<z.storage&&(_+=R-tt),L.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=z.storage}}}let A=_%R;return A>0&&(_+=R-A),S.__size=_,S.__cache={},this}function x(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function g(S){let y=S.target;y.removeEventListener("dispose",g);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Q0,tp,ep,np,ip,sp,rp,op,ap,lp,cp,hp,up,fp,dp,pp,mp,gp,xp,_p,yp,vp,Mp,Sp,bp,Tp,wp,Ap,Ep,Cp,Rp,Ip,Pp,Lp,Dp,Up,Np,Fp,Bp,Op,zp,kp,Vp,Gp,Hp,Wp,Xp,qp,Yp,Zp,Jp,$p,Kp,jp,Qp,t2,e2,n2,i2,s2,r2,o2,a2,l2,c2,h2,u2,f2,d2,p2,m2,g2,x2,_2,y2,v2,M2,S2,b2,T2,w2,A2,E2,C2,R2,I2,P2,L2,D2,U2,N2,F2,B2,O2,z2,k2,V2,G2,H2,W2,X2,q2,Y2,Z2,J2,$2,K2,j2,Q2,t3,e3,n3,i3,s3,r3,o3,a3,l3,c3,h3,u3,f3,d3,p3,m3,g3,x3,_3,y3,v3,M3,S3,b3,T3,w3,A3,E3,C3,R3,I3,P3,Zt,gt,ei,kl,gs,L3,er,Hf,ys,mh,Wf,gh,xh,_h,yh,_s,tr,Xf,z3,Hl,dd,Jf,pd,md,gd,$f,Kf,jf,Qf,td,Mh,Sh,bh,vh,nr,Fm,Bm,id,Gl,qm,Ym,Jm,i4,wh,Ah,h4,p4,m4,x4,M4,S4,Eh,Ch,xs,b4,Wl,We=Ee(()=>{ph();ph();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Tp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Xp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Kp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,t2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,l2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,m2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,x2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,S2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,C2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,N2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,F2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,B2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,O2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,k2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,G2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,q2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Y2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Z2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,J2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,K2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e3=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,r3=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,o3=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,a3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,l3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h3=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,u3=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,f3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,d3=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p3=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,x3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,y3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,v3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,b3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,E3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,I3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:Q0,alphahash_pars_fragment:tp,alphamap_fragment:ep,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:sp,aomap_fragment:rp,aomap_pars_fragment:op,batching_pars_vertex:ap,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:hp,bsdfs:up,iridescence_fragment:fp,bumpmap_pars_fragment:dp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:xp,color_fragment:_p,color_pars_fragment:yp,color_pars_vertex:vp,color_vertex:Mp,common:Sp,cube_uv_reflection_fragment:bp,defaultnormal_vertex:Tp,displacementmap_pars_vertex:wp,displacementmap_vertex:Ap,emissivemap_fragment:Ep,emissivemap_pars_fragment:Cp,colorspace_fragment:Rp,colorspace_pars_fragment:Ip,envmap_fragment:Pp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Dp,envmap_pars_vertex:Up,envmap_physical_pars_fragment:Xp,envmap_vertex:Np,fog_vertex:Fp,fog_pars_vertex:Bp,fog_fragment:Op,fog_pars_fragment:zp,gradientmap_pars_fragment:kp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Wp,lights_toon_fragment:qp,lights_toon_pars_fragment:Yp,lights_phong_fragment:Zp,lights_phong_pars_fragment:Jp,lights_physical_fragment:$p,lights_physical_pars_fragment:Kp,lights_fragment_begin:jp,lights_fragment_maps:Qp,lights_fragment_end:t2,logdepthbuf_fragment:e2,logdepthbuf_pars_fragment:n2,logdepthbuf_pars_vertex:i2,logdepthbuf_vertex:s2,map_fragment:r2,map_pars_fragment:o2,map_particle_fragment:a2,map_particle_pars_fragment:l2,metalnessmap_fragment:c2,metalnessmap_pars_fragment:h2,morphinstance_vertex:u2,morphcolor_vertex:f2,morphnormal_vertex:d2,morphtarget_pars_vertex:p2,morphtarget_vertex:m2,normal_fragment_begin:g2,normal_fragment_maps:x2,normal_pars_fragment:_2,normal_pars_vertex:y2,normal_vertex:v2,normalmap_pars_fragment:M2,clearcoat_normal_fragment_begin:S2,clearcoat_normal_fragment_maps:b2,clearcoat_pars_fragment:T2,iridescence_pars_fragment:w2,opaque_fragment:A2,packing:E2,premultiplied_alpha_fragment:C2,project_vertex:R2,dithering_fragment:I2,dithering_pars_fragment:P2,roughnessmap_fragment:L2,roughnessmap_pars_fragment:D2,shadowmap_pars_fragment:U2,shadowmap_pars_vertex:N2,shadowmap_vertex:F2,shadowmask_pars_fragment:B2,skinbase_vertex:O2,skinning_pars_vertex:z2,skinning_vertex:k2,skinnormal_vertex:V2,specularmap_fragment:G2,specularmap_pars_fragment:H2,tonemapping_fragment:W2,tonemapping_pars_fragment:X2,transmission_fragment:q2,transmission_pars_fragment:Y2,uv_pars_fragment:Z2,uv_pars_vertex:J2,uv_vertex:$2,worldpos_vertex:K2,background_vert:j2,background_frag:Q2,backgroundCube_vert:t3,backgroundCube_frag:e3,cube_vert:n3,cube_frag:i3,depth_vert:s3,depth_frag:r3,distanceRGBA_vert:o3,distanceRGBA_frag:a3,equirect_vert:l3,equirect_frag:c3,linedashed_vert:h3,linedashed_frag:u3,meshbasic_vert:f3,meshbasic_frag:d3,meshlambert_vert:p3,meshlambert_frag:m3,meshmatcap_vert:g3,meshmatcap_frag:x3,meshnormal_vert:_3,meshnormal_frag:y3,meshphong_vert:v3,meshphong_frag:M3,meshphysical_vert:S3,meshphysical_frag:b3,meshtoon_vert:T3,meshtoon_frag:w3,points_vert:A3,points_frag:E3,shadow_vert:C3,shadow_frag:R3,sprite_vert:I3,sprite_frag:P3},gt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},ei={basic:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:je([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:je([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:je([gt.points,gt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:je([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:je([gt.common,gt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:je([gt.sprite,gt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:je([gt.common,gt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:je([gt.lights,gt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};ei.physical={uniforms:je([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};kl={r:0,b:0,g:0},gs=new hn,L3=new he;er=4,Hf=[.125,.215,.35,.446,.526,.582],ys=20,mh=new Qr,Wf=new Rt,gh=null,xh=0,_h=0,yh=!1,_s=(1+Math.sqrt(5))/2,tr=1/_s,Xf=[new B(-_s,tr,0),new B(_s,tr,0),new B(-tr,0,_s),new B(tr,0,_s),new B(0,_s,-tr),new B(0,_s,tr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],z3=new B,Hl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=z3}=r;gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gh,xh,_h),this._renderer.xr.enabled=yh,t.scissorTest=!1,Vl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Qs,format:Ln,colorSpace:ss,depthBuffer:!1},s=qf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k3(r)),this._blurMaterial=V3(r,t,e)}return s}_compileMaterial(t){let e=new Wt(this._lodPlanes[0],t);this._renderer.compile(e,mh)}_sceneToCubeUV(t,e,i,s,r){let l=new Ze(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Wf),f.toneMapping=vi,f.autoClear=!1;let m=new ye({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),x=new Wt(new Ve,m),g=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Wf),g=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let _=this._cubeSize;Vl(s,y*_,S>2?_:0,_,_),f.setRenderTarget(s),g&&f.render(x,l),f.render(t,l)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=h,f.autoClear=d,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===fs||t.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Wt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Vl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,mh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Xf[(s-r-1)%Xf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Wt(this._lodPlanes[s],c),d=c.uniforms,h=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*ys-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):ys;g>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ys}`);let p=[],S=0;for(let b=0;b<ys;++b){let w=b/x,M=Math.exp(-w*w/2);p.push(M),b===0?S+=M:b<g&&(S+=2*M)}for(let b=0;b<p.length;b++)p[b]=p[b]/S;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-i;let _=this._sizeLods[s],R=3*_*(s>y-er?s-y+er:0),A=4*(this._cubeSize-_);Vl(e,R,A,3*_,2*_),l.setRenderTarget(e),l.render(f,mh)}};dd=new $e,Jf=new Wr(1,1),pd=new Nr,md=new ya,gd=new os,$f=[],Kf=[],jf=new Float32Array(16),Qf=new Float32Array(9),td=new Float32Array(4);Mh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=pm(e.type)}},Sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Um(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},vh=/(\w+)(\])?(\[|\.)?/g;nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Nm(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};Fm=37297,Bm=0;id=new Ht;Gl=new B;qm=/^[ \t]*#include +<([\w\d./]+)>/gm;Ym=new Map;Jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;i4=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ah(t),e.set(t,i)),i}},Ah=class{constructor(t){this.id=i4++,this.code=t,this.usedTimes=0}};h4=0;p4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;x4={[Za]:Ja,[$a]:Qa,[Ka]:tl,[ns]:ja,[Ja]:Za,[Qa]:$a,[tl]:Ka,[ja]:ns};M4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new $e,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new De({vertexShader:M4,fragmentShader:S4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends xi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,m=null,x=new Eh,g=e.getContextAttributes(),p=null,S=null,y=[],_=[],R=new St,A=null,b=new Ze;b.viewport=new Se;let w=new Ze;w.viewport=new Se;let M=[b,w],v=new Ya,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let q=y[X];return q===void 0&&(q=new Xs,y[X]=q),q.getTargetRaySpace()},this.getControllerGrip=function(X){let q=y[X];return q===void 0&&(q=new Xs,y[X]=q),q.getGripSpace()},this.getHand=function(X){let q=y[X];return q===void 0&&(q=new Xs,y[X]=q),q.getHandSpace()};function U(X){let q=_.indexOf(X.inputSource);if(q===-1)return;let st=y[q];st!==void 0&&(st.update(X.inputSource,X.frame,c||a),st.dispatchEvent({type:X.type,data:X.inputSource}))}function P(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",N);for(let X=0;X<y.length;X++){let q=_[X];q!==null&&(_[X]=null,y[X].disconnect(q))}C=null,L=null,x.reset(),t.setRenderTarget(p),h=null,d=null,f=null,s=null,S=null,ut.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",P),s.addEventListener("inputsourceschange",N),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,et=null,dt=null;g.depth&&(dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?is:es,et=g.stencil?ps:Vi);let wt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Kn(d.textureWidth,d.textureHeight,{format:Ln,type:ti,depthTexture:new Wr(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new Kn(h.framebufferWidth,h.framebufferHeight,{format:Ln,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ut.setContext(s),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function N(X){for(let q=0;q<X.removed.length;q++){let st=X.removed[q],et=_.indexOf(st);et>=0&&(_[et]=null,y[et].disconnect(st))}for(let q=0;q<X.added.length;q++){let st=X.added[q],et=_.indexOf(st);if(et===-1){for(let wt=0;wt<y.length;wt++)if(wt>=_.length){_.push(st),et=wt;break}else if(_[wt]===null){_[wt]=st,et=wt;break}if(et===-1)break}let dt=y[et];dt&&dt.connect(st)}}let D=new B,z=new B;function F(X,q,st){D.setFromMatrixPosition(q.matrixWorld),z.setFromMatrixPosition(st.matrixWorld);let et=D.distanceTo(z),dt=q.projectionMatrix.elements,wt=st.projectionMatrix.elements,ct=dt[14]/(dt[10]-1),Pt=dt[14]/(dt[10]+1),Bt=(dt[9]+1)/dt[5],Nt=(dt[9]-1)/dt[5],O=(dt[8]-1)/dt[0],Le=(wt[8]+1)/wt[0],Xt=ct*O,Ct=ct*Le,mt=et/(-O+Le),Ot=mt*-O;if(q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ot),X.translateZ(mt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),dt[10]===-1)X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let pt=ct+mt,I=Pt+mt,T=Xt-Ot,W=Ct+(et-Ot),j=Bt*Pt/I*pt,nt=Nt*Pt/I*pt;X.projectionMatrix.makePerspective(T,W,j,nt,pt,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Y(X,q){q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let q=X.near,st=X.far;x.texture!==null&&(x.depthNear>0&&(q=x.depthNear),x.depthFar>0&&(st=x.depthFar)),v.near=w.near=b.near=q,v.far=w.far=b.far=st,(C!==v.near||L!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,L=v.far),b.layers.mask=X.layers.mask|2,w.layers.mask=X.layers.mask|4,v.layers.mask=b.layers.mask|w.layers.mask;let et=X.parent,dt=v.cameras;Y(v,et);for(let wt=0;wt<dt.length;wt++)Y(dt[wt],et);dt.length===2?F(v,b,w):v.projectionMatrix.copy(b.projectionMatrix),tt(X,v,et)};function tt(X,q,st){st===null?X.matrix.copy(q.matrixWorld):(X.matrix.copy(st.matrixWorld),X.matrix.invert(),X.matrix.multiply(q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Hs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let ot=null;function ht(X,q){if(u=q.getViewerPose(c||a),m=q,u!==null){let st=u.views;h!==null&&(t.setRenderTargetFramebuffer(S,h.framebuffer),t.setRenderTarget(S));let et=!1;st.length!==v.cameras.length&&(v.cameras.length=0,et=!0);for(let ct=0;ct<st.length;ct++){let Pt=st[ct],Bt=null;if(h!==null)Bt=h.getViewport(Pt);else{let O=f.getViewSubImage(d,Pt);Bt=O.viewport,ct===0&&(t.setRenderTargetTextures(S,O.colorTexture,d.ignoreDepthValues?void 0:O.depthStencilTexture),t.setRenderTarget(S))}let Nt=M[ct];Nt===void 0&&(Nt=new Ze,Nt.layers.enable(ct),Nt.viewport=new Se,M[ct]=Nt),Nt.matrix.fromArray(Pt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Pt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),ct===0&&(v.matrix.copy(Nt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),et===!0&&v.cameras.push(Nt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let ct=f.getDepthInformation(st[0]);ct&&ct.isValid&&ct.texture&&x.init(t,ct,s.renderState)}}for(let st=0;st<y.length;st++){let et=_[st],dt=y[st];et!==null&&dt!==void 0&&dt.update(et,q,c||a)}ot&&ot(X,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),m=null}let ut=new fd;ut.setAnimationLoop(ht),this.setAnimationLoop=function(X){ot=X},this.dispose=function(){}}},xs=new hn,b4=new he;Wl=class{constructor(t={}){let{canvas:e=Lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=vi,this.toneMappingExposure=1;let _=this,R=!1,A=0,b=0,w=null,M=-1,v=null,C=new Se,L=new Se,U=null,P=new Rt(0),N=0,D=e.width,z=e.height,F=1,Y=null,tt=null,ot=new Se(0,0,D,z),ht=new Se(0,0,D,z),ut=!1,X=new Js,q=!1,st=!1;this.transmissionResolutionScale=1;let et=new he,dt=new he,wt=new B,ct=new Se,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Nt(){return w===null?F:1}let O=i;function Le(E,G){return e.getContext(E,G)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"174"}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),O===null){let G="webgl2";if(O=Le(G,E),O===null)throw Le(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Xt,Ct,mt,Ot,pt,I,T,W,j,nt,$,xt,at,ft,kt,rt,vt,Ft,It,At,te,Yt,fe,V;function _t(){Xt=new H3(O),Xt.init(),Yt=new v4(O,Xt),Ct=new F3(O,Xt,t,Yt),mt=new _4(O,Xt),Ct.reverseDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),Ot=new q3(O),pt=new r4,I=new y4(O,Xt,mt,pt,Ct,Yt,Ot),T=new O3(_),W=new G3(_),j=new j0(O),fe=new U3(O,j),nt=new W3(O,j,Ot,fe),$=new Z3(O,nt,j,Ot),It=new Y3(O,Ct,I),rt=new B3(pt),xt=new s4(_,T,W,Xt,Ct,fe,rt),at=new T4(_,pt),ft=new a4,kt=new d4(Xt),Ft=new D3(_,T,W,mt,$,h,l),vt=new g4(_,$,Ct),V=new w4(O,Ot,Ct,mt),At=new N3(O,Xt,Ot),te=new X3(O,Xt,Ot),Ot.programs=xt.programs,_.capabilities=Ct,_.extensions=Xt,_.properties=pt,_.renderLists=ft,_.shadowMap=vt,_.state=mt,_.info=Ot}_t();let K=new Ch(_,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Xt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Xt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(D,z,!1))},this.getSize=function(E){return E.set(D,z)},this.setSize=function(E,G,Z=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,z=G,e.width=Math.floor(E*F),e.height=Math.floor(G*F),Z===!0&&(e.style.width=E+"px",e.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(D*F,z*F).floor()},this.setDrawingBufferSize=function(E,G,Z){D=E,z=G,F=Z,e.width=Math.floor(E*Z),e.height=Math.floor(G*Z),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(ot)},this.setViewport=function(E,G,Z,J){E.isVector4?ot.set(E.x,E.y,E.z,E.w):ot.set(E,G,Z,J),mt.viewport(C.copy(ot).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(ht)},this.setScissor=function(E,G,Z,J){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,G,Z,J),mt.scissor(L.copy(ht).multiplyScalar(F).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(E){mt.setScissorTest(ut=E)},this.setOpaqueSort=function(E){Y=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,Z=!0){let J=0;if(E){let H=!1;if(w!==null){let lt=w.texture.format;H=lt===ul||lt===hl||lt===cl}if(H){let lt=w.texture.type,yt=lt===ti||lt===Vi||lt===js||lt===ps||lt===ol||lt===al,Tt=Ft.getClearColor(),Et=Ft.getClearAlpha(),zt=Tt.r,Vt=Tt.g,Dt=Tt.b;yt?(m[0]=zt,m[1]=Vt,m[2]=Dt,m[3]=Et,O.clearBufferuiv(O.COLOR,0,m)):(x[0]=zt,x[1]=Vt,x[2]=Dt,x[3]=Et,O.clearBufferiv(O.COLOR,0,x))}else J|=O.COLOR_BUFFER_BIT}G&&(J|=O.DEPTH_BUFFER_BIT),Z&&(J|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ft.dispose(),ft.dispose(),kt.dispose(),pt.dispose(),T.dispose(),W.dispose(),$.dispose(),fe.dispose(),V.dispose(),xt.dispose(),K.dispose(),K.removeEventListener("sessionstart",su),K.removeEventListener("sessionend",ru),Zi.stop()};function it(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=Ot.autoReset,G=vt.enabled,Z=vt.autoUpdate,J=vt.needsUpdate,H=vt.type;_t(),Ot.autoReset=E,vt.enabled=G,vt.autoUpdate=Z,vt.needsUpdate=J,vt.type=H}function Mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qt(E){let G=E.target;G.removeEventListener("dispose",qt),be(G)}function be(E){Xe(E),pt.remove(E)}function Xe(E){let G=pt.get(E).programs;G!==void 0&&(G.forEach(function(Z){xt.releaseProgram(Z)}),E.isShaderMaterial&&xt.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,Z,J,H,lt){G===null&&(G=Pt);let yt=H.isMesh&&H.matrixWorld.determinant()<0,Tt=T1(E,G,Z,J,H);mt.setMaterial(J,yt);let Et=Z.index,zt=1;if(J.wireframe===!0){if(Et=nt.getWireframeAttribute(Z),Et===void 0)return;zt=2}let Vt=Z.drawRange,Dt=Z.attributes.position,ee=Vt.start*zt,se=(Vt.start+Vt.count)*zt;lt!==null&&(ee=Math.max(ee,lt.start*zt),se=Math.min(se,(lt.start+lt.count)*zt)),Et!==null?(ee=Math.max(ee,0),se=Math.min(se,Et.count)):Dt!=null&&(ee=Math.max(ee,0),se=Math.min(se,Dt.count));let Ae=se-ee;if(Ae<0||Ae===1/0)return;fe.setup(H,J,Tt,Z,Et);let Te,ie=At;if(Et!==null&&(Te=j.get(Et),ie=te,ie.setIndex(Te)),H.isMesh)J.wireframe===!0?(mt.setLineWidth(J.wireframeLinewidth*Nt()),ie.setMode(O.LINES)):ie.setMode(O.TRIANGLES);else if(H.isLine){let Ut=J.linewidth;Ut===void 0&&(Ut=1),mt.setLineWidth(Ut*Nt()),H.isLineSegments?ie.setMode(O.LINES):H.isLineLoop?ie.setMode(O.LINE_LOOP):ie.setMode(O.LINE_STRIP)}else H.isPoints?ie.setMode(O.POINTS):H.isSprite&&ie.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Gi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))ie.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ut=H._multiDrawStarts,ke=H._multiDrawCounts,re=H._multiDrawCount,zn=Et?j.get(Et).bytesPerElement:1,bs=pt.get(J).currentProgram.getUniforms();for(let gn=0;gn<re;gn++)bs.setValue(O,"_gl_DrawID",gn),ie.render(Ut[gn]/zn,ke[gn])}else if(H.isInstancedMesh)ie.renderInstances(ee,Ae,H.count);else if(Z.isInstancedBufferGeometry){let Ut=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ke=Math.min(Z.instanceCount,Ut);ie.renderInstances(ee,Ae,ke)}else ie.render(ee,Ae)};function ae(E,G,Z){E.transparent===!0&&E.side===Be&&E.forceSinglePass===!1?(E.side=He,E.needsUpdate=!0,No(E,G,Z),E.side=mi,E.needsUpdate=!0,No(E,G,Z),E.side=Be):No(E,G,Z)}this.compile=function(E,G,Z=null){Z===null&&(Z=E),p=kt.get(Z),p.init(G),y.push(p),Z.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==Z&&E.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let J=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let lt=H.material;if(lt)if(Array.isArray(lt))for(let yt=0;yt<lt.length;yt++){let Tt=lt[yt];ae(Tt,Z,H),J.add(Tt)}else ae(lt,Z,H),J.add(lt)}),p=y.pop(),J},this.compileAsync=function(E,G,Z=null){let J=this.compile(E,G,Z);return new Promise(H=>{function lt(){if(J.forEach(function(yt){pt.get(yt).currentProgram.isReady()&&J.delete(yt)}),J.size===0){H(E);return}setTimeout(lt,10)}Xt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let On=null;function oi(E){On&&On(E)}function su(){Zi.stop()}function ru(){Zi.start()}let Zi=new fd;Zi.setAnimationLoop(oi),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(E){On=E,K.setAnimationLoop(E),E===null?Zi.stop():Zi.start()},K.addEventListener("sessionstart",su),K.addEventListener("sessionend",ru),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(G),G=K.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,G,w),p=kt.get(E,y.length),p.init(G),y.push(p),dt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),X.setFromProjectionMatrix(dt),st=this.localClippingEnabled,q=rt.init(this.clippingPlanes,st),g=ft.get(E,S.length),g.init(),S.push(g),K.enabled===!0&&K.isPresenting===!0){let lt=_.xr.getDepthSensingMesh();lt!==null&&ac(lt,G,-1/0,_.sortObjects)}ac(E,G,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Y,tt),Bt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Bt&&Ft.addToRenderList(g,E),this.info.render.frame++,q===!0&&rt.beginShadows();let Z=p.state.shadowsArray;vt.render(Z,E,G),q===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,H=g.transmissive;if(p.setupLights(),G.isArrayCamera){let lt=G.cameras;if(H.length>0)for(let yt=0,Tt=lt.length;yt<Tt;yt++){let Et=lt[yt];au(J,H,E,Et)}Bt&&Ft.render(E);for(let yt=0,Tt=lt.length;yt<Tt;yt++){let Et=lt[yt];ou(g,E,Et,Et.viewport)}}else H.length>0&&au(J,H,E,G),Bt&&Ft.render(E),ou(g,E,G);w!==null&&b===0&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),E.isScene===!0&&E.onAfterRender(_,E,G),fe.resetDefaultState(),M=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],q===!0&&rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function ac(E,G,Z,J){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){J&&ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4(dt);let yt=$.update(E),Tt=E.material;Tt.visible&&g.push(E,yt,Tt,Z,ct.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){let yt=$.update(E),Tt=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ct.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),ct.copy(yt.boundingSphere.center)),ct.applyMatrix4(E.matrixWorld).applyMatrix4(dt)),Array.isArray(Tt)){let Et=yt.groups;for(let zt=0,Vt=Et.length;zt<Vt;zt++){let Dt=Et[zt],ee=Tt[Dt.materialIndex];ee&&ee.visible&&g.push(E,yt,ee,Z,ct.z,Dt)}}else Tt.visible&&g.push(E,yt,Tt,Z,ct.z,null)}}let lt=E.children;for(let yt=0,Tt=lt.length;yt<Tt;yt++)ac(lt[yt],G,Z,J)}function ou(E,G,Z,J){let H=E.opaque,lt=E.transmissive,yt=E.transparent;p.setupLightsView(Z),q===!0&&rt.setGlobalState(_.clippingPlanes,Z),J&&mt.viewport(C.copy(J)),H.length>0&&Uo(H,G,Z),lt.length>0&&Uo(lt,G,Z),yt.length>0&&Uo(yt,G,Z),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function au(E,G,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Kn(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?Qs:ti,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let lt=p.state.transmissionRenderTarget[J.id],yt=J.viewport||C;lt.setSize(yt.z*_.transmissionResolutionScale,yt.w*_.transmissionResolutionScale);let Tt=_.getRenderTarget();_.setRenderTarget(lt),_.getClearColor(P),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),Bt&&Ft.render(Z);let Et=_.toneMapping;_.toneMapping=vi;let zt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),q===!0&&rt.setGlobalState(_.clippingPlanes,J),Uo(E,Z,J),I.updateMultisampleRenderTarget(lt),I.updateRenderTargetMipmap(lt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Dt=0,ee=G.length;Dt<ee;Dt++){let se=G[Dt],Ae=se.object,Te=se.geometry,ie=se.material,Ut=se.group;if(ie.side===Be&&Ae.layers.test(J.layers)){let ke=ie.side;ie.side=He,ie.needsUpdate=!0,lu(Ae,Z,J,Te,ie,Ut),ie.side=ke,ie.needsUpdate=!0,Vt=!0}}Vt===!0&&(I.updateMultisampleRenderTarget(lt),I.updateRenderTargetMipmap(lt))}_.setRenderTarget(Tt),_.setClearColor(P,N),zt!==void 0&&(J.viewport=zt),_.toneMapping=Et}function Uo(E,G,Z){let J=G.isScene===!0?G.overrideMaterial:null;for(let H=0,lt=E.length;H<lt;H++){let yt=E[H],Tt=yt.object,Et=yt.geometry,zt=J===null?yt.material:J,Vt=yt.group;Tt.layers.test(Z.layers)&&lu(Tt,G,Z,Et,zt,Vt)}}function lu(E,G,Z,J,H,lt){E.onBeforeRender(_,G,Z,J,H,lt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(_,G,Z,J,E,lt),H.transparent===!0&&H.side===Be&&H.forceSinglePass===!1?(H.side=He,H.needsUpdate=!0,_.renderBufferDirect(Z,G,J,H,E,lt),H.side=mi,H.needsUpdate=!0,_.renderBufferDirect(Z,G,J,H,E,lt),H.side=Be):_.renderBufferDirect(Z,G,J,H,E,lt),E.onAfterRender(_,G,Z,J,H,lt)}function No(E,G,Z){G.isScene!==!0&&(G=Pt);let J=pt.get(E),H=p.state.lights,lt=p.state.shadowsArray,yt=H.state.version,Tt=xt.getParameters(E,H.state,lt,G,Z),Et=xt.getProgramCacheKey(Tt),zt=J.programs;J.environment=E.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(E.isMeshStandardMaterial?W:T).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",qt),zt=new Map,J.programs=zt);let Vt=zt.get(Et);if(Vt!==void 0){if(J.currentProgram===Vt&&J.lightsStateVersion===yt)return hu(E,Tt),Vt}else Tt.uniforms=xt.getUniforms(E),E.onBeforeCompile(Tt,_),Vt=xt.acquireProgram(Tt,Et),zt.set(Et,Vt),J.uniforms=Tt.uniforms;let Dt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=rt.uniform),hu(E,Tt),J.needsLights=A1(E),J.lightsStateVersion=yt,J.needsLights&&(Dt.ambientLightColor.value=H.state.ambient,Dt.lightProbe.value=H.state.probe,Dt.directionalLights.value=H.state.directional,Dt.directionalLightShadows.value=H.state.directionalShadow,Dt.spotLights.value=H.state.spot,Dt.spotLightShadows.value=H.state.spotShadow,Dt.rectAreaLights.value=H.state.rectArea,Dt.ltc_1.value=H.state.rectAreaLTC1,Dt.ltc_2.value=H.state.rectAreaLTC2,Dt.pointLights.value=H.state.point,Dt.pointLightShadows.value=H.state.pointShadow,Dt.hemisphereLights.value=H.state.hemi,Dt.directionalShadowMap.value=H.state.directionalShadowMap,Dt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Dt.spotShadowMap.value=H.state.spotShadowMap,Dt.spotLightMatrix.value=H.state.spotLightMatrix,Dt.spotLightMap.value=H.state.spotLightMap,Dt.pointShadowMap.value=H.state.pointShadowMap,Dt.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=Vt,J.uniformsList=null,Vt}function cu(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=nr.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function hu(E,G){let Z=pt.get(E);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function T1(E,G,Z,J,H){G.isScene!==!0&&(G=Pt),I.resetTextureUnits();let lt=G.fog,yt=J.isMeshStandardMaterial?G.environment:null,Tt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ss,Et=(J.isMeshStandardMaterial?W:T).get(J.envMap||yt),zt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Vt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Dt=!!Z.morphAttributes.position,ee=!!Z.morphAttributes.normal,se=!!Z.morphAttributes.color,Ae=vi;J.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ae=_.toneMapping);let Te=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ie=Te!==void 0?Te.length:0,Ut=pt.get(J),ke=p.state.lights;if(q===!0&&(st===!0||E!==v)){let tn=E===v&&J.id===M;rt.setState(J,E,tn)}let re=!1;J.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==ke.state.version||Ut.outputColorSpace!==Tt||H.isBatchedMesh&&Ut.batching===!1||!H.isBatchedMesh&&Ut.batching===!0||H.isBatchedMesh&&Ut.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ut.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ut.instancing===!1||!H.isInstancedMesh&&Ut.instancing===!0||H.isSkinnedMesh&&Ut.skinning===!1||!H.isSkinnedMesh&&Ut.skinning===!0||H.isInstancedMesh&&Ut.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ut.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ut.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ut.instancingMorph===!1&&H.morphTexture!==null||Ut.envMap!==Et||J.fog===!0&&Ut.fog!==lt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==rt.numPlanes||Ut.numIntersection!==rt.numIntersection)||Ut.vertexAlphas!==zt||Ut.vertexTangents!==Vt||Ut.morphTargets!==Dt||Ut.morphNormals!==ee||Ut.morphColors!==se||Ut.toneMapping!==Ae||Ut.morphTargetsCount!==ie)&&(re=!0):(re=!0,Ut.__version=J.version);let zn=Ut.currentProgram;re===!0&&(zn=No(J,G,H));let bs=!1,gn=!1,gr=!1,_e=zn.getUniforms(),bn=Ut.uniforms;if(mt.useProgram(zn.program)&&(bs=!0,gn=!0,gr=!0),J.id!==M&&(M=J.id,gn=!0),bs||v!==E){mt.buffers.depth.getReversed()?(et.copy(E.projectionMatrix),Uf(et),Nf(et),_e.setValue(O,"projectionMatrix",et)):_e.setValue(O,"projectionMatrix",E.projectionMatrix),_e.setValue(O,"viewMatrix",E.matrixWorldInverse);let ln=_e.map.cameraPosition;ln!==void 0&&ln.setValue(O,wt.setFromMatrixPosition(E.matrixWorld)),Ct.logarithmicDepthBuffer&&_e.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_e.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,gn=!0,gr=!0)}if(H.isSkinnedMesh){_e.setOptional(O,H,"bindMatrix"),_e.setOptional(O,H,"bindMatrixInverse");let tn=H.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),_e.setValue(O,"boneTexture",tn.boneTexture,I))}H.isBatchedMesh&&(_e.setOptional(O,H,"batchingTexture"),_e.setValue(O,"batchingTexture",H._matricesTexture,I),_e.setOptional(O,H,"batchingIdTexture"),_e.setValue(O,"batchingIdTexture",H._indirectTexture,I),_e.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&_e.setValue(O,"batchingColorTexture",H._colorsTexture,I));let Tn=Z.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&It.update(H,Z,zn),(gn||Ut.receiveShadow!==H.receiveShadow)&&(Ut.receiveShadow=H.receiveShadow,_e.setValue(O,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(bn.envMap.value=Et,bn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(bn.envMapIntensity.value=G.environmentIntensity),gn&&(_e.setValue(O,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&w1(bn,gr),lt&&J.fog===!0&&at.refreshFogUniforms(bn,lt),at.refreshMaterialUniforms(bn,J,F,z,p.state.transmissionRenderTarget[E.id]),nr.upload(O,cu(Ut),bn,I)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(nr.upload(O,cu(Ut),bn,I),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_e.setValue(O,"center",H.center),_e.setValue(O,"modelViewMatrix",H.modelViewMatrix),_e.setValue(O,"normalMatrix",H.normalMatrix),_e.setValue(O,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let tn=J.uniformsGroups;for(let ln=0,lc=tn.length;ln<lc;ln++){let Ji=tn[ln];V.update(Ji,zn),V.bind(Ji,zn)}}return zn}function w1(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function A1(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(E,G,Z){pt.get(E.texture).__webglTexture=G,pt.get(E.depthTexture).__webglTexture=Z;let J=pt.get(E);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Z===void 0,J.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,G){let Z=pt.get(E);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0};let E1=O.createFramebuffer();this.setRenderTarget=function(E,G=0,Z=0){w=E,A=G,b=Z;let J=!0,H=null,lt=!1,yt=!1;if(E){let Et=pt.get(E);if(Et.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(O.FRAMEBUFFER,null),J=!1;else if(Et.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(Et.__hasExternalTextures)I.rebindTextures(E,pt.get(E.texture).__webglTexture,pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Dt=E.depthTexture;if(Et.__boundDepthTexture!==Dt){if(Dt!==null&&pt.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(yt=!0);let Vt=pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Vt[G])?H=Vt[G][Z]:H=Vt[G],lt=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?H=pt.get(E).__webglMultisampledFramebuffer:Array.isArray(Vt)?H=Vt[Z]:H=Vt,C.copy(E.viewport),L.copy(E.scissor),U=E.scissorTest}else C.copy(ot).multiplyScalar(F).floor(),L.copy(ht).multiplyScalar(F).floor(),U=ut;if(Z!==0&&(H=E1),mt.bindFramebuffer(O.FRAMEBUFFER,H)&&J&&mt.drawBuffers(E,H),mt.viewport(C),mt.scissor(L),mt.setScissorTest(U),lt){let Et=pt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Et.__webglTexture,Z)}else if(yt){let Et=pt.get(E.texture),zt=G;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Et.__webglTexture,Z,zt)}else if(E!==null&&Z!==0){let Et=pt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Et.__webglTexture,Z)}M=-1},this.readRenderTargetPixels=function(E,G,Z,J,H,lt,yt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){mt.bindFramebuffer(O.FRAMEBUFFER,Tt);try{let Et=E.texture,zt=Et.format,Vt=Et.type;if(!Ct.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-J&&Z>=0&&Z<=E.height-H&&O.readPixels(G,Z,J,H,Yt.convert(zt),Yt.convert(Vt),lt)}finally{let Et=w!==null?pt.get(w).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(E,G,Z,J,H,lt,yt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){let Et=E.texture,zt=Et.format,Vt=Et.type;if(!Ct.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=E.width-J&&Z>=0&&Z<=E.height-H){mt.bindFramebuffer(O.FRAMEBUFFER,Tt);let Dt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Dt),O.bufferData(O.PIXEL_PACK_BUFFER,lt.byteLength,O.STREAM_READ),O.readPixels(G,Z,J,H,Yt.convert(zt),Yt.convert(Vt),0);let ee=w!==null?pt.get(w).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,ee);let se=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Df(O,se,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Dt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,lt),O.deleteBuffer(Dt),O.deleteSync(se),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,G=null,Z=0){E.isTexture!==!0&&(Gi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1]);let J=Math.pow(2,-Z),H=Math.floor(E.image.width*J),lt=Math.floor(E.image.height*J),yt=G!==null?G.x:0,Tt=G!==null?G.y:0;I.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,yt,Tt,H,lt),mt.unbindTexture()};let C1=O.createFramebuffer(),R1=O.createFramebuffer();this.copyTextureToTexture=function(E,G,Z=null,J=null,H=0,lt=null){E.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,E=arguments[1],G=arguments[2],lt=arguments[3]||0,Z=null),lt===null&&(H!==0?(Gi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=H,H=0):lt=0);let yt,Tt,Et,zt,Vt,Dt,ee,se,Ae,Te=E.isCompressedTexture?E.mipmaps[lt]:E.image;if(Z!==null)yt=Z.max.x-Z.min.x,Tt=Z.max.y-Z.min.y,Et=Z.isBox3?Z.max.z-Z.min.z:1,zt=Z.min.x,Vt=Z.min.y,Dt=Z.isBox3?Z.min.z:0;else{let Tn=Math.pow(2,-H);yt=Math.floor(Te.width*Tn),Tt=Math.floor(Te.height*Tn),E.isDataArrayTexture?Et=Te.depth:E.isData3DTexture?Et=Math.floor(Te.depth*Tn):Et=1,zt=0,Vt=0,Dt=0}J!==null?(ee=J.x,se=J.y,Ae=J.z):(ee=0,se=0,Ae=0);let ie=Yt.convert(G.format),Ut=Yt.convert(G.type),ke;G.isData3DTexture?(I.setTexture3D(G,0),ke=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),ke=O.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),ke=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let re=O.getParameter(O.UNPACK_ROW_LENGTH),zn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),bs=O.getParameter(O.UNPACK_SKIP_PIXELS),gn=O.getParameter(O.UNPACK_SKIP_ROWS),gr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Te.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,zt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Vt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Dt);let _e=E.isDataArrayTexture||E.isData3DTexture,bn=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let Tn=pt.get(E),tn=pt.get(G),ln=pt.get(Tn.__renderTarget),lc=pt.get(tn.__renderTarget);mt.bindFramebuffer(O.READ_FRAMEBUFFER,ln.__webglFramebuffer),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,lc.__webglFramebuffer);for(let Ji=0;Ji<Et;Ji++)_e&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pt.get(E).__webglTexture,H,Dt+Ji),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pt.get(G).__webglTexture,lt,Ae+Ji)),O.blitFramebuffer(zt,Vt,yt,Tt,ee,se,yt,Tt,O.DEPTH_BUFFER_BIT,O.NEAREST);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||pt.has(E)){let Tn=pt.get(E),tn=pt.get(G);mt.bindFramebuffer(O.READ_FRAMEBUFFER,C1),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,R1);for(let ln=0;ln<Et;ln++)_e?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Tn.__webglTexture,H,Dt+ln):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tn.__webglTexture,H),bn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,tn.__webglTexture,lt,Ae+ln):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,tn.__webglTexture,lt),H!==0?O.blitFramebuffer(zt,Vt,yt,Tt,ee,se,yt,Tt,O.COLOR_BUFFER_BIT,O.NEAREST):bn?O.copyTexSubImage3D(ke,lt,ee,se,Ae+ln,zt,Vt,yt,Tt):O.copyTexSubImage2D(ke,lt,ee,se,zt,Vt,yt,Tt);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else bn?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(ke,lt,ee,se,Ae,yt,Tt,Et,ie,Ut,Te.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(ke,lt,ee,se,Ae,yt,Tt,Et,ie,Te.data):O.texSubImage3D(ke,lt,ee,se,Ae,yt,Tt,Et,ie,Ut,Te):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,lt,ee,se,yt,Tt,ie,Ut,Te.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,lt,ee,se,Te.width,Te.height,ie,Te.data):O.texSubImage2D(O.TEXTURE_2D,lt,ee,se,yt,Tt,ie,Ut,Te);O.pixelStorei(O.UNPACK_ROW_LENGTH,re),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,zn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,bs),O.pixelStorei(O.UNPACK_SKIP_ROWS,gn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,gr),lt===0&&G.generateMipmaps&&O.generateMipmap(ke),mt.unbindTexture()},this.copyTextureToTexture3D=function(E,G,Z=null,J=null,H=0){return E.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,J=arguments[1]||null,E=arguments[2],G=arguments[3],H=arguments[4]||0),Gi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,G,Z,J,H)},this.initRenderTarget=function(E){pt.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),mt.unbindTexture()},this.resetState=function(){A=0,b=0,w=null,mt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}});function xd(n,t,e){let i=n-t;return i<=-e?t:i>=e?n:t+(i+e)**2/(4*e)}function yd(n,t,e,i,s){let r=Math.sin(n.yaw),a=Math.cos(n.yaw),o=t.position.copy(e),l=n.third?i-_d:i;t.rotation.set(l,n.yaw,0,"YXZ");let c=t.getWorldDirection(new B);if(n.third){let g=new B(r,0,a),p=new B(e.x,1,e.z),S=n.city.trace(p,g,34,!0,!0),y=Math.max(0,S.dist-1.2),_=n.clearance??y;n.clearance=Math.min(y,sn.lerp(_,y,1-Math.exp(-10*s)));let R=Math.cos(l),A=Math.sin(l),b=xd(31*R+5.6*A-8*sn.smoothstep(l,.36,.87),5,1),w=xd(5.6*R-31*A,2-e.y,2);o.addScaledVector(g,b),o.y+=w,b>n.clearance&&o.addScaledVector(c,(b-n.clearance)/R)}else n.clearance=void 0;if(!n.third)return{dir:c,hit:ql(n,e,c,po)};let u=e.clone().sub(o),f=o.clone().addScaledVector(c,Math.max(0,u.dot(c))),d=ql(n,f,c,po),h=d.point.clone().sub(e),m=h.length();if(m<.001)return{dir:c,hit:ql(n,e,c,po)};h.divideScalar(m);let x=ql(n,e,h,Math.min(po,m+.05));return!x.obj&&d.obj&&m<po&&x.dist>=m-.001?{dir:h,sight:d,hit:{obj:d.obj,dist:m,point:d.point}}:{dir:h,hit:x,sight:d}}var po,_d,Ih,ql,vd=Ee(()=>{We();po=490,_d=.08,Ih=n=>n?.8+_d:1.16;ql=(n,t,e,i)=>{let s=n.city.trace(t,e,i);return n.army?n.army.trace(t,e,s):s}});function Md(){let n=[],t=0,e=0,i,s,r=0,a=0,o=0,l=0,c={x:0,y:0,zoom:1,blur:0,dx:0,dy:0,kick:u,update:f};function u(d,h=0,m=1){if(m<=0||vs.value==="off")return;let[x,g,p,S,y]=C4[d],_=x*m,R=n.find(A=>A.kind===d&&A.age===0);R&&R.force>=_||(R&&n.splice(n.indexOf(R),1),n.length>=24&&n.shift(),n.push({kind:d,side:Dn(h),force:_,tau:g,freq:p,sign:S,age:0}),t=Math.max(t,y*m*(h>0?.22:1)),e=Math.max(e,y*m*(h<0?.22:1)))}function f(d,h,m,x,g,p,S,y){let _=vs.value==="full"?1:vs.value==="light"?.34:0;_||(n.length=0,t=e=r=a=0);let R=0,A=0,b=0,w=0,M=0,v=0;for(let ut=n.length-1;ut>=0;ut--){let X=n[ut],q=X.age,st=q*X.freq,et=Math.exp(-q/X.tau)*X.force;if(et<.006){n.splice(ut,1);continue}let dt=et*Math.cos(st);R+=X.sign*dt,A+=X.side*et*Math.cos(st*.79),b+=et*(X.side*Math.cos(st*.68)+.31*Math.sin(st*1.42)),w+=et*Math.cos(st*.61),v+=et*(.48*Math.cos(st*.68)+Math.sin(st*.76))*X.sign,M=Math.max(M,et),X.age+=m}let C=Dn(A)*_,L=Dn(R)*_,U=Dn(w)*_,P=1-Math.exp(-29*m),N=_*Dn(v);r+=(C-r)*P,a+=(N-a)*P;let D=1-Math.exp(-10*m);o+=(g-o)*D,l+=(p-l)*D;let z=x*Math.sin(d.phase),F=d.third?.75:1;h.rotateX(.024*L*F),h.rotateY(.017*C*F),h.rotateZ((Dn(b)*.019*_+z*.006)*F),h.translateZ(.24*U*F);let Y=Dn((d.yaw-(i??d.yaw))/Math.max(.01,m)*.22),tt=Dn((d.pitch-(s??d.pitch))/Math.max(.01,m)*.24);i=d.yaw,s=d.pitch;let ot=Math.min(1,Math.hypot(Y,tt));if(c.blur=_===1?Math.min(1,Math.max(M,ot*.74)):0,c.dx=Dn(C*.88+Y*.95),c.dy=Dn(L*.93+tt*.95),!d.third){c.zoom=1.016,c.x=.0054*Dn(.84*C+.45*r+_*(.34*S+.2*z)),c.y=.0065*Dn(-.92*L-.6*a+_*(x*.31*Math.cos(2*d.phase)+y*.3)),Ph.style.transform="translate3d("+c.x*100+"%,"+c.y*100+"%,0) scale("+c.zoom+")";let ut=x*1.28*Math.cos(d.phase*2)+.34*Math.sin(d.time*2),X=(q,st,et,dt,wt)=>{let ct=1+.32*st*r,Pt=Lh(et+4*r+st*a*3.5,-12,12),Bt=Lh(ut+dt+a*6*ct+U*1.5,-5,8);q.style.transform="translate3d("+(st*10+r*2)+"%,"+(16+Bt)+"%,0) rotate("+Pt+"deg)",q.style.setProperty("--flash",Math.min(1,wt).toFixed(2))};X(A4,-1,o*9+z,2.6*l,Math.max(t*_,d.missileFlash>0?.85:0)),X(E4,1,S*11+o*2,y*3,Math.max(e*_,d.gun>.035?.85:0)),Ph.style.setProperty("--left",Math.min(.78,t*_).toFixed(2)),Ph.style.setProperty("--right",Math.min(.78,e*_).toFixed(2))}let ht=Math.exp(-m*21);t*=ht,e*=ht}return c}function Sd(n){let t,e=new Ni,i=new rs,s={picture:{value:null},velocity:{value:new St},strength:{value:0},aspect:{value:1}},r=new De({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D picture;
  uniform vec2 velocity;
  uniform float aspect,strength;
  void main(){
   vec2 st=gl_FragCoord.xy/vec2(textureSize(picture,0));
   vec2 p=st-.5;
   float edge=smoothstep(.105,.58,length(p*vec2(min(aspect,1.),min(1./aspect,1.))));
   if(edge==0.){
    gl_FragColor=texelFetch(picture,ivec2(gl_FragCoord.xy),0);
    return;
   }
   vec2 travel=-(p*.045*strength+velocity*vec2(.014/aspect,.014))*edge;
   vec3 rgb=texture2D(picture,st).rgb*.34;
   rgb+=texture2D(picture,st+travel*.25).rgb*.25;
   rgb+=texture2D(picture,st+travel*.50).rgb*.19;
   rgb+=texture2D(picture,st+travel*.75).rgb*.14;
   rgb+=texture2D(picture,st+travel).rgb*.08;
   gl_FragColor=vec4(rgb,1.);
  }`}),a=new Wt(new un(2,2),r);return a.frustumCulled=!1,e.add(a),function(l,c){if(l.blur<(c?.42:.22))return!1;let{width:u,height:f}=n.domElement;return!u||!f?!1:((t?.image.width!==u||t.image.height!==f)&&(t?.dispose(),t=new Hr(u,f),t.magFilter=t.minFilter=yn,s.picture.value=t),n.copyFramebufferToTexture(t),s.velocity.value.set(l.dx,l.dy),s.strength.value=l.blur,s.aspect.value=u/f,n.render(e,i),!0)}}var Lh,Dn,Ph,A4,E4,vs,C4,bd=Ee(()=>{We();Lh=sn.clamp,Dn=n=>Lh(n,-1,1),Ph=document.getElementById("rim"),A4=document.getElementById("leftHand"),E4=document.getElementById("rightHand"),vs=document.getElementById("impact");matchMedia("(prefers-reduced-motion: reduce)").matches&&(vs.value="light");try{let n=localStorage.getItem("rexImpact");["full","light","off"].includes(n)&&(vs.value=n)}catch{}vs.onchange=()=>{try{localStorage.setItem("rexImpact",vs.value)}catch{}};C4={gun:[.245,.074,52,1,.64],launch:[.47,.109,32,1,.95],blast:[.85,.176,28,1,.54],hurt:[.96,.19,33,-1,0],stomp:[1.2,.225,25,-1,.84],step:[.22,.112,26,-1,0],collapse:[.76,.27,23,-1,.31],ram:[.49,.14,34,-1,.21]}});function sr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ue,c=0;for(let u=0;u<n.length;++u){let f=n[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(f.morphAttributes[h])}if(t){let h;if(e)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(e){let u=0,f=[];for(let d=0;d<n.length;++d){let h=n[d].index;for(let m=0;m<h.count;++m)f.push(h.getX(m)+u);u+=n[d].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Td(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let x=0;x<a[u].length;++x)h.push(a[u][x][d]);let m=Td(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function Td(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new we(a,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let d=0,h=u.count;d<h;d++)for(let m=0;m<e;m++){let x=u.getComponent(d,m);o.setComponent(d+f,m,x)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var Yl=Ee(()=>{We()});function mo(n,t,e,i=!1){let s=new un,r=new to;r.setIndex(s.index),r.setAttribute("position",s.attributes.position),r.setAttribute("uv",s.attributes.uv);let a=(x,g)=>{let p=new Fi(new Float32Array(e*g),g);return p.setUsage(uo),r.setAttribute(x,p),p},o=a("centerSize",4),l=a("tint",4),c=a("spin",1),u=new De({transparent:!0,depthWrite:!1,uniforms:{tex:{value:t}},blending:i?yi:gi,vertexShader:`
   attribute vec4 centerSize,tint;
   attribute float spin;
   varying vec2 st;
   varying vec4 color;
   void main(){
    st=uv;color=tint;
    vec4 eye=modelViewMatrix*vec4(centerSize.xyz,1.);
    float a=cos(spin),b=sin(spin);
    eye.xy+=mat2(a,b,-b,a)*position.xy*centerSize.w;
    gl_Position=projectionMatrix*eye;
   }`,fragmentShader:`
   uniform sampler2D tex;
   varying vec2 st;
   varying vec4 color;
   void main(){
    gl_FragColor=texture2D(tex,st)*color;
    #include <colorspace_fragment>
   }`}),f=new Wt(r,u);f.frustumCulled=!1,f.visible=!1,f.renderOrder=i?2:1,n.add(f);let d=0;function h(x,g,p,S,y=0){d>=e||(o.setXYZW(d,x.x,x.y,x.z,g),l.setXYZW(d,p.r,p.g,p.b,S),c.setX(d++,y))}function m(){if(f.visible=d>0,r.instanceCount=d,d)for(let x of[o,l,c])x.clearUpdateRanges(),x.addUpdateRange(0,d*x.itemSize),x.needsUpdate=!0;d=0}return{add:h,flush:m}}var Dh=Ee(()=>{We()});function R4(){let n=document.createElement("canvas");n.width=n.height=192;let t=n.getContext("2d");for(let i=0;i<145;i++){let s=Qt()*6.28,r=Qt()*59,a=96+r*Math.cos(s),o=96+r*Math.sin(s),l=12+Qt()*27,c=t.createRadialGradient(a,o-l*.23,1,a,o,l),u=150+Math.floor(Qt()*64);c.addColorStop(0,"rgba("+(u+20)+","+(u+12)+","+u+",.53)"),c.addColorStop(.64,"rgba("+u+","+(u-8)+","+(u-18)+",.24)"),c.addColorStop(1,"rgba(110,104,98,0)"),t.fillStyle=c,t.fillRect(a-l,o-l,l*2,l*2)}let e=new vn(n);return e.colorSpace=Re,e}function Ad(n,t){let e=[],i=[],s=R4(),r=new ge,a=mo(n,s,90),o=new Rt(16777215),l=new as(1),c=l.attributes.position;for(let A=0;A<c.count;A++){let b=c.getX(A),w=c.getY(A),M=c.getZ(A),v=.95+.24*Math.sin(57*b+33*w+18*M);c.setXYZ(A,b*v,w*v,M*v)}l.computeVertexNormals();let u=new Cn(l,new Ge,3600);u.count=0,u.frustumCulled=!1,u.receiveShadow=!0,u.castShadow=!0,u.name="concrete",n.add(u);let f=0;function d(A,b,w){let M=Qt()*.75+.45;r.position.set(A,.09+w*.18*M,b),r.scale.set(w*M,w*(.14+.31*Qt()),w*(.29+.47*Qt())),r.rotation.set(Qt()-.5,Qt()*6.28,Qt()-.5),r.updateMatrix(),u.setMatrixAt(f,r.matrix),u.setColorAt(f,Zl.setHex(wd[Math.floor(Qt()*wd.length)])),f=(f+1)%3600,u.count=Math.min(3600,u.count+1),u.instanceMatrix.needsUpdate=u.instanceColor.needsUpdate=!0}function h(A,b,w,M,v,C){let L=e.find(U=>!U.visible);if(!L){if(e.length>=90)return;L={position:new Uh,angle:0},e.push(L)}L.position.set(A,b,w),L.visible=!0,L.angle=(Qt()-.5)*1.4,Object.assign(L,{age:0,size:C,life:2.2+Qt()*2,dx:M,dz:v,lift:1.3+Qt()*2})}function m(A,b){let{h:w,p:M,x:v,z:C,radius:L}=A,[U,P]=A.spans[0],N=U.mesh,D=new Rt().fromBufferAttribute(N.geometry.attributes.color,P+2),z=go(Math.round(w/3.55),2,26),F=w/z,Y=[],tt=[],ot=[],ht=[],ut=[],X=cs.triangulateShape(M.map(Ct=>new St(...Ct)),[]),q=Math.atan2(b.z-C,b.x-v),st=Math.cos(q),et=Math.sin(q);function dt(Ct,mt,Ot,pt){for(let I of[Ct,mt,Ot])Y.push(I[0],I[1],I[2]),tt.push(I[3]||0,I[4]||0),ot.push(pt.r,pt.g,pt.b)}function wt(Ct,mt,Ot=!1){let pt=new Uh,I=Y.length-Ct;for(let ft=Ct;ft<Y.length;ft+=3)pt.x+=Y[ft],pt.y+=Y[ft+1],pt.z+=Y[ft+2];pt.multiplyScalar(3/I);let T=pt.x-v,W=pt.z-C,j=Math.hypot(T,W)||1,nt=go((T*st+W*et)/L,-1,1),$=pt.y/w,xt=.18*(1-nt)+$*.49+Qt()*(.02+.1*(1-$)),at=Ot?1+Qt()*4:mt?(Qt()-.31)*3:(Qt()-.5)*.95;ht.push({start:Ct,end:Y.length,center:pt,delay:xt,vx:T/j*at,vz:W/j*at,fall:10+Qt()*(.25+(1-$)*2.4),tilt:mt?(Qt()>.5?1:-1)*(1.24+Qt()*.59):.12+Qt()*.34,spin:(Qt()-.5)*(Ot?6:1),ax:W/j,az:-T/j,loose:Ot,panel:mt,rest:.21+$*Math.min(w*.031,2.2)+Qt()*.55,done:!1})}for(let Ct=0;Ct<M.length;Ct++){let $=function(at){let ft=[];for(let kt=0;kt<=2*W;kt++){let rt=(kt+(kt&&kt<2*W?(Qt()-.5)*.45:0))/(2*W),vt=(at+(at&&at<z?(Qt()-.5)*.27:0))/z;ft.push([mt+(pt-mt)*rt,w*vt,Ot+(I-Ot)*rt,j*rt,nt*vt])}return ft},[mt,Ot]=M[Ct],[pt,I]=M[(Ct+1)%M.length],T=Math.hypot(pt-mt,I-Ot);if(T<.05)continue;let W=go(Math.ceil(T/5.4),1,13),j=Math.round(T/1.8)/16,nt=Math.round(w/3.55)/8,xt=$(0);for(let at=0;at<z;at++){let ft=$(at+1),kt=D.clone().multiplyScalar(.37+.63*(at+.5)/z);for(let rt=0;rt<W*2;rt+=2){let vt=Qt()<.14,Ft=Y.length;for(let It=rt;It<rt+2;It++)dt(xt[It],xt[It+1],ft[It+1],kt),dt(ft[It+1],ft[It],xt[It],kt);wt(Ft,!0,vt),at===0&&ut.push(xt[rt+1])}xt=ft}}let ct=Y.length/3;for(let Ct=1;Ct<=z;Ct++){let mt=Ct*F,Ot=Zl.setHex(Ct===z?9868945:6315867);for(let pt of X){let I=Y.length,T=pt.map(j=>[M[j][0],mt,M[j][1]]);dt(...T,Ot);let W=Zl.clone().multiplyScalar(.82);for(let j=0;j<3;j++){let nt=T[j],$=T[(j+1)%3],xt=[$[0],mt-.42,$[2]],at=[nt[0],mt-.42,nt[2]];dt(nt,$,xt,W),dt(xt,at,nt,W)}wt(I,!1)}for(let[pt,I]of ut){let T=pt*.92+v*.08,W=I*.92+C*.08,j=Y.length,nt=Zl.setHex(4736839),$=(xt,at)=>{let ft=[T-xt,mt-F,W-at],kt=[T+xt,mt-F,W+at],rt=[T+xt,mt,W+at],vt=[T-xt,mt,W-at];dt(ft,kt,rt,nt),dt(rt,vt,ft,nt)};$(.27,0),$(0,.27),wt(j,!0)}}let Pt=new ue,Bt=new Gt(Y,3).setUsage(uo);Pt.setAttribute("position",Bt),Pt.setAttribute("uv",new Gt(tt,2)),Pt.setAttribute("color",new Gt(ot,3)),Pt.addGroup(0,ct,0),Pt.addGroup(ct,Bt.count-ct,1);let Nt=[N.material.clone(),new In({side:Be,vertexColors:!0,shininess:3})];Nt[0].flatShading=Nt[1].flatShading=!0;let O=new Wt(Pt,Nt);O.name="collapse",O.castShadow=!0,O.receiveShadow=!0,O.frustumCulled=!1,n.add(O);let Le=Math.sqrt(w/10)+1.25,Xt={mesh:O,mats:Nt,pos:Y,xyz:Bt,pieces:ht,bays:ut,x:v,z:C,h:w,radius:L,nx:st,nz:et,time:0,duration:Le,burst:0};i.push(Xt),i.length>8&&x(i.shift());for(let Ct=0;Ct<Math.min(8,ut.length);Ct++){let[mt,,Ot]=ut[Math.floor(Ct*ut.length/8)];h(mt,1,Ot,(mt-v)/L*6,(Ot-C)/L*6,9+Qt()*7)}}function x(A){n.remove(A.mesh),A.mesh.geometry.dispose(),A.mats.forEach(b=>b.dispose());for(let[b,,w]of A.bays)for(let M=0;M<8;M++){let v=.08+Qt()*1.03;d(A.x+(b-A.x)*v+Qt()*4-2,A.z+(w-A.z)*v+Qt()*4-2,1+Qt()*3.8)}}let g=new Uh,p=new Wn,S=new hn;function y(A){for(let b=i.length-1;b>=0;b--){let w=i[b];if(w.time+=A,w.time>w.duration){x(w),i.splice(b,1);continue}let{pieces:M,pos:v,xyz:C,bays:L,x:U,z:P,radius:N}=w;if(w.time>w.burst){w.burst||t(),w.burst+=.155;let D=w.time/w.duration,z=w.h*.36*Math.sin(Math.PI*D);for(let F=0;F<5;F++){let[Y,,tt]=L[Math.floor(Qt()*L.length)],ot=F<2?1:Math.max(1,z*(.47+.65*Qt())),ht=(Y-U)/N,ut=(tt-P)/N;h(Y+ht*3,ot,tt+ut*3,ht*13,ut*13,Math.min(30,N*.53+9+Qt()*12))}}for(let D of M){let z=w.time-D.delay;if(z<=0||D.done)continue;let{center:F,rest:Y}=D,tt=D.fall*z*z,ot=Math.max(Y,F.y-tt),ht=go(tt/Math.max(.1,F.y-Y),0,1),ut=D.loose?1:go(ht*2.3-.35,0,1),X=D.tilt*(D.loose?Math.sqrt(ht):ht*ht);p.setFromEuler(S.set(D.ax*X,D.spin*ht*ut,D.az*X));let q=tt*.048,st=F.x+D.vx*z*ut+w.nx*q,et=F.z+D.vz*z*ut+w.nz*q;for(let dt=D.start;dt<D.end;dt+=3)g.fromArray(v,dt).sub(F).applyQuaternion(p),C.array[dt]=st+g.x,C.array[dt+1]=Math.max(.06,ot+g.y),C.array[dt+2]=et+g.z;ot<=Y&&(D.done=!0,D.panel&&Qt()<.13&&d(st,et,1+Qt()*2))}C.needsUpdate=!0}for(let b of e)if(b.visible){if(b.age+=A/b.life,b.age>=1){b.visible=!1;continue}let w=Math.exp(-b.age*5)*A;b.position.x+=b.dx*w,b.position.z+=b.dz*w,b.position.y+=A*b.lift,b.angle+=.09*A,a.add(b.position,b.size*(.33+Math.sqrt(b.age)*1.22),o,.8*(1-b.age),b.angle)}a.flush()}function _(){for(let A of i)n.remove(A.mesh),A.mesh.geometry.dispose(),A.mats.forEach(b=>b.dispose());s.dispose(),u.dispose()}function R(A,b){let w=b.x-A.x,M=b.z-A.z;return i.some(v=>{let C=((v.x-A.x)*w+(v.z-A.z)*M)/(w*w+M*M||1);return C<=0||C>=1||Math.hypot(A.x+C*w-v.x,A.z+C*M-v.z)>v.radius?!1:A.y+C*(b.y-A.y)<v.h-10*Math.max(0,v.time-.72)**2})}return{collapse:m,obscures:R,tick:y,dispose:_}}var Uh,Qt,go,Zl,wd,Ed=Ee(()=>{Dh();We();Uh=B,Qt=Math.random,go=sn.clamp,Zl=new Rt,wd=[6711655,9012606,4737873,11314587,3618872]});function Cd(n){let t=Ad(n,()=>ve("rumble")),e=[],i=[],s=[],r=[],a=new Ve,o=new Cn(a,new Ge,1100);o.frustumCulled=!1,n.add(o);let l=new ge,c=new Rt,u=new Ke(1,1,.025,16),f=new ye({color:2433830}),d=new Cn(u,f,110);d.frustumCulled=!1,d.count=0,n.add(d);let h=0,m=document.createElement("canvas");m.width=m.height=128;let x=m.getContext("2d"),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"white"),g.addColorStop(.42,"#ffffffaa"),g.addColorStop(1,"#ffffff00"),x.fillStyle=g,x.fillRect(0,0,128,128);let p=new vn(m),S=mo(n,p,175),y=mo(n,p,175,!0);function _(U,P,N,D){let z=s.find(F=>!F.visible);!z&&s.length<175&&(z={position:new xo,vel:new xo,color:new Rt},s.push(z)),z&&(z.visible=!0,z.position.copy(U),z.size=P,z.life=N,z.fire=D,z.age=0,z.color.setHex(D?16747286:Oe()>.6?5327945:8683125),z.vel.set(Oe()-.5,1+Oe()*3,Oe()-.5))}function R(){for(let U of s)U.visible&&(U.fire?y:S).add(U.position,U.size*(.45+U.age),U.color,(1-U.age)*(U.fire?1:.62));S.flush(),y.flush()}function A(U,P=1,N=!1){U.y<4&&!N&&(l.position.set(U.x,U.y<.5?U.y-.02:.035,U.z),l.rotation.set(0,0,0),l.scale.set(P*1.2,1,P),l.updateMatrix(),d.setMatrixAt(h,l.matrix),d.instanceMatrix.needsUpdate=!0,d.count=Math.min(110,d.count+1),h=(h+1)%110),_(U,P*5,.3,!0);for(let D=0;D<(N?13:3);D++){let z=U.clone().add(new xo((Oe()-.5)*P*2,Oe()*P,(Oe()-.5)*P*2));_(z,P*(2+Oe()*2),N?2+Oe()*2:.85,!1),_(z,P*2.6,.2+Oe()*.45,!0)}for(let D=0;D<(N?72:10);D++){let z=Oe()<.36;e.push({p:U.clone().add(new xo(0,N?Oe()*P*3:0,0)),v:new xo(Oe()-.5,Oe()*.85,Oe()-.5).multiplyScalar(Math.min(45,11+P*4)),s:P*(z?.038:.06+Oe()*.31),spark:z,col:z?16749843:Oe()>.6?10396069:4276548,life:z?.65:2+Oe()*2})}e.length>1050&&e.splice(0,e.length-1050),N&&b(U,P*3)}function b(U,P,N=16759915){let D=new Wt(new hs(.95,1,60),new ye({color:N,transparent:!0,side:Be,depthWrite:!1}));D.rotation.x=-Math.PI/2,D.position.set(U.x,.25,U.z),n.add(D),i.push({m:D,r:P,t:0})}let w=new ye({color:16768889}),M=new Map([[16768889,w]]);function v(U,P,N=.09,D=16768889,z=.068){M.has(D)||M.set(D,new ye({color:D}));let F=new Wt(a,M.get(D));F.position.copy(U).lerp(P,.5),F.scale.set(N,N,U.distanceTo(P)),F.lookAt(P),n.add(F),r.push({o:F,life:z})}function C(U){t.tick(U);for(let N of[...r])(N.life-=U)<=0&&(n.remove(N.o),r.splice(r.indexOf(N),1));for(let N of[...i])N.t+=U*1.9,N.m.scale.setScalar(N.r*Math.sqrt(N.t)),N.m.material.opacity=Math.max(0,1-N.t),N.t>=1&&(n.remove(N.m),N.m.material.dispose(),N.m.geometry.dispose(),i.splice(i.indexOf(N),1));for(let N of s)N.visible&&(N.age+=U/N.life,N.position.addScaledVector(N.vel,U),N.age>=1&&(N.visible=!1));let P=0;for(let N=e.length-1;N>=0;N--){let D=e[N];if(D.v.y-=32*U,D.p.addScaledVector(D.v,U),D.p.y<D.s*.45&&(D.p.y=D.s*.45,D.v.y*=-.22,D.v.x*=.6,D.v.z*=.6),(D.life-=U)<0){e.splice(N,1);continue}l.position.copy(D.p),l.rotation.set(D.life*4,N,D.life*2),l.scale.setScalar(Math.min(1,D.life*3)*D.s),D.spark&&(l.scale.y*=5),l.updateMatrix(),o.setMatrixAt(P,l.matrix),o.setColorAt(P++,c.setHex(D.col))}if(o.count=P,P)for(let N of[o.instanceMatrix,o.instanceColor])N.clearUpdateRanges(),N.addUpdateRange(0,P*N.itemSize),N.needsUpdate=!0}C(0);function L(){t.dispose();let U=new Set([a,u,f,p,d,...M.values(),o]);n.traverse(P=>{P.material&&U.add(P.material),P.geometry&&!P.isSprite&&U.add(P.geometry)}),n.clear();for(let P of U)P.dispose()}return{flush:R,collapse:t.collapse,obscures:t.obscures,tick:C,blast:A,beam:v,puff:_,ring:b,dispose:L}}function Bh(n){if(!fn&&window.AudioContext){fn=new AudioContext,_o=fn.createGain(),_o.connect(fn.destination),Nh=fn.createBuffer(1,fn.sampleRate*2,fn.sampleRate);let t=Nh.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}fn?.resume(),n!==void 0&&(Fh=!n),_o&&(_o.gain.value=Fh?0:.42)}function de(n,t,e,i,s){if(!fn||Fh)return;let r=fn.currentTime,a=fn.createGain(),o;if(s==="noise"){o=fn.createBufferSource(),o.buffer=Nh;let l=fn.createBiquadFilter();l.frequency.setValueAtTime(n,r),l.frequency.exponentialRampToValueAtTime(t,r+e),o.connect(l),l.connect(a)}else o=fn.createOscillator(),o.type=s,o.frequency.setValueAtTime(n,r),o.frequency.exponentialRampToValueAtTime(t,r+e),o.connect(a);a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(i,r+.012),a.gain.exponentialRampToValueAtTime(1e-4,r+e),a.connect(_o),o.start(),o.stop(r+e)}function ve(n){n==="rumble"&&(de(480,38,3.15,1.14,"noise"),de(84,25,2.75,.8,"triangle")),n==="steel"&&(de(1720,810,.102,.175,"sine"),de(3200,490,.085,.47,"noise")),n==="concrete"&&(de(1700,104,.115,.36,"noise"),de(162,42,.11,.19,"triangle")),n==="hurt"&&(de(190,36,.38,.65,"sawtooth"),de(1700,150,.41,.7,"noise")),n==="launch"&&(de(1850,260,.78,.74,"noise"),de(225,63,.49,.43,"triangle")),n==="incoming"&&de(250,70,.35,.28,"triangle"),n==="level"&&(de(523,1046,.5,.33,"sine"),de(784,1568,.66,.25,"sine")),n==="zap"&&de(950,155,.22,.17,"sawtooth"),n==="over"&&(de(330,55,1.1,.5,"triangle"),de(494,82,1.25,.26,"sine")),n==="click"&&de(660,1080,.12,.2,"sine"),n==="step"&&(de(96,24,.55,.76,"sine"),de(780,90,.5,.62,"noise")),n==="shot"&&(de(190,40,.25,.54,"triangle"),de(5800,260,.32,.69,"noise")),n==="major"&&(de(140,21,1.45,.94,"sine"),de(3400,70,1.95,1.54,"noise")),n==="roar"&&(de(100,26,1.75,.55,"sawtooth"),de(116,36,1.64,.29,"triangle"),de(950,100,1.82,.78,"noise"))}var xo,Oe,fn,_o,Nh,Fh,yo=Ee(()=>{Dh();Ed();We();xo=B,Oe=Math.random;Fh=!1});function Id(n,t){Object.assign(n,{combat:t,hp:100,maxHp:100,hurt:0,grace:0,hitFrom:0,wave:1,enemies:[],kills:0,level:1,xp:0,need:100,ranks:{barrels:0,salvo:0,echo:0,gun:1,missile:1,stomp:1,laser:0,arc:0,nova:0,armor:0,memory:0,power:0,boost:0,repair:0},auto:{laser:0,arc:0,nova:0},missileTime:2.5,stompTime:5})}function Pd(n,t){let e=t.enemy?t.air?45:40:t.p?36+Math.round((t.max-22)*.68):t.kind==="\uCC28\uB7C9"?10:t.human?2:4,i=Math.round(e*(1+.15*n.ranks.memory));return n.xp+=i,i}function Jl(n){return n[Math.floor(Math.random()*n.length)]}function Ld(n){let t=n.ranks,e=["gun","missile","stomp","laser","arc","nova"].filter(l=>t[l]>0&&t[l]<5),i=Rd.filter(l=>t[l]<3),s=["laser","arc","nova"].filter(l=>!t[l]),r=["power","memory"];(!n.combat||t.boost<4)&&r.push("boost"),n.combat&&(r.push("armor"),n.hp<n.maxHp&&r.push("repair"));let a=[];if(n.level===2&&i.includes("barrels")?a.push("barrels"):e.length&&a.push(Jl(e)),s.length&&a.push(Jl(s)),n.combat&&n.hp<=n.maxHp*.45&&a.push("repair"),a.length<3&&i.length&&(n.level<=2||n.level%2===0||!e.length)){let l=i.filter(c=>!a.includes(c));l.length&&a.push(n.level===2&&l.includes("salvo")?"salvo":Jl(l))}let o=[...e,...i,...r];for(;a.length<3;){let l=o.filter(c=>!a.includes(c));if(!l.length)break;a.push(Jl(l))}return a.map(l=>{let{icon:c,name:u,text:f}=zh[l],d=t[l]+1,h=s.includes(l)?"\uC790\uB3D9 \uBB34\uAE30 \uD574\uAE08":l==="repair"?"\uC989\uC2DC \uD68C\uBCF5":e.includes(l)||Rd.includes(l)?"\uBB34\uAE30 \uAC15\uD654":"\uAE30\uCCB4 \uAC15\uD654";return{key:l,name:u,icon:c,level:d,label:h,text:f(d)}})}function Dd(n,t){return n.ranks[t]++,t==="armor"&&(n.maxHp+=25),(t==="armor"||t==="repair")&&(n.hp=Math.min(n.maxHp,n.hp+(t==="armor"?35:60))),n.missileTime=2.5-.3*(n.ranks.missile-1),n.stompTime=5-.55*(n.ranks.stomp-1),n.stomp=Math.min(n.stomp,n.stompTime),n.missile=Math.min(n.missile,n.missileTime),n.grace=Math.max(n.grace,1.2),t==="barrels"?"\uAE30\uAD00\uD3EC \uB3D9\uC2DC \uBC1C\uC0AC  \xD7"+(1+n.ranks.barrels):t==="salvo"?"\uBBF8\uC0AC\uC77C  "+(2+2*n.ranks.salvo)+"\uC5F0\uBC1C":zh[t].name+(t==="repair"?" \uC644\uB8CC":" Lv."+n.ranks[t])}function Ud(n){return Object.keys(n.ranks).filter(t=>n.ranks[t]&&t!=="repair").map(t=>zh[t].name+" "+n.ranks[t]).join("  \xB7  ")}function rr(n,t,e){return[...n.enemies.filter(i=>!i.dead&&i.mesh.position.distanceTo(t)<=e+i.radius),...n.city.nearby(t.x,t.z,e).filter(i=>i.h+e>=t.y)]}function I4(n){return n.enemy?n.mesh.position.clone():new Oh(n.x,Math.min(11,n.h*.5)+(n.p?n.h*.13:0),n.z)}function Nd(n,t,e,i,s){for(let r of Object.keys(n.auto)){let a=n.ranks[r];if(!a||(n.auto[r]=Math.max(0,n.auto[r]-t),n.auto[r]>0))continue;let o=r==="nova"?23+a*5:r==="arc"?65:105,l=rr(n,s,o).filter(f=>!f.human),c=f=>Math.hypot(n.x-f.x,n.z-f.z);if(l.sort((f,d)=>+!!d.enemy-+!!f.enemy||c(f)-c(d)),!l.length){n.auto[r]=.25;continue}let u=s.clone().add(new Oh(-2*Math.cos(n.yaw),-1,2*Math.sin(n.yaw)));if(r==="nova"){e.ring(s,o,13463807);for(let f of l)i(f,r);n.auto[r]=6-.55*(a-1)}else{let f=0;for(let d of l.slice(0,22)){let h=I4(d),m=h.clone().sub(u),x=n.city.trace(u,m.clone().normalize(),m.length(),!0);if(!(x.obj&&x.obj!==d)){if(x.obj===d&&h.copy(x.point),r==="laser")e.beam(u,h,.27,2158335,.19),e.beam(u,h,.12,16777215,.22),i(d,r);else{let g=u;for(let p=1;p<=8;p++){let S=u.clone().lerp(h,p/8);p<8&&S.add(new Oh(Math.random()*3-1.5,Math.random()*4-2,Math.random()*3-1.5)),e.beam(g,S,.23,10857215,.22),g=S}i(d,r)}if(e.puff(h,4,.33,!0),u=h,f++,r==="laser"||f>=a+2)break}}if(!f){n.auto[r]=.35;continue}n.auto[r]=r==="laser"?1.5-.18*(a-1):3-.25*(a-1)}ve("zap")}}var Oh,Rd,zh,kh=Ee(()=>{We();yo();Oh=B,Rd=["barrels","salvo","echo"],zh={barrels:{name:"\uAE30\uAD00\uD3EC \uC99D\uC124",icon:"gun",text:n=>"\uB3D9\uC2DC \uBC1C\uC0AC "+n+" \u2192 "+(n+1)+"\uBC1C \xB7 \uC591\uCABD\uC5D0 \uBCF4\uC870 \uD3EC\uC2E0 \uC7A5\uCC29"},salvo:{name:"\uBBF8\uC0AC\uC77C \uC99D\uC124",icon:"rocket",text:n=>"\uD55C \uBC88\uC5D0 "+n*2+" \u2192 "+(2+n*2)+"\uBC1C \xB7 \uC88C\uC6B0 \uAD50\uB300\uB85C \uC21C\uCC28 \uBC1C\uC0AC"},echo:{name:"\uC5EC\uC9C4",icon:"pulse",text:n=>"\uC9C0\uC9C4\uD30C 0.7\uCD08 \uB4A4 \uAC19\uC740 \uC9C0\uC810\uC5D0 "+(30+n*10)+"% \uC704\uB825\uC758 \uC5EC\uC9C4 \uBC1C\uC0DD"},gun:{name:"\uC30D\uC5F4 \uAE30\uAD00\uD3EC",icon:"gun",text:()=>"\uD0C4\uD658 \uD53C\uD574\uC640 \uC5F0\uC0AC \uC18D\uB3C4 \uC99D\uAC00"},missile:{name:"\uB2E4\uC5F0\uC7A5 \uBBF8\uC0AC\uC77C",icon:"rocket",text:n=>"\uD3ED\uBC1C \uBC18\uACBD "+(17+4*(n-2))+" \u2192 "+(17+4*(n-1))+"m \xB7 \uC7AC\uC7A5\uC804 \uB2E8\uCD95"},stomp:{name:"\uC9C0\uC9C4\uD30C",icon:"pulse",text:n=>"\uCDA9\uACA9 \uBC18\uACBD "+(34+5*(n-2))+" \u2192 "+(34+5*(n-1))+"m \xB7 \uC7AC\uC0AC\uC6A9 \uC2DC\uAC04 \uB2E8\uCD95"},laser:{name:"\uCD94\uC801 \uB808\uC774\uC800",icon:"laser",text:n=>n===1?"1.5\uCD08\uB9C8\uB2E4 \uC801\uC744 \uC6B0\uC120 \uC870\uC900\uD574 \uB808\uC774\uC800 \uBC1C\uC0AC":"\uBE54 \uD53C\uD574 \uC99D\uAC00 \xB7 \uBC1C\uC0AC \uAC04\uACA9 \uB2E8\uCD95"},arc:{name:"\uC5F0\uC1C4 \uBC88\uAC1C",icon:"bolt",text:n=>n===1?"3\uCD08\uB9C8\uB2E4 \uC8FC\uBCC0 \uD45C\uC801 3\uAC1C\uC5D0 \uBC88\uAC1C\uAC00 \uC5F0\uC18D\uC73C\uB85C \uC801\uC911":"\uC5F0\uC1C4 \uD45C\uC801 "+(n+1)+" \u2192 "+(n+2)+"\uAC1C \xB7 \uD53C\uD574 \uC99D\uAC00"},nova:{name:"\uD50C\uB77C\uC2A4\uB9C8 \uD30C\uB3D9",icon:"nova",text:n=>n===1?"6\uCD08\uB9C8\uB2E4 \uBC18\uACBD 28m \uC548\uC758 \uBAA8\uB4E0 \uD45C\uC801\uC744 \uC790\uB3D9 \uACF5\uACA9":"\uD30C\uB3D9 \uBC18\uACBD "+(18+5*n)+" \u2192 "+(23+5*n)+"m \xB7 \uD53C\uD574 \uC99D\uAC00"},armor:{name:"\uC7A5\uAC11 \uC99D\uC124",icon:"shield",text:()=>"\uCD5C\uB300 HP +25 \xB7 \uD604\uC7AC HP 35 \uD68C\uBCF5"},repair:{name:"\uAE34\uAE09 \uC218\uB9AC",icon:"cross",text:()=>"\uAE30\uCCB4\uC758 HP\uB97C \uC989\uC2DC 60 \uD68C\uBCF5"},memory:{name:"\uC804\uD22C \uBD84\uC11D",icon:"pulse",text:()=>"\uD30C\uAD34 \uACBD\uD5D8\uCE58 \uD68D\uB4DD\uB7C9 +15%"},power:{name:"\uB3D9\uB825 \uC99D\uD3ED",icon:"bolt",text:()=>"\uBAA8\uB4E0 \uBB34\uAE30\uC758 \uAE30\uBCF8 \uD53C\uD574\uB7C9 +15%"},boost:{name:"\uCD94\uC9C4\uAE30",icon:"rocket",text:()=>"\uAE30\uBCF8 \uC774\uB3D9 \uC18D\uB3C4\uC640 \uAC00\uC18D \uC18D\uB3C4 +10%"}}});function D4(n){let e=new ue,i=new we(new Float32Array(1152*3),3),s=new we(new Float32Array(1152).fill(-10),1);e.setAttribute("position",i),e.setAttribute("birth",s);let r=new De({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},height:{value:1}},vertexShader:`
   attribute float birth;
   uniform float time,height;
   varying float age,seed;
   void main(){
    age=clamp((time-birth)/1.25,0.,1.);
    seed=fract(sin(birth*154.3)*1342.);
    vec3 p=position+vec3((seed-.5)*age,1.45*age*age,0.);
    vec4 eye=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp((1.65+age*(2.7+seed))*height*projectionMatrix[1][1]/max(1.,-2.*eye.z),1.,154.);
   }`,fragmentShader:`
   varying float age,seed;
   void main(){
    vec2 q=gl_PointCoord*2.-1.;
    float d=length(q)+.095*sin(q.x*6.+seed*17.)*sin(q.y*7.-age*3.);
    float opacity=(1.-smoothstep(.15,1.,d))*(1.-age)*.62;
    if(opacity<.01)discard;
    vec3 gray=mix(vec3(.13,.14,.16),vec3(.72,.75,.8),.55+.3*q.y+seed*.15);
    gl_FragColor=vec4(mix(vec3(1.,.45,.1),gray,smoothstep(0.,.09,age)),opacity);
    #include <colorspace_fragment>
   }`}),a=new Gr(e,r),o=new St;a.name="exhaust",a.frustumCulled=!1,a.onBeforeRender=c=>{r.uniforms.height.value=c.getDrawingBufferSize(o).y},n.add(a);let l=0;return{emit(c,u){i.setXYZ(l,c.x,c.y,c.z),s.setX(l,u),l=(l+1)%1152,i.needsUpdate=s.needsUpdate=!0},tick(c){r.uniforms.time.value=c}}}function U4(){let n=new nn,t=new In({color:5793395,shininess:65}),e=new In({color:16739613}),i=new ye({color:16772250});function s(l,c,u,f,d){let h=new Wt(new Ke(l,c,u,12).rotateX(Math.PI/2),d);return h.position.z=f,n.add(h),h}s(.29,.29,1.9,0,t),s(.02,.29,.71,1.3,e),s(.31,.31,.16,.59,e),s(.26,.35,.25,-1,t);for(let l=0;l<4;l++){let c=new Wt(new Ve(.26,.06,.64),t),u=l*Math.PI/2;c.position.set(Math.cos(u)*.38,Math.sin(u)*.38,-.66),c.rotation.z=u,n.add(c)}let r=n.children.map(l=>{l.updateMatrix();let c=l.geometry.applyMatrix4(l.matrix),u=new we(new Float32Array(c.attributes.position.count*3),3);for(let f=0;f<u.count;f++)l.material.color.toArray(u.array,f*3);return c.setAttribute("color",u),c});n.clear();let a=sr(r);for(let l of r)l.dispose();t.vertexColors=!0,t.color.setHex(16777215),e.dispose(),n.add(new Wt(a,t)),s(.28,.035,1.85,-2.02,i);let o=s(.44,.03,2.85,-2.49,new ye({color:16736264,transparent:!0,opacity:.74,blending:yi,depthWrite:!1}));return o.name="plume",n}function Fd(n,t,e){let i=D4(t.root),s=U4(),r=[],a=[],o=null;function l(h,m,x){let g=r.find(M=>!M.visible);g||(g=s.clone(),r.push(g),t.root.add(g));let p=Math.sin(n.yaw),S=Math.cos(n.yaw),y=x.clone().add(new Vh(S*m*2.55-p*3,-3.42,-p*m*2.55-S*3)),_=h.point.clone(),R=y.distanceTo(_),A=m*Math.min(8,R*.105)*(1+.18*Math.floor(h.index/2)),b=new Vh(S*A,Math.min(20,R*.18),-p*A),w=Math.max(.44,R/L4+.13);g.name="missile",g.visible=!0,g.position.copy(y),g.lookAt(_.clone().addScaledVector(b,4)),a.push({mesh:g,start:y,end:_,arc:b,elapsed:0,duration:w,volley:h,carry:0}),n.recoil=.03,n.impact.kick("launch",m),n.missileFlash=.16,t.puff(y,2.7,.19,!0),ve("launch")}function c(h,m){let x=h.obj?.enemy?h.obj:null,g=x?x.mesh.position.clone():h.point.clone(),p=n.ranks.salvo,S={point:g,enemy:x,rank:n.ranks.missile,launchedAt:n.time,hasAim:h.dist<490,count:2+2*p,index:0,gap:P4-.065*p};l(S,-1,m),o=S}function u(h,m,{rank:x,count:g}){t.blast(h,5.4,!0),ve("major"),h.y<9&&n.city.ground.crater(h.x,h.z,11);let p=17+4*(x-1),S=R=>R?.enemy?(1+.05*(g-2))/g:.5;e(m,"missile",S(m));for(let R of rr(n,h,p))R!==m&&e(R,"splash",S(R));let y=Math.hypot(h.x-n.x,h.z-n.z),_=((h.x-n.x)*Math.cos(n.yaw)-(h.z-n.z)*Math.sin(n.yaw))/(y||1);n.impact.kick("blast",_,Math.max(0,1-y/155))}function f(h,m){let{mesh:x,start:g,end:p,arc:S,volley:y}=h;h.elapsed+=m;let _=Math.min(1,h.elapsed/h.duration);y.enemy&&!y.enemy.dead&&n.enemies.includes(y.enemy)&&p.copy(y.enemy.mesh.position);let R=g.clone().lerp(p,_).addScaledVector(S,4*_*(1-_)),A=R.clone().sub(x.position),b=A.length();if(b<1e-6)return _===1;A.divideScalar(b);let w=_===1&&y.hasAim?b+.05:b,M=n.city.trace(x.position,A,w);n.army&&(M=n.army.trace(x.position,A,M));let v=new Vh;for(let C=Gh-h.carry;C<=Math.min(b,M.dist);C+=Gh)v.copy(x.position).addScaledVector(A,C-1.3),v.distanceToSquared(g)>1.8&&i.emit(v,n.time-(1-C/b)*m);return h.carry=(h.carry+M.dist)%Gh,x.lookAt(R),x.position.copy(M.point),x.getObjectByName("plume").scale.z=.88+Math.random()*.25,M.obj||M.dist<b||_===1?((M.obj||M.dist<b||y.hasAim)&&u(M.point,M.obj,y),!0):!1}function d(h,m){i.tick(n.time);for(let x=a.length-1;x>=0;x--){let g=a[x];f(g,h)&&(g.mesh.visible=!1,a.splice(x,1))}o&&n.time-o.launchedAt>=(o.index+1)*o.gap-1e-8&&(o.index++,l(o,o.index%2?1:-1,m),o.index===o.count-1&&(o=null))}return{fire:c,tick:d}}var Vh,P4,L4,Gh,Bd=Ee(()=>{Yl();We();yo();kh();Vh=B,P4=.35,L4=58,Gh=.68});function Od(n,t,e){let i=1+e.power*.15;if(typeof t=="number")return t*i;let s=N4[t],[r,a]=n.enemy?s.army:s.city,o=t==="ram"?1:e[t==="splash"?"missile":t],l=(r+a*(o-1))*i;return n.enemy?Math.min(l,n.max*s.cap):l}var N4,zd=Ee(()=>{N4={gun:{city:[1,1],army:[1,.65],cap:.34},missile:{city:[19,5],army:[5,1],cap:.65},splash:{city:[12,4],army:[3,.75],cap:.5},stomp:{city:[20,4],army:[4,1],cap:.6},laser:{city:[7,4],army:[2.5,.5],cap:.45},arc:{city:[6,2],army:[2,.5],cap:.45},nova:{city:[11,4],army:[3,.5],cap:.45},ram:{army:[4,0],cap:.5}}});function kd(n){let t=[];function o(f,d,h,m,x){f.translate(h,m,x);let g=new Rt(d),p=[];for(let S=0;S<f.attributes.position.count;S++)p.push(g.r,g.g,g.b);f.setAttribute("color",new Gt(p,3)),t.push(f)}let l=(f,d,h,m,x,g,p,S=0)=>o(new Ve(x,g,p).rotateX(S),f,d,h,m),c=(f,d,h,m,x,g,p=0,S=0)=>o(new Ke(x,x,g,10).rotateX(p).rotateZ(S),f,d,h,m);if(n){o(new Xn(1,14,10).scale(1.75,1.62,3.8),5924426,0,0,0),o(new Xn(1,14,10).scale(1.52,1.17,2.1),2378081,0,.24,-1.84),l(1909803,0,.48,-3.58,.16,1.86,.22,.58),l(3555382,0,1,1.2,2.55,1.16,3.75),c(1909803,0,1.93,0,.22,1.28),o(new Ke(.36,.95,7,8).rotateX(1.4),5924426,0,.7,5.2),l(3555382,0,1.94,8.4,.39,3.5,1.24,.3),l(16722197,0,3.6,8.91,.46,.25,1.32),l(5924426,0,1.26,6.94,4,.17,1),l(1909803,0,-1.06,-2.76,.9,.75,1.05),l(16722197,0,-1.15,-3.32,.6,.3,.1);for(let f of[-1,1]){l(3555382,f*2.75,0,.29,3.25,.28,1.85),c(1909803,f*3.54,-.48,.2,.58,2.66,Un/2);for(let d of[-1,1])c(16722197,f*3.54+d*.2,-.48,-1.17,.145,.1,Un/2);c(1909803,f*.97,1.14,2.1,.45,2.48,Un/2),l(1909803,f*1.26,-1.5,.43,.18,1.48,.21),c(1909803,f*1.26,-2.19,.44,.41,.36,0,Un/2)}}else{l(5924426,0,.05,0,4.96,1.63,7.6),l(5924426,0,.22,-3.65,4.94,1.34,1.72,-.5),c(3555382,0,1,0,1.99,.49),l(5924426,0,1.55,.22,3.8,1.2,3.95),l(3555382,0,1.7,-1.76,1.42,.93,.82),c(3555382,0,1.85,-4.31,.25,5.8,Un/2+.077),c(1909803,0,2.04,-6.94,.33,1.03,Un/2+.077),c(3555382,.76,2.22,.42,.69,.28),c(1909803,-1.36,3.18,1.31,.036,2.91),l(1909803,-.78,2.31,0,.94,.41,.66),l(16722197,-.78,2.3,-.35,.75,.2,.09);for(let f of[-1,1]){l(1909803,2.23*f,-.76,0,1.25,1.6,7.84),l(3555382,2.36*f,.22,0,1.29,.62,8.07);for(let d=-3;d<=3;d++)c(3555382,f*2.84,-.83,d*1.05,.52,.15,0,Un/2),l(5924426,f*2.9,.03,d*1.12,.34,.97,1.02);l(16722197,f*2.27,.33,-4.08,.8,.28,.14),l(1909803,f*1.89,1.68,0,.12,.38,3.24),l(16111248,f*1.88,.66,-4.27,.58,.26,.25)}}let u=sr(t);for(let f of t)f.dispose();return u}function Vd(n,t,e){let i=n.city,s=n.enemies,r=[],a=[kd(!1),kd(!0)],o=new Ge({vertexColors:!0}),l=new Ve(13,.085,.32),c=new Ge({color:2369585}),u=new Xn(.58,8,6),f=new ye({color:16729897}),d=new jn,h=new cn,m=new Hh,x=0,g=0,p=0;function S(){for(let w of[...a,o,l,c,u,f])w.dispose()}function y(w,M,v){let C=n.x-Math.sin(M)*v,L=n.z-Math.cos(M)*v;if(Math.abs(C)>540||Math.abs(L)>600)return!1;let U=w?19+Math.random()*3:i.ground.height(C,L)+1.55;if(i.blocked(C,L,w?5:3,U-1)||s.some(F=>Math.hypot(F.x-C,F.z-L)<12))return!1;let P=new Hh(n.x,i.ground.height(n.x,n.z)+8,n.z),N=new Hh(C,U,L).sub(P);if(i.trace(P,N.clone().normalize(),N.length(),!0).obj)return!1;let D=new Wt(a[+w],o);if(D.castShadow=!0,D.position.set(C,U,L),w){let F=new nn;F.position.y=2.56;for(let Y=0;Y<2;Y++){let tt=new Wt(l,c);tt.rotation.y=Y*Un/2,F.add(tt)}D.add(F)}let z=(w?9:12)+Math.floor((n.wave-1)*1.7);return s.push({enemy:!0,kind:w?"\uACF5\uACA9 \uD5EC\uAE30":"\uC804\uCC28",air:w,x:C,z:L,y:U,hp:z,max:z,mesh:D,radius:w?3.5:3.25,contact:0,reload:2.7+g%4*.87,blocked:0,phase:g++*2.3,visible:!0}),t.root.add(D),!0}function _(w=g%3===1||n.wave>2&&g%4===0,M){let v=s.filter(L=>!L.dead).map(L=>Math.atan2(n.x-L.x,n.z-L.z)),C=[];for(let L=0;L<12;L++){let U=n.yaw+L*Un/6,P=Math.min(Un,...v.map(D=>Math.acos(Math.cos(U-D)))),N=M==null?0:8*Math.cos(U-M);C.push({a:U,score:P+N+Math.random()*.36})}C.sort((L,U)=>U.score-L.score);for(let{a:L}of C)for(let U=0;U<3;U++){let P=L+(Math.random()-.5)*(U?.48:.14);if(y(w,P,U===2?36+Math.random()*13:52+Math.random()*38))return!0}return!1}function R(w,M,v){d.set(w,M);for(let C of s)C.dead||(h.center.copy(C.mesh.position),h.radius=C.radius,d.intersectSphere(h,m)&&w.distanceTo(m)<v.dist&&(v={obj:C,point:m.clone(),dist:w.distanceTo(m)}));return v}function A(w,M){let v=w.mesh.position.clone();v.y+=w.air?-1:1.78;let C=M.clone().sub(v),L=C.length();if(C.normalize(),i.trace(v,C,L,!0).obj)return;let U=new Wt(u,f);U.position.copy(v),t.root.add(U),r.push({obj:U,from:v,vel:C.multiplyScalar(w.air?69:57),left:L,damage:(w.air?7:11)+Math.floor(n.wave*.8)}),t.puff(v,4,.22,!0),ve("incoming")}function b(w,M){let v=1+Math.floor(n.time/30);if(v!==n.wave&&(n.wave=v,n.notice="\uC81C "+v+"\uD30C  \xB7  \uC99D\uC6D0 \uBD80\uB300 \uC811\uADFC",n.noticeT=2,x=0),!g){y(!1,n.yaw,72)||_(!1,n.yaw);let C=Math.random()<.5?1:-1;_(!0,n.yaw+C*Un/2),_(!1,n.yaw+Un),x=4}x-=w,x<=0&&s.length<Math.min(12,3+n.wave)&&(_(),x=Math.max(1.25,4.3-n.wave*.31)),p-=w;for(let C=s.length-1;C>=0;C--){let L=s[C],U=M.x-L.x,P=M.z-L.z,N=Math.hypot(U,P)||.001;if(L.dead||N>165||L.blocked>5){t.root.remove(L.mesh),s.splice(C,1);continue}if(L.contact=Math.max(0,L.contact-w),!L.air&&N<6.8&&!L.contact&&(e(L,"ram"),L.contact=.55,L.dead))continue;if(p<=0){let tt=M.clone().sub(L.mesh.position);L.visible=!i.trace(L.mesh.position,tt.clone().normalize(),tt.length(),!0).obj}L.blocked=L.visible?0:L.blocked+w;let D=(N>(L.air?64:24)?L.air?10:7:0)*w,z=L.air?Math.sin(n.time*.86+L.phase)*5*w:0,F=L.x+(U*D-P*z)/N,Y=L.z+(P*D+U*z)/N;!i.blocked(F,Y,L.air?4:3,L.y-1)&&!s.some(tt=>L!==tt&&L.air===tt.air&&Math.hypot(F-tt.x,Y-tt.z)<9)&&(L.x=F,L.z=Y),L.y=L.air?19+2*Math.sin(n.time+L.phase):i.ground.height(L.x,L.z)+1.55,L.mesh.position.set(L.x,L.y,L.z),L.mesh.rotation.y=Math.atan2(-U,-P),L.air&&(L.mesh.children[0].rotation.y+=w*22,L.mesh.rotation.x=-.12,L.mesh.rotation.z=-Math.sin(n.time*.86+L.phase)*.09),L.reload-=w,L.reload<=0&&L.visible&&N<132&&(A(L,M),L.reload=Math.max(1.65,(L.air?3.4:4.6)-n.wave*.13)+Math.random()*.65)}p<=0&&(p=.28);for(let C=r.length-1;C>=0;C--){let L=r[C],U=L.obj.position,P=U.clone(),N=L.vel.length(),D=Math.min(N*w,L.left),z=L.vel.clone().normalize(),F=i.trace(P,z,D,!0);U.addScaledVector(z,F.dist),L.left-=D,t.beam(P,U,.33,16729633,.12),!F.obj&&U.distanceTo(M)<5.6&&(n.grace||(n.hp=Math.max(0,n.hp-L.damage),n.hurt=.56,n.grace=.42,n.hitFrom=Math.atan2(L.from.x-n.x,n.z-L.from.z),n.impact.kick("hurt",Math.sin(n.hitFrom+n.yaw)),ve("hurt")),L.left=0),(L.left<=0||F.obj)&&(t.puff(U,5,.28,!0),t.root.remove(L.obj),r.splice(C,1))}}return{tick:b,trace:R,clean:S}}var Hh,Un,Gd=Ee(()=>{We();Yl();yo();Hh=B,Un=Math.PI});function Hd(n,t,e,i,s){let r=new Map,a=new B,o=a.clone(),l=a.clone(),c=a.clone(),u=new jn,f=new cn,d=0;function h(p,S,y,_,R,A){for(let b=ni(S);b<=ni(_);b++)for(let w=ni(y);w<=ni(R);w++){let M=Wh(b,w),v=r.get(M);v||(v={solid:[],dynamic:[]},r.set(M,v)),(A?v.dynamic:v.solid).push(p)}}for(let p of[...n,...t]){let S=p.bounds=new An;for(let[R,A,b]of p.spans){if(A===b)continue;let w=R.mesh.geometry.attributes.position;for(let M=A;M<b;M++)S.expandByPoint(a.fromBufferAttribute(w,M))}let{min:y,max:_}=S;h(p,y.x,y.z,_.x,_.z,!1)}function m(){for(let p of r.values())p.dynamic.length=0;for(let p of e)if(!p.dead){let S=p.human?1:2.2;h(p,p.x-S,p.z-S,p.x+S,p.z+S,!0)}}function x(p,S,y,_,R){let A=R?!1:[],b=++d;for(let w=ni(p-y);w<=ni(p+y);w++)for(let M=ni(S-y);M<=ni(S+y);M++){let v=r.get(Wh(w,M));if(v)for(let C=0;C<(R?1:2);C++){let L=C?v.dynamic:v.solid;for(let U of L){if(U.dead||U.visit===b||(U.visit=b,R&&(!U.p||U.h<=_)))continue;let P=p-U.x,N=S-U.z;if(!(P*P+N*N>=(U.radius+y)**2)&&!(U.p&&!s(U.p,p,S,y))){if(R)return!0;A.push(U)}}}}return A}function g(p,S,y=490,_=!1,R=!1){u.set(p,S);let A=++d,b=y,w,M=ni(p.x),v=ni(p.z),C=S.x<0?-1:1,L=S.z<0?-1:1,U=S.x?vo/Math.abs(S.x):1/0,P=S.z?vo/Math.abs(S.z):1/0,N=S.x?((M+(C>0?1:0))*vo-p.x)/S.x:1/0,D=S.z?((v+(L>0?1:0))*vo-p.z)/S.z:1/0;for(;;){let z=r.get(Wh(M,v));if(z){for(let F of z.solid){if(F.dead||F.visit===A||R&&!F.p)continue;F.visit=A;let Y=F.bounds;if(!(!Y.containsPoint(p)&&(!u.intersectBox(Y,c)||c.distanceToSquared(p)>b*b)))for(let[tt,ot,ht]of F.spans){if(ot===ht)continue;let ut=tt.mesh.geometry.attributes.position;for(let X=ot;X<ht;X+=3)if(a.fromBufferAttribute(ut,X),o.fromBufferAttribute(ut,X+1),l.fromBufferAttribute(ut,X+2),u.intersectTriangle(a,o,l,!1,c)){let q=c.distanceTo(p);q<=b&&(b=q,w=F)}}}if(!_)for(let F of z.dynamic)F.dead||F.visit===A||(F.visit=A,!(Math.min(p.y,p.y+S.y*b)>3.1)&&(f.center.set(F.x,F.h*.5+i.height(F.x,F.z),F.z),f.radius=F.human?1:2.2,u.intersectSphere(f,c)&&c.distanceToSquared(p)<b*b&&(b=c.distanceTo(p),w=F)))}if(Math.min(N,D)>b)break;N<D?(N+=U,M+=C):(D+=P,v+=L)}if(!_&&(p.y<=0||S.y<0&&-p.y/S.y<b)){for(let z=p.y<=0?0:-p.y/S.y;z<b;z+=.6)if(p.y+z*S.y<=i.height(p.x+z*S.x,p.z+z*S.z)+.001){b=z,w=null;break}}return{obj:w,dist:b,point:p.clone().addScaledVector(S,b)}}return{update:m,trace:g,nearby:(p,S,y)=>x(p,S,y,0,!1),blocked:(p,S,y,_)=>x(p,S,y,_,!0)}}var vo,ni,Wh,Wd=Ee(()=>{We();vo=32,ni=n=>Math.floor(n/vo),Wh=(n,t)=>n+t*1024});function Xd(n,t){let e=new Ge({map:t,vertexColors:!0}),i=[],s=80,r=640,a=48;function o(m,x,g){let p=new un(s,s,g,g);p.rotateX(-Math.PI/2);let S=p.attributes.position,y=p.attributes.uv;for(let _=0;_<S.count;_++)y.setXY(_,.5+(S.getX(_)+m)/1280,.5-(S.getZ(_)+x)/1280);return p.setAttribute("color",new Gt(new Float32Array(S.count*3).fill(1),3)),p}let l=new un(1280,1280,16,16).rotateX(-Math.PI/2),c=l.index.array.slice();l.setAttribute("color",new Gt(new Float32Array(l.attributes.position.count*3).fill(1),3));let u=new Wt(l,e);u.receiveShadow=!0,n.add(u);for(let m=-600;m<r;m+=s)for(let x=-600;x<r;x+=s)i.push({position:new B(x,0,m),offset:i.length*6,mesh:null});function f(m,x,g){for(let p of i){let S=m-p.position.x,y=x-p.position.z;if(Math.abs(S)>40+g||Math.abs(y)>40+g)continue;p.mesh||(l.index.array.fill(0,p.offset,p.offset+6),l.index.needsUpdate=!0,p.mesh=new Wt(o(p.position.x,p.position.z,a),e),p.mesh.receiveShadow=!0,p.mesh.position.copy(p.position),n.add(p.mesh));let{position:_,color:R}=p.mesh.geometry.attributes,A=C=>Math.max(0,Math.floor((C+40-g)*a/s)),b=C=>Math.min(a,Math.ceil((C+40+g)*a/s)),w=b(S),M=b(y),v=!1;for(let C=A(y);C<=M;C++)for(let L=A(S);L<=w;L++){let U=C*(a+1)+L,P=Math.hypot(_.getX(U)-S,_.getZ(U)-y)/g;if(P>=1)continue;let N=Math.min(1,(1-P)*2.9),D=-Math.min(2.9,g*.21)*(1-P*P)*N;if(_.getY(U)<=D)continue;v=!0,_.setY(U,D);let z=Math.min(R.getX(U),1-N*(.69+.18*Math.random()));R.setXYZ(U,z,z*.97,z*.93)}v&&(_.needsUpdate=R.needsUpdate=!0,p.mesh.geometry.computeVertexNormals())}}function d(m,x){let g=i[Math.floor((m+r)/s)+16*Math.floor((x+r)/s)];if(!g?.mesh)return 0;let p=((m-g.position.x)/s+.5)*a,S=((x-g.position.z)/s+.5)*a,y=Math.floor(p),_=Math.floor(S),R=g.mesh.geometry.attributes.position,A=b=>sn.lerp(R.getY(y+b*(a+1)),R.getY(y+1+b*(a+1)),p-y);return sn.lerp(A(_),A(_+1),S-_)}function h(){for(let m of i)m.mesh&&(n.remove(m.mesh),m.mesh.geometry.dispose(),m.mesh=null);l.index.array.set(c),l.index.needsUpdate=!0}return{crater:f,height:d,restore:h}}var qd=Ee(()=>{We()});var Zd,Yd=Ee(()=>{Zd=[[[[[242.1,-340.6],[253.1,-311.2],[258.4,-313.2],[261,-306.3],[250.4,-302.4],[253.2,-295],[258.5,-296.9],[261,-290.4],[266.8,-292.6],[267.8,-289.9],[272,-291.5],[275.2,-283],[273.6,-282.4],[277.7,-271.4],[317.1,-286],[311.4,-301.3],[305.4,-299.1],[301.5,-309.6],[302.7,-310.1],[295.6,-328.9],[290.7,-327.1],[280.4,-354.8]],57],[[[208.4,-472.5],[210.1,-468.9],[206,-467.5],[211.6,-458.9],[227,-427.2],[230.4,-417.5],[234.5,-419.9],[236.2,-416.5],[272.3,-434.3],[244.4,-490]],53.2],[[[342.1,-71.7],[394.8,-92.4],[386.4,-113.4],[333.8,-92.7]],79],[[[444.4,-32.2],[467.4,-41.2],[471.2,-31.7],[448.1,-22.8]],21.6],[[[180.4,609],[208.2,598.7],[216.2,620.2],[188.4,630.5]],86],[[[-37.2,69.8],[-26.3,65.8],[-3.3,75.8],[.2,84.3],[-22.5,93.7],[-29.6,90.4]],75],[[[96.5,-7.9],[88.5,-4.8],[83.7,5.5],[81.5,6.1],[72,27.6],[70.1,32.1],[70.6,35.1],[90,28.5],[101.8,2.6]],98],[[[-94,-30.3],[-83.5,-2.5],[-90.4,.3],[-89.4,2.9],[-90.4,3.3],[-89.4,5.6],[-88.5,5.3],[-87.9,6.7],[-107.5,14.6],[-120.5,-20.3]],67],[[[176.5,86.1],[206.5,74.9],[195.6,46.1],[165.7,57.3]],64],[[[-154.1,11.8],[-124.6,.9],[-138.7,-37],[-168.3,-26]],130],[[[-199.8,-611.3],[-181.8,-618.7],[-175.5,-603.6],[-193.5,-596.2]],18],[[[-527.7,-91.8],[-543.4,-130.5],[-519.2,-139.8],[-522.6,-148.9],[-489.4,-161.3],[-486,-152],[-481.2,-153.9],[-484.1,-161.7],[-478.3,-163.9],[-475.1,-156.2],[-431.6,-172.6],[-414.7,-133.3],[-429.9,-127.3],[-441.1,-154.1],[-522,-123.8],[-511.7,-98.5]],38],[[[-368.4,117.1],[-328.2,101.7],[-323.7,100],[-319.6,91],[-325.2,76.3],[-377.5,96.2]],12],[[[150,-339.2],[154.2,-328.3],[157.5,-329.3],[161.3,-315.2],[188.1,-302.1],[213,-311.9],[198.2,-357.3],[180.7,-351.5],[182.3,-347.1],[175.3,-344.4],[176.2,-342.3],[171.9,-340.7],[169.6,-346.1]],53.2],[[[-407.7,-221.9],[-392,-180.9],[-332.2,-202.3],[-352.6,-250.7],[-384.8,-238.7],[-382.3,-232.3]],64.6],[[[-379.7,-148.9],[-270.9,-187.9],[-266.8,-189.4],[-270.8,-200.4],[-285.4,-195.2],[-286.4,-198.2],[-293.9,-195.5],[-292.6,-192],[-305.3,-187.5],[-305.9,-189.3],[-309,-188.2],[-308.3,-186.2],[-328.6,-179],[-330.6,-184.6],[-344.5,-179.7],[-342.4,-173.9],[-383.4,-159.3]],16.2],[[[63.5,479.5],[86.3,471.4],[90.4,483.4],[68.1,491.7]],21.6],[[[-33.8,316.5],[-10.5,309],[6.1,352.9],[-16.8,361.5]],47],[[[-492.9,207.1],[-461.8,194],[-451.6,194.1],[-445.2,191.8],[-434.3,217.4],[-480.2,237.3]],60.8],[[[-529.1,-82.1],[-503.7,-92.9],[-489.2,-57.5],[-483.2,-60.3],[-478.2,-59.6],[-471.9,-56.6],[-467.4,-52.1],[-462.5,-40.8],[-504.5,-24.8]],45.6],[[[-639.1,-563.1],[-626.6,-527.4],[-569.5,-549.5],[-582.3,-586.2]],55],[[[-540.9,-415.3],[-518.2,-424.1],[-496.7,-368.1],[-517.8,-360.5]],53.2],[[[-499.5,-527],[-493.3,-507.5],[-469.3,-518.9],[-472.8,-527.9],[-462.4,-531.8],[-465.5,-540.3]],64.6],[[[128.6,13.3],[150.1,5.4],[142.6,-15],[121,-7.1]],36],[[[145.5,-22.5],[155.1,4.2],[171.6,-1.7],[165.5,-19],[162.9,-21.9],[159.1,-24.8],[155.9,-25],[151.9,-24.5]],84],[[[59,75.2],[56.6,67.9],[62.2,55.7],[64.3,52.9],[68.4,49.5],[72.9,46],[77.8,43.7],[83,42],[89.6,59.1],[78.5,63.4],[79.5,67.4]],82],[[[-240.8,124.3],[-221.7,172.9],[-199.7,164.9],[-217.9,116.2]],81],[[[-10.7,135.4],[.4,163.8],[21.7,155.6],[10.7,127.2]],84],[[[63.2,82.5],[100.6,66.4],[119.9,110.7],[82.5,126.8]],143],[[[-22.4,114.9],[-15.5,133],[14.9,121.4],[8,103.3]],7.2],[[[-26.3,100.2],[-22.5,110.2],[6.4,99.3],[2.6,89.3]],57.6],[[[-244.9,125.7],[-228.7,168.9],[-255.2,179.2],[-269.6,141.5],[-264.8,139.5],[-266.1,135.2]],83],[[[84.1,35.5],[87.2,44.3],[99.4,40],[100,41.8],[101.5,46.1],[109.3,43.4],[110.7,47.3],[114.5,45.9],[107.8,27.2]],14.4],[[[255.3,566.5],[271.4,609.9],[288.7,603.5],[272.6,560.2]],41.8],[[[279.2,610.4],[285.8,628.8],[322.8,615.7],[316.2,597.3]],68],[[[257.5,556.7],[270,552.5],[265.7,539.7],[257.1,542.6],[254.9,548.9]],36],[[[195.1,567.2],[206.5,596],[185.7,604.2],[174.2,575.5]],88],[[[-103.2,-440.7],[-94.1,-444.4],[-89.7,-433.4],[-98.9,-429.8]],7],[[[-46.5,287.4],[-36.7,314],[-16.4,306.6],[-26.2,279.9]],45],[[[-521.1,159],[-465.4,136.8],[-461.4,146.8],[-517.1,169]],44],[[[-448.2,132],[-444.5,141.3],[-385.3,118.9],[-389.4,109.3]],44],[[[-544.2,96.4],[-541.1,106.3],[-484.2,87.1],[-487.4,77.1]],44],[[[-478.7,72.9],[-474.4,83.8],[-422.6,62.6],[-426.4,51.9]],44],[[[-407.9,45.2],[-403,56.6],[-350.3,35.4],[-354.2,24.1]],54],[[[-530.4,22.3],[-527.1,32.6],[-450.8,2.5],[-454.5,-6.4]],54],[[[-445.8,-9.2],[-441.8,.3],[-365.8,-29],[-368.7,-37.6]],54],[[[-576.7,-165.5],[-568.1,-142.8],[-557,-147],[-565.7,-169.7]],65],[[[-561.9,-185.8],[-557.8,-174.9],[-501.1,-196],[-505.2,-206.9]],63],[[[-481.6,-217.9],[-477.2,-206.2],[-448.6,-216.8],[-453,-228.6]],60],[[[-594,-224.3],[-583.2,-195.2],[-571.5,-199.5],[-582.4,-228.6]],71],[[[-434.6,-346],[-423.7,-349.9],[-409.5,-310.7],[-420.5,-306.8]],73],[[[-598,347],[-604.7,326.6],[-580.1,319.9],[-574.3,340.3]],25],[[[-585.7,370.1],[-562.6,444.7],[-551.6,441.3],[-574.2,366.7]],38],[[[-562.6,462.2],[-559.2,472.4],[-536.8,465.3],[-540.1,455.3]],25.2],[[[-559.5,480.1],[-540.5,473.6],[-536.6,484.4],[-553.6,490.1],[-554.5,487.6],[-556.7,488.4]],18],[[[-202.5,-147.9],[-197,-132.4],[-174.9,-140.1],[-180.4,-155.7]],36],[[[-618.4,444.1],[-605.5,441.4],[-594.3,481.1],[-604.6,483.2],[-601.8,495],[-575.5,489.7],[-593.3,426],[-622.3,432.7]],39],[[[14.9,176.3],[12.5,177.3],[13.2,179.4],[11,180.1],[12.9,185],[17.6,183.2]],43.2],[[[-10.7,135.4],[-12.9,136.2],[-1.8,164.5],[.4,163.8]],18],[[[21.7,155.6],[23.3,155],[12.3,126.5],[10.7,127.2]],18],[[[-164.3,165.9],[-140.7,156.8],[-160.1,105.6],[-161.7,101.5],[-174.8,106.4],[-185.6,110.7],[-184.7,113.1],[-172.7,144.1]],150],[[[-151.8,102.5],[-154.5,95.1],[-176,103.1],[-174.8,106.4],[-161.7,101.5],[-160.1,105.6]],10.5],[[[35.9,230.3],[29.3,233],[20.5,210.7],[22.7,209.8],[24.7,214.8],[29,213.1],[31.5,219.4],[27,221.1],[28.6,225],[33,223.3]],10.8],[[[51.4,286.2],[48.7,287.2],[50.9,292.8],[52.3,292.2],[53.7,291.7]],111.6],[[[59.2,311.9],[81.5,302.9],[88.1,319.3],[65.9,328.3]],69],[[[88.8,323.9],[83.9,326],[85.2,329.3],[88,328.2],[99.3,356],[95.9,357.4],[96.8,359.7],[102.2,357.5]],93.6],[[[-57.9,-45.9],[-77.1,-38.6],[-69.5,-18.9],[-63,-21.4],[-62.2,-23.3],[-63.5,-23.8],[-61.8,-27.9],[-64.5,-29],[-61.8,-35.5],[-59,-34.3],[-57.2,-38.6],[-56,-38.2],[-55.3,-39.6]],35],[[[-64.5,-29],[-61.8,-27.9],[-63.5,-23.8],[-62.2,-23.3],[-56,-38.2],[-57.2,-38.6],[-59,-34.3],[-61.8,-35.5]],45],[[[-90.4,.3],[-89.4,2.9],[-90.4,3.3],[-89.4,5.6],[-88.5,5.3],[-87.9,6.7],[-87,6.4],[-86.7,4.7],[-84.7,5.3],[-82.2,1.2],[-83.5,-2.5]],68.4],[[[-54.9,-52.6],[-50.2,-54.5],[-51.6,-58.1],[-55.1,-56.7],[-54.5,-55.2],[-55.7,-54.7]],46.8],[[[-95.9,-95.4],[-86.6,-71.7],[-63.3,-80.8],[-72.6,-104.5]],54],[[[-105.2,-115.5],[-98.9,-99.4],[-73,-109.5],[-79.3,-125.6]],95],[[[-151.7,-112.1],[-155.6,-121.7],[-138.5,-128.4],[-133.4,-125.2],[-131.4,-120.1]],12.6],[[[-144.4,-110.4],[-140.5,-100.1],[-122.6,-106.8],[-126.5,-117.1]],25.2],[[[-139,-100],[-135.3,-90],[-115.9,-97.1],[-119.6,-107.1]],27],[[[-138.2,-86.6],[-134,-75.4],[-114.9,-82.6],[-119.2,-93.7]],23.4],[[[-138.7,-81.6],[-136,-74.7],[-134,-75.4],[-136.6,-82.4]],19.8],[[[-138.2,-86.6],[-140.9,-85.6],[-139.3,-81.4],[-138.7,-81.6],[-136.6,-82.4]],7.2],[[[-118,-80.1],[-114.8,-71.9],[-122.4,-69.1],[-121.4,-66.4],[-113.8,-69.2],[-111.3,-62.6],[-131.8,-54.8],[-134.4,-61.9],[-126.8,-64.8],[-127.8,-67.4],[-135.4,-64.6],[-138.5,-72.4]],42],[[[-134.4,-61.9],[-126.8,-64.8],[-127.8,-67.4],[-135.4,-64.6]],34.2],[[[-121.4,-66.4],[-113.8,-69.2],[-114.8,-71.9],[-122.4,-69.1]],34.2],[[[-121.7,-56.4],[-117.6,-45.4],[-101.7,-51.2],[-105.7,-62.2]],45],[[[-114.5,-44],[-111.2,-35],[-97.6,-40.1],[-101,-49.1]],18],[[[-126.8,-39.3],[-123.5,-30.6],[-113.3,-34.4],[-116.6,-43.1]],10.8],[[[-182,-72.1],[-179.5,-65.4],[-181.1,-64.8],[-175.1,-49.1],[-144.8,-60.1],[-153,-82.6],[-155.5,-81.7],[-156.2,-82.9],[-157.4,-83.3],[-158.3,-83.1],[-158.8,-82],[-158.8,-80.6]],35],[[[-164.4,-118.9],[-158.2,-102.1],[-197,-87.9],[-203.2,-104.7]],12.6],[[[-186.2,46.4],[-185,50],[-179.1,47.8],[-182.6,38.1],[-188.5,40.3]],14],[[[-190.8,41.1],[-199.2,18.3],[-190.8,15.3],[-182.6,38.1],[-188.5,40.3]],9],[[[-236.6,14.7],[-222.3,52.7],[-193.4,42.1],[-207.5,4]],5.4],[[[-291.1,49.4],[-297,51.6],[-300,43.5],[-296.1,42.1],[-294.3,47.2],[-292.2,46.4]],97.2],[[[-284.2,65.4],[-286.4,66.2],[-285.8,67.7],[-290.3,69.4],[-285.4,82.1],[-281.4,80.6],[-284.9,71.7],[-282.2,70.6]],82.8],[[[-265.3,74.2],[-258.2,71.5],[-259.9,66.9],[-267.1,69.6]],72],[[[-247.9,58],[-246.4,62],[-243.3,61],[-241.8,65.2],[-233.4,62],[-235.2,57.5],[-239.8,59.3],[-241.3,55.5]],97.2],[[[-247.7,44],[-245.3,43.2],[-246.1,41.1],[-241.9,39.6],[-246.4,27.4],[-250.8,29],[-247.6,37.6],[-249.7,38.4]],82.8],[[[-318.3,29.4],[-312.9,43],[-290.2,34.1],[-295.6,20.5]],36],[[[-329.7,-2.3],[-318.4,26.9],[-302.1,20.6],[-313.4,-8.6]],13],[[[-338.1,-23.6],[-332.9,-10.4],[-310.2,-19.4],[-315.5,-32.6]],13],[[[-326,-33.6],[-339,-28.5],[-345.5,-45.5],[-344.8,-47.6],[-337.8,-50.3],[-335,-43.1],[-330.6,-44.8]],17.3],[[[-337.8,-50.3],[-335,-43.1],[-330.6,-44.8],[-333.3,-52]],20.9],[[[-292.6,-33.4],[-290.7,-28.4],[-288.1,-21.9],[-286.2,-17],[-275.5,-21.2],[-281.9,-37.6]],102.6],[[[-281.9,-6.5],[-281.2,-5.1],[-279.5,-.8],[-278.8,.9],[-274.4,-.7],[-277.4,-8.3]],99],[[[-297.6,-43.4],[-293.4,-45],[-294.4,-47.5],[-296.3,-51.9],[-300.5,-50.3],[-299.9,-48.9],[-298.2,-44.3]],99],[[[-261,2.5],[-259.8,5.5],[-282.4,14.5],[-311.2,-57.5],[-286.2,-67],[-276.8,-43.4],[-279.4,-42.3],[-288.2,-63.7],[-304.6,-57.4],[-301.6,-49.8],[-300.5,-50.3],[-299.9,-48.9],[-300.6,-47.5],[-299.4,-44.5],[-298.2,-44.3],[-297.6,-43.4],[-298.5,-43],[-292.3,-27.8],[-290.7,-28.4],[-291.5,-26.2],[-290.2,-22.9],[-288.1,-21.9],[-289.4,-21.4],[-283.2,-6],[-281.9,-6.5],[-281.2,-5.1],[-281.8,-3.8],[-280.9,-1.4],[-279.5,-.8],[-278.8,.9],[-280.2,1.5],[-277.4,9]],23.4],[[[-225.3,-15.5],[-227.3,-20.7],[-230.5,-19.5],[-235.5,-32.6],[-240.4,-30.8],[-238.4,-25.4],[-242,-24],[-244,-29.4],[-246.5,-28.5],[-239.5,-10.3],[-238.8,-10.5],[-237.4,-6.6],[-241.8,-4.9],[-240.4,-1],[-224.9,-6.9],[-227.8,-14.5]],13.5],[[[-243.3,-8.7],[-241.8,-4.9],[-237.4,-6.6],[-238.8,-10.5],[-239.5,-10.3]],17.1],[[[-244,-29.4],[-242,-24],[-238.4,-25.4],[-240.4,-30.8]],17.1],[[[-225.3,-15.5],[-221.1,-17.1],[-228.1,-35.4],[-235.5,-32.6],[-230.5,-19.5],[-227.3,-20.7]],9],[[[-240.4,-1],[-243.6,.2],[-246.6,-7.4],[-243.3,-8.7]],9],[[[-243.6,.2],[-247.1,1.6],[-255.2,-19.5],[-252,-20.7],[-253.9,-25.8],[-246.5,-28.5],[-239.5,-10.3],[-243.3,-8.7],[-246.6,-7.4]],4.5],[[[-125.2,-160],[-124.5,-158.1],[-123.7,-157.3],[-122.6,-157.1],[-104.4,-163.8],[-103.3,-164.4],[-102.9,-165.3],[-102.9,-166.2],[-103.5,-167.9]],25.2],[[[-143.8,-208.5],[-135.3,-185.9],[-133,-185.5],[-113.3,-192.8],[-112.3,-194.4],[-120.8,-216.7],[-123.1,-217.8],[-142.7,-210.3]],80],[[[-183,-193.2],[-188.2,-191.4],[-184.7,-182.1],[-179.6,-184]],3.6],[[[-134.3,-222.3],[-133.4,-220.1],[-126.6,-222.8],[-127.5,-225]],34.2],[[[-165.5,-252.2],[-162.7,-245.3],[-156.5,-247.6],[-159.3,-254.7]],9],[[[-175.8,-281.2],[-174.2,-277.2],[-167.3,-279.9],[-165.9,-276.2],[-164.4,-276.8],[-167.3,-284.4]],9],[[[-210.5,-182],[-211.8,-183.1],[-213.4,-183.7],[-215,-183.8],[-216.7,-183.4],[-218.1,-182.5],[-219.2,-181.2],[-219.8,-179.6],[-219.9,-178],[-219.4,-176.2],[-218.4,-174.7],[-216.8,-173.6],[-215,-173.1],[-213.2,-173.3],[-211.5,-174.1],[-210.2,-175.4],[-209.4,-177.1],[-209.2,-178.9],[-209.6,-180.6]],12.6],[[[-202.8,-189],[-201,-189.4],[-199.3,-189.2],[-197.6,-188.3],[-196.1,-186.9],[-195.4,-185.2],[-195,-183.2],[-195,-182.2],[-195.1,-181.4],[-195.7,-180.2],[-196.2,-179.2],[-197.1,-178.1],[-195.4,-177.6],[-193.8,-176.9],[-192,-176.2],[-191.2,-175.1],[-190.4,-173.7],[-189.9,-172.6],[-189.7,-171.4],[-189.7,-169],[-190.4,-167.2],[-191.4,-165.8],[-192.9,-165],[-206.1,-160],[-208.2,-159.9],[-210.1,-160.2],[-212.1,-161.1],[-213.4,-162.8],[-214.4,-164.8],[-215.3,-167.1],[-212.2,-172.6],[-213.2,-173.3],[-211.5,-174.1],[-210.2,-175.4],[-209.4,-177.1],[-209.2,-178.9],[-209.6,-180.6],[-210.5,-182],[-211.8,-183.1],[-213.4,-183.7],[-215,-183.8],[-216.7,-183.4],[-204.7,-188.3]],9],[[[-266.8,-176.9],[-270.9,-187.9],[-266.8,-189.4],[-262.7,-178.4]],7.2],[[[-270.6,-169.5],[-253.9,-175.9],[-255.9,-181],[-262.7,-178.4],[-266.8,-176.9],[-266.3,-175.6],[-272.1,-173.4]],14.4],[[[-257.8,-132.8],[-256,-133.4],[-242.9,-138.3],[-239.9,-139.5],[-253.9,-175.9],[-270.6,-169.5],[-271.7,-169.1]],18],[[[-242.9,-138.3],[-256,-133.4],[-255.1,-131],[-242,-135.8]],14.4],[[[-248,-212.6],[-235.2,-179.2],[-210.6,-188.6],[-223.4,-221.9]],10.8],[[[-182.8,-207.5],[-188.8,-223.4],[-180.9,-226.4],[-175,-210.4]],32.4],[[[-212.5,-207.6],[-206.4,-190.8],[-194.9,-195],[-201.1,-211.8]],10.5],[[[-205.9,-210.9],[-215.6,-207.4],[-219.1,-216.7],[-211.4,-219.5],[-210.5,-217.2],[-208.5,-217.9]],14],[[[-223.4,-227.6],[-219.8,-218.4],[-214.8,-220.3],[-215.3,-221.7],[-210.5,-223.6],[-213.5,-231.4]],7],[[[-223.9,-228.8],[-214.3,-232.4],[-218.3,-243],[-227.9,-239.4]],7],[[[-218.5,-246.6],[-224.2,-261.3],[-234.8,-257.2],[-229.1,-242.6]],7],[[[-250.3,-219.9],[-228.3,-227.9],[-238.1,-254.6],[-260.1,-246.5]],19.8],[[[-198.6,-241.2],[-197.2,-237.7],[-197.8,-237.5],[-194.9,-230],[-178.6,-236.2],[-182.7,-247],[-185.6,-246],[-183.6,-240.7],[-193.6,-237],[-195.6,-242.3]],27],[[[-207.2,-241.8],[-190.6,-248],[-197.6,-266.5],[-214.2,-260.3]],23.4],[[[-190.2,-275.7],[-181.1,-251.6],[-189.5,-248.4],[-198.7,-272.5]],16.2],[[[-177.2,-325.3],[-165.6,-294.8],[-146.2,-302.1],[-157.9,-332.6]],34],[[[-178.5,-327.4],[-158.9,-334.9],[-165.1,-351.2],[-184.7,-343.7]],23.4],[[[-204.5,-302.4],[-201.9,-295.4],[-207.9,-293.2],[-204.6,-284.3],[-193.3,-288.5],[-190.9,-293.5],[-195.4,-305.7]],12.6],[[[-209.5,-281.6],[-217.6,-278.6],[-220.5,-279.2],[-226.2,-294.3],[-224.9,-296.8],[-216.3,-300]],19.8],[[[-269.8,-291],[-261,-266],[-243.8,-272],[-252.5,-297]],36],[[[-239.2,-267.2],[-228.9,-270.8],[-234.7,-287.2],[-240.7,-285.1],[-241.8,-288],[-246,-286.5]],30.6],[[[-246.3,-287.5],[-235.8,-291],[-237.9,-297],[-248.3,-293.5]],12.6],[[[-277.6,-293.3],[-281.5,-304.4],[-264.3,-310.4],[-260.4,-299.4]],12.6],[[[-227.6,-299.2],[-233.4,-314.6],[-223.2,-318.5],[-217.3,-303.1]],12.6],[[[-214.9,-325.5],[-207.5,-306.3],[-197.2,-310.2],[-204.5,-329.5]],25.2],[[[-196.3,-358.6],[-190.9,-344.8],[-165.9,-354.4],[-171.2,-368.2]],60],[[[-231.2,-322.2],[-208.7,-330.5],[-215.4,-348.4],[-237.9,-340.1]],37],[[[-302.1,-371.6],[-291.9,-342.9],[-262.6,-353.3],[-272.8,-382]],45],[[[-250.9,-365.6],[-247.2,-355.6],[-235.9,-359.8],[-237.1,-362.9],[-235.2,-363.5],[-231.8,-354.2],[-217.6,-359.4],[-223.7,-375.6]],40],[[[-240.8,-340.8],[-221.1,-347.9],[-223.6,-354.7],[-243.2,-347.6]],35],[[[-200.3,-378.5],[-198,-372.7],[-195,-373.9],[-190.9,-363.6],[-172.3,-371.1],[-178.7,-387.1]],39],[[[-203.8,-383],[-211,-401.5],[-187.5,-410.5],[-180.4,-392]],60],[[[-218.2,-425.9],[-211.2,-407.4],[-190.2,-415.4],[-197.2,-433.8]],70],[[[-224.1,-377.5],[-225.6,-381.4],[-230.3,-379.6],[-231.8,-379.1],[-230.4,-375.2]],25.2],[[[-260.7,-405.3],[-254.1,-386.6],[-234.5,-393.5],[-241.2,-412.2]],31],[[[-286,-399.7],[-281.6,-387.5],[-310.5,-377.3],[-313.8,-386.4],[-312.5,-390.3]],12.6],[[[-284.2,-400.1],[-278.4,-402.1],[-274.3,-399.7],[-269,-385],[-277.7,-381.9]],18],[[[-214.3,-436.7],[-219.3,-451.2],[-230.7,-447.2],[-229.8,-444.6],[-231,-444.1],[-226.9,-432.3]],46],[[[-218.6,-451.8],[-213.6,-437.6],[-200.6,-442],[-205.6,-456.3]],19.8],[[[-243,-476.3],[-232.7,-447.4],[-213.8,-454],[-223.9,-482.9]],50],[[[-250.9,-484.4],[-247.8,-476.1],[-231.2,-482.2],[-234.1,-490.4]],35],[[[-233.3,-491.6],[-230.3,-483],[-217.9,-487.5],[-221,-496.1]],39],[[[-303.5,-483.4],[-284.5,-434],[-255.4,-443.5],[-264.6,-476.9],[-265.9,-476.5],[-267,-479],[-276.1,-471.2],[-272.2,-456.9],[-279.1,-454.5],[-290,-483.2]],52],[[[-284,-431.6],[-278.8,-416.1],[-246.7,-426.8],[-251.9,-442.3]],41],[[[-314.9,-424.7],[-312.5,-418.1],[-310.6,-418.8],[-308.9,-414],[-283.2,-423.3],[-284.7,-427.4],[-284.1,-427.6],[-286.7,-434.8]],49],[[[-320.2,-401.5],[-309.5,-405.4],[-315.7,-422.3],[-326.4,-418.4]],16.2],[[[-313.3,-437.9],[-303.5,-441.4],[-310.4,-460.9],[-320.3,-457.5]],63],[[[-331.9,-450.4],[-335.4,-449.1],[-339.1,-459.5],[-335.6,-460.8]],32.4],[[[-322.9,-425.7],[-326.5,-424.4],[-330.2,-434.8],[-326.6,-436.1]],32.4],[[[-336.6,-486.2],[-329.4,-466.1],[-304.3,-474.9],[-307.2,-483.3],[-313.8,-481],[-312.9,-478.5],[-314.6,-477.9],[-316.8,-484.1],[-319.4,-483.2],[-320.4,-486.2],[-329.4,-488.8]],43],[[[-351.2,-483.2],[-338.7,-487.7],[-335.1,-493.9],[-354.3,-510.4],[-359.6,-508.6]],43],[[[-421,-290.9],[-417.3,-280.5],[-418.4,-278],[-419.9,-278.7],[-424.3,-268.7],[-423.1,-268.2],[-423.9,-266.3],[-419.3,-264.2],[-418.5,-266.1],[-411.4,-263.1],[-412.2,-261.3],[-407.4,-259.3],[-406.6,-261.3],[-405.4,-260.8],[-401,-270.8],[-402.6,-271.5],[-401.3,-274.5],[-390,-278.8],[-389.2,-277.1],[-362.7,-287.1],[-367,-298.3],[-404,-284.7],[-407.1,-285.9],[-410.8,-294.9]],47],[[[-306.9,-225.6],[-302.6,-213.8],[-273,-224.5],[-277.3,-236.3]],28],[[[-321.9,-196.4],[-307.9,-201.6],[-314.8,-219.7],[-317,-218.8],[-316.3,-217],[-320.1,-215.6],[-320.8,-217.5],[-324.9,-216],[-323.9,-213.5],[-326.7,-212.5],[-327.6,-215],[-328.8,-214.6]],21.6],[[[-304.8,-294.9],[-293.1,-261.8],[-310.5,-255.7],[-311.2,-257.6],[-316.1,-255.9],[-315.1,-253.2],[-313.3,-253.8],[-309.8,-244],[-279.2,-254.7],[-282.5,-264],[-281,-264.5],[-293.2,-299]],10.8],[[[-626.5,-161.7],[-622.7,-151.4],[-578.6,-167.7],[-582.4,-178]],62],[[[-586.8,-251.9],[-582.9,-241],[-526,-261.6],[-530,-272.5]],63],[[[-514.4,-255.4],[-503.5,-226.6],[-492.9,-230.6],[-503.8,-259.3]],71],[[[-494.9,-198.7],[-486.2,-176],[-475.1,-180.3],[-483.8,-202.9]],65],[[[-507,-283.2],[-502.6,-271.4],[-474,-282],[-478.4,-293.8]],60],[[[-429.7,-366.2],[-425.7,-355.2],[-371.7,-374.9],[-375.7,-385.8]],54],[[[-367.3,-371.5],[-356.4,-375.4],[-342.3,-336.1],[-353.2,-332.2]],73],[[[-362.2,-541.2],[-327.7,-512],[-326.5,-513.4],[-323.9,-511.2],[-322.9,-512.3],[-319.6,-509.5],[-318.7,-510.6],[-315.9,-508.2],[-314.5,-509.9],[-311.7,-507.6],[-307.3,-512.8],[-310.3,-515.3],[-308.9,-516.9],[-312,-519.5],[-310.4,-521.5],[-313.6,-524.2],[-312,-526.1],[-314.6,-528.3],[-312.7,-530.7],[-319,-535.9],[-320.5,-534.1],[-324.2,-537.2],[-322,-539.9],[-329,-545.7],[-329.7,-544.8],[-335.9,-549.9],[-337.1,-548.4],[-338.7,-549.7]],52],[[[-367.4,-561.6],[-361.7,-546.7],[-324.5,-560.7],[-330.9,-577.4],[-352.2,-569.2],[-351.6,-567.6]],49],[[[-297.2,-503.1],[-276.1,-503.5],[-280.9,-516.7],[-287.4,-515.4],[-286.8,-512],[-289.4,-511.9],[-289.9,-514.6],[-297.4,-513.8]],40],[[[-266.9,-511],[-263.9,-503.2],[-262.6,-503.7],[-262,-502.2],[-261.3,-500.7],[-260.5,-499.5],[-259.5,-498.4],[-258.4,-497.3],[-257.1,-496.4],[-227.5,-508],[-235.3,-528],[-265.6,-516.5],[-265.1,-511.7]],72],[[[-235.7,-530.1],[-238.4,-537.3],[-246.8,-534.1],[-244.1,-526.9]],21.6],[[[-265.4,-611.7],[-261.4,-613.2],[-265.3,-624],[-269.4,-622.5]],54],[[[-319.4,-653.5],[-303.3,-659.5],[-297,-642.5],[-313.1,-636.6]],82.8],[[[-333.5,-648.3],[-327.1,-631.4],[-313.1,-636.6],[-319.4,-653.5]],14.4],[[[-379,-528.6],[-378.6,-533.8],[-383.7,-545.1],[-397.8,-539.7],[-391.2,-524.2]],12.6],[[[-391.2,-567.3],[-394.8,-577.3],[-414.9,-570],[-411.3,-560.1]],12.6],[[[-411,-598.4],[-403.3,-577.2],[-420.9,-570.9],[-428.6,-592.1]],16.2],[[[-432.7,-599.3],[-434.7,-604.5],[-414.5,-612.2],[-412.5,-606.9]],16.2],[[[-443.6,-611.1],[-441.7,-605.7],[-432.6,-608.8],[-433.3,-610.8],[-419.5,-615.8],[-418.5,-616.5],[-417.9,-617.8],[-418.1,-619],[-419,-619.8],[-420.5,-619.7]],12.6],[[[-451.5,-631.7],[-447.9,-621.8],[-416.9,-632.9],[-420.4,-642.8]],12.6],[[[-459.1,-612.2],[-449.6,-615.6],[-455.9,-633.1],[-465.4,-629.8]],16.2],[[[-484.7,-621.1],[-479.4,-606.4],[-464.1,-611.8],[-469.3,-626.6]],16.2],[[[-496.7,-595],[-487.3,-598.4],[-493.4,-614.9],[-502.8,-611.5]],19.8],[[[-543.4,-565.4],[-542.3,-557.4],[-538.8,-554.7],[-537.3,-550.8],[-496.4,-566.2],[-499.8,-574.7],[-497.6,-575.5],[-507.5,-599.9],[-508.5,-601.4],[-509.8,-602.3],[-512,-603.1],[-513.7,-602.9],[-515.2,-602.2],[-516.4,-600.7],[-517.3,-598.9],[-517.9,-596.5],[-517.5,-594.2],[-516.4,-591.3],[-511.1,-577.3]],25.2],[[[-191.3,-590.6],[-178.9,-559.5],[-167.8,-563.9],[-170.3,-570.4],[-168.7,-571],[-176.6,-590.8],[-178.6,-590],[-180.6,-594.9]],54],[[[-161.6,-549.3],[-164.6,-557.1],[-177.3,-552.3],[-169.3,-531.5],[-158.4,-535.6],[-163.4,-548.5]],18],[[[-164.5,-522.9],[-157,-505.1],[-133.6,-514.8],[-141.1,-532.7]],54],[[[-150.4,-477.8],[-160.3,-501.7],[-141.3,-509.5],[-131.4,-485.6]],28.8],[[[-150.5,-474.8],[-134.4,-434.9],[-131.1,-432.7],[-118.1,-437.9],[-135.4,-480.8]],28.8],[[[-124.6,-420.4],[-109,-379.9],[-95.4,-402.2],[-106.1,-428.1]],70],[[[-12.2,-116.8],[-3.8,-94.5],[20.9,-103.6],[12.5,-126]],82],[[[9.3,-79],[25.9,-85.8],[28.6,-93.4],[36.2,-96.4],[33.5,-103.3],[1.9,-91.1],[-.5,-87.8],[-.8,-85.1],[.7,-83.4],[3.1,-82.1]],41],[[[29.3,-81.3],[25.4,-76.7],[25.1,-73.5],[26.6,-71.7],[29.1,-70.2],[33.5,-68.2],[45.6,-64.7],[49,-63.4],[51.8,-64.4],[53,-66.2],[46.1,-84.1],[44.5,-86],[42,-86.6]],58],[[[-276.6,-70.7],[-266.9,-46.3],[-259.1,-49.4],[-254.5,-37.8],[-237.3,-44.5],[-251.5,-80.5]],47],[[[-237.5,-55.2],[-231.1,-39],[-205.8,-48.8],[-212.2,-65.1]],14.4],[[[-244.8,-81.9],[-236.6,-61],[-211.2,-70.8],[-219.3,-91.7]],87],[[[403.5,-308.5],[388.2,-302.3],[391.5,-294.1],[394.5,-295.3],[395,-294],[407.3,-299]],14],[[[396.7,-330],[380.5,-323.5],[382.9,-317.6],[384.4,-318.2],[385.9,-314.5],[394.1,-317.8],[393.7,-318.7],[398.1,-320.5],[397,-323.3],[399.1,-324.2]],17.5],[[[388.4,-347.9],[372.3,-341.6],[376.7,-330.4],[388.5,-335],[387.8,-336.8],[392.1,-338.5]],10.5],[[[372.3,-335.6],[359.9,-330.5],[363.9,-320.9],[376.3,-326.1]],7],[[[378.6,-320.2],[363.7,-314.8],[367.4,-304.9],[369.2,-305.6],[370.1,-302.9],[383.2,-307.7]],7],[[[346.6,-346.3],[346.2,-347.5],[347.4,-347.9],[347,-349],[348.6,-349.5],[344.8,-360.2],[336.3,-357.3],[340.8,-344.3]],7],[[[337.4,-343.7],[337,-344.9],[338.2,-345.3],[337.8,-346.4],[339.4,-347],[335.7,-357.7],[327.1,-354.8],[331.6,-341.7]],10.5],[[[317.2,-335],[323.3,-337.4],[323.9,-335.9],[331.5,-338.9],[327.1,-349.8],[313.4,-344.4]],10.5],[[[386.9,-351.2],[381.5,-365.5],[372.8,-362.2],[378.2,-347.9]],7],[[[373.7,-347.9],[369.3,-359],[360.3,-355.5],[364.6,-344.4]],14],[[[363.4,-344.6],[358.1,-357.2],[350.1,-353.9],[355.4,-341.3]],14],[[[385.5,-301.8],[370.7,-295.5],[374.8,-286.1],[377.6,-287.3],[378.2,-285.9],[390.1,-291]],10.5],[[[-6.9,-349.9],[8.5,-356],[1.4,-373.8],[-10.2,-369.2],[-6,-358.6],[-9.8,-357]],28.8],[[[51.9,-364.5],[48.5,-373.6],[32.7,-367.8],[36.1,-358.7]],7],[[[-34.9,-362.7],[-40.2,-376.4],[-45.6,-374.4],[-45.1,-373.1],[-53.8,-369.8],[-49,-357.3]],10.5],[[[-21.4,-369.9],[-26.4,-382.8],[-39.1,-377.9],[-34.2,-365.1]],17.5],[[[-12.4,-350.4],[-17.4,-363.2],[-30.1,-358.4],[-25.1,-345.5]],7],[[[-49.7,-354.2],[-35.1,-359.3],[-30.4,-346],[-41.3,-342.2],[-42.6,-346],[-45.6,-345],[-47.1,-349.5],[-48,-349.2]],14],[[[11.3,-368.9],[17.2,-353.6],[29.3,-358.3],[28.6,-359.9],[32.3,-361.3],[29.6,-368.3],[27.2,-367.4],[24.6,-374.1],[22.8,-373.4],[21.7,-376.4],[13.8,-373.3],[15,-370.3]],25.2],[[[94.7,-341.9],[101.1,-339.1],[104.6,-346.5],[101.4,-356.9],[84.6,-351],[87.3,-342.3]],18],[[[113.3,-349.2],[114.7,-349.1],[116.9,-349.1],[118.4,-350.1],[123.7,-348.1],[115.5,-331.9],[107.8,-334.8],[108.6,-337],[106.1,-337.9],[108.7,-344.1],[107.6,-344.4],[108.7,-347.6]],7],[[[107.2,-349.2],[118.8,-353.3],[116.6,-359.4],[121.1,-361],[119.4,-365.5],[103.4,-359.9]],7],[[[102.1,-363.2],[114.5,-367.7],[112.4,-373.3],[115.6,-374.5],[113.6,-380],[98,-374.2]],17.5],[[[79,-369.4],[94.4,-374.9],[97.6,-365.9],[91.5,-363.7],[91,-365.2],[87.7,-364],[88.9,-360.5],[83,-358.3]],7],[[[82.2,-353.7],[78.2,-365.7],[62,-360.3],[66,-348.3]],17.5],[[[63.1,-336],[57.6,-350.8],[41.8,-345],[47.3,-330.3]],25.2],[[[22.6,-341.8],[35.4,-346.4],[37.3,-341.2],[40.2,-342.2],[44.5,-330.5],[33.6,-326.5],[32.3,-329.9],[27.7,-328.2]],18],[[[-13.6,-306.9],[-18.4,-318.9],[-31.6,-313.7],[-26.9,-301.7]],7],[[[-30.4,-321.7],[-18.6,-325.9],[-22.9,-337.9],[-27.1,-336.4],[-26.3,-334.2],[-30.5,-332.7],[-30.1,-331.6],[-36,-329.5],[-33.5,-322.5],[-31,-323.3]],7],[[[19.7,-320.3],[16.6,-328.4],[15.2,-327.9],[14.4,-330.1],[1.3,-325.2],[5.2,-314.9]],10.5],[[[14.6,-337.6],[10.8,-347.5],[-5.2,-341.5],[-1.4,-331.5]],7],[[[-10.3,-309.1],[3.7,-314.5],[-6.9,-341.5],[-8.5,-340.9],[-9.7,-343.9],[-20.9,-339.5],[-15.8,-326.6],[-17,-326.1]],25.2],[[[48.1,-320.3],[65,-326],[69.1,-313.8],[55.4,-309.3],[54.8,-311.1],[51.6,-310]],25.2],[[[45.6,-308.4],[43.7,-313.8],[42,-313.2],[40.6,-316.9],[27.6,-312.3],[31.4,-301.8],[36.6,-303.6],[36.1,-305]],17.5],[[[21.3,-298.3],[29.8,-301.6],[26,-311.2],[19.3,-308.6],[21.9,-301.9],[20.1,-301.1]],14],[[[36.2,-285],[31.1,-298.6],[23.8,-295.9],[24.5,-294],[22.6,-293.2],[25.3,-286.1],[26.9,-286.7],[28.7,-282.1]],7],[[[90.7,-313.7],[83.9,-331.2],[72.2,-326.7],[73.8,-322.4],[70,-320.9],[75.1,-307.7]],14.4],[[[94.1,-314.4],[105.5,-318.2],[100.7,-332.7],[96.9,-331.5],[96.2,-333.5],[88.6,-331]],17.5],[[[113.7,-301.2],[109.5,-312.5],[90.3,-305.3],[94.6,-294]],21.6],[[[91.4,-291.4],[85.4,-306.7],[70,-300.6],[76,-285.4]],18],[[[72.9,-283.9],[66.5,-301.1],[49.1,-294.6],[55.5,-277.5]],18],[[[53,-276],[46.6,-292.9],[37.2,-289.4],[43.6,-272.5]],7],[[[41.6,-270.2],[37.7,-279.3],[29.1,-275.9],[31.6,-269.5],[35,-267.9]],7],[[[1.4,-255.4],[-2.7,-265.6],[-12.1,-261.9],[-9,-254.3],[-5.6,-252.7]],7],[[[11.2,-258.6],[7.7,-267.9],[-.2,-264.9],[3.3,-255.6]],10.5],[[[-7.8,-276.5],[-17.2,-273.2],[-14.3,-265.2],[-4.9,-268.6]],17.5],[[[5.3,-286],[-5.8,-281.8],[-2.9,-273.9],[8.3,-278]],7],[[[24.1,-275.6],[13.1,-271.3],[17,-261.2],[28.1,-265.6]],17.5],[[[21.3,-281.6],[18.1,-289.6],[7.4,-285.3],[11.2,-275.9],[16.8,-278.2],[16.2,-279.6]],7],[[[14.9,-290.1],[9.4,-303.7],[1.8,-300.7],[7.3,-287.1]],10.5],[[[-10.6,-296.7],[-6.1,-284],[3.9,-287.6],[.5,-296.8],[-2.7,-295.7],[-3.9,-299.1]],10.5],[[[-22.2,-294.1],[-15.9,-296.4],[-10.7,-282.1],[-19.3,-279],[-23.5,-290.7],[-21.3,-291.5]],17.5],[[[118.4,-283.9],[114.7,-294.3],[96.2,-287.7],[96.9,-285.8],[92.6,-284.3],[95.5,-276.2],[103.3,-279],[104,-276.9],[114.6,-280.7],[114,-282.3]],21.6],[[[95.8,-265.8],[91.3,-278.1],[72.7,-271.3],[77.3,-259.1]],25.2],[[[68.1,-273.2],[57,-269],[62.2,-255.3],[73.3,-259.5]],17.5],[[[89.5,-256.1],[78.2,-252.4],[84.2,-234.5],[95.5,-238.3]],25.2],[[[73.6,-253.9],[62.6,-249.6],[69.5,-232.1],[75.4,-234.4],[80.5,-236.4]],14.4],[[[59.9,-246.9],[48.9,-242.6],[54.6,-228.1],[65.6,-232.4]],14],[[[52.6,-267.9],[41.5,-263.8],[44.7,-255.3],[55.8,-259.5]],10.5],[[[50.1,-229.8],[38.9,-225.6],[42.2,-216.8],[53.4,-221]],10.5],[[[40.3,-262.2],[29.2,-258],[33.1,-247.9],[44.1,-252]],14],[[[45.5,-246.8],[34.4,-242.6],[38.3,-232.5],[49.4,-236.7]],17.5],[[[32.2,-224.8],[20.2,-220.5],[22.9,-213.1],[34.9,-217.4]],14],[[[26.2,-240.5],[15.1,-236.4],[19,-226.3],[30,-230.4]],17.5],[[[20.8,-254.6],[9.6,-250.9],[13,-240.6],[24.2,-244.3]],14],[[[13.5,-238.6],[-1,-233.3],[2.2,-224.6],[16.7,-229.9]],17.5],[[[-2.8,-239],[5.3,-242.2],[6.1,-240.3],[11.5,-242.7],[8.2,-252.4],[-3.2,-248.2],[-5.1,-245]],7],[[[6,-215.6],[8.2,-208.8],[12.2,-206.8],[21.7,-210.1],[20.5,-213.6],[18.5,-219.7]],10.5],[[[135.9,-337],[130.5,-335.3],[122.2,-318.6],[125,-311.7],[143.2,-318.8]],28.8],[[[143.6,-315.2],[123.7,-307.8],[127.8,-296.9],[147.7,-304.4]],18],[[[99.6,-243.7],[107.4,-246.7],[113.8,-267.9],[93.4,-260.9]],18],[[[147.6,-251.4],[153.1,-253.5],[152.6,-254.8],[158.9,-257.2],[158.4,-258.3],[161.9,-259.6],[159.2,-266.6],[156.2,-265.5],[155.2,-268.4],[142.9,-263.7]],7],[[[120.5,-231],[118.8,-234.9],[122.7,-258.6],[133.6,-262.7],[137,-262.4],[141.3,-259.6],[148.3,-242.1]],41.8],[[[114.3,-217.5],[107.9,-233.3],[98.1,-229.4],[104.4,-213.6]],10.5],[[[102.6,-212.6],[97.2,-226.7],[93.8,-225.4],[92.6,-228.3],[84.1,-225.1],[90.6,-208.1]],25.2],[[[86.9,-208.7],[81.7,-222.5],[69.7,-218],[74.8,-204.2]],10.5],[[[69.4,-205.8],[65.3,-216.4],[55,-212.5],[59,-201.9]],7],[[[136.9,-279.7],[142,-281.7],[142.7,-280],[149.9,-282.8],[149.2,-284.5],[155,-286.8],[152.2,-293.9],[149.1,-292.7],[148.6,-294.1],[143.6,-292.1],[142.9,-293.7],[135.5,-290.8],[136.4,-288.6],[133.8,-287.6]],10.5],[[[126.5,-283.1],[124,-267.4],[125.6,-263],[140,-268.6],[133.5,-285.7]],28.8],[[[121.8,-227.1],[133.7,-231.4],[137.4,-221.4],[129.2,-218.4],[128.3,-220.7],[126.3,-220],[125.2,-223],[123.6,-222.4]],10.5],[[[55.6,-196],[50.1,-209.9],[30.9,-202.3],[36.5,-188.4]],25.2],[[[21,-201.7],[11.9,-198.2],[18.5,-180.8],[27.6,-184.2]],14],[[[150.7,-240.2],[135.3,-234.3],[139.5,-223.5],[154.9,-229.3]],7],[[[169.9,-244.9],[153.4,-239],[158.2,-225.9],[163.7,-227.9],[162.7,-230.4],[173.7,-234.4]],10.5],[[[148.4,-207.7],[132.7,-201.9],[135.6,-194.1],[151.3,-199.9]],17.5],[[[128,-209.3],[110.8,-202.8],[116.4,-188.2],[133.5,-194.7]],14.4],[[[106.7,-203],[92.4,-197.4],[98,-182.9],[112.4,-188.5]],25.2],[[[90.3,-199],[78.9,-194.7],[84.4,-180.1],[95.9,-184.5]],10.5],[[[76.9,-192.8],[65.3,-188.7],[69.8,-176.1],[81.4,-180.2]],17.5],[[[62.3,-187.8],[50.7,-183.6],[56,-169.2],[67.6,-173.4]],17.5],[[[47,-182.5],[35.3,-178.5],[41.4,-160.9],[53.1,-164.9]],21.6],[[[32.7,-174.2],[22.1,-170.8],[27.1,-155.6],[37.7,-159]],14],[[[153.9,-210.7],[162.5,-202.7],[183.8,-210.3],[180,-220.7]],21.6],[[[354.7,-322.4],[342.2,-317.1],[346.3,-307.6],[358.7,-312.9]],7],[[[366.1,-294],[353.6,-288.8],[357.7,-279.3],[370.1,-284.5]],10.5],[[[359.8,-307.3],[347.3,-302],[351.4,-292.5],[363.8,-297.8]],10.5],[[[348.3,-336.8],[335.8,-331.5],[339.9,-322],[352.3,-327.3]],10.5],[[[347.2,-294],[333.2,-288.6],[338.6,-274.7],[341.6,-275.8],[342.4,-273.8],[351.8,-277.5],[350.8,-280],[352.4,-280.6]],28.8],[[[342.5,-311],[326.6,-304.7],[331.2,-293.1],[347.1,-299.3]],10.5],[[[330.8,-321.2],[333.5,-313.9],[338.4,-315.7],[332.4,-332.1],[318.1,-327],[321.4,-317.8]],17.5],[[[416.7,-188.6],[442.5,-198.4],[423.6,-247.9],[400.6,-239.1],[408.2,-219.3],[405.4,-218.3]],110],[[[363.7,-249.3],[364.5,-247.2],[370.5,-249.5],[369.7,-251.6],[373.7,-253.2],[366.9,-270.6],[353.5,-265.5],[360.4,-248]],14.4],[[[322.8,-245.3],[335.7,-243.4],[335.7,-244.5],[338.4,-245.5],[339.5,-244.7],[347.8,-255.1],[351.5,-252],[352.3,-252.3],[353.5,-251.5],[353.4,-250.2],[357,-247.4],[348.6,-237.1],[350,-235.9],[350,-233.7],[348.3,-232.8],[355.4,-214.6],[352.9,-213.4],[353.5,-212.1],[352.8,-210.7],[348.1,-208.8],[346.8,-209.4],[346.2,-210.9],[343.9,-209.9],[336.5,-228.9],[335.4,-229],[334.2,-230],[333.9,-231.6],[321.4,-233.5]],30.4],[[[380,-229.6],[369.1,-225.9],[374.5,-210.1],[385.4,-213.9]],30],[[[371.4,-171.5],[363.9,-191.8],[357.9,-189.6],[355.9,-195],[348.6,-192.4],[358.1,-166.6]],46],[[[404,-209.2],[371.5,-196.9],[379.9,-174.9],[412.4,-187.3]],73],[[[293.8,-169.1],[309.4,-175.2],[318.5,-152],[306.5,-147.3],[305,-151],[301.4,-149.6]],56],[[[344.6,-191.4],[315.7,-180.7],[323.9,-158.6],[352.8,-169.3]],51],[[[322.7,-216.8],[291.1,-204.8],[298.3,-186],[329.9,-198]],50],[[[288.5,-214.6],[323.4,-228.5],[321.4,-233.5],[316.9,-244.7],[282,-230.8]],46.8],[[[238.2,-217.3],[222,-210.8],[227,-198.4],[243.2,-204.9]],28.8],[[[257.9,-207.6],[250.8,-227.4],[238.6,-223],[245.7,-203.3]],36],[[[226.4,-193.4],[219.9,-210.8],[203.2,-204.6],[209.7,-187.2]],28.8],[[[208,-185.6],[201.8,-202.3],[185,-196.1],[191.2,-179.4]],21.6],[[[187.8,-179.4],[180.8,-199.2],[168.5,-194.9],[175.6,-175.1]],18],[[[210.3,-176.5],[195.1,-170.9],[199.6,-158.8],[214.8,-164.4]],17.5],[[[181.1,-153.4],[192.3,-157.5],[193.7,-153.7],[198.1,-155.4],[192.4,-170.9],[176.7,-165.2]],21.6],[[[254.5,-159.4],[263.5,-137.1],[284.9,-145.6],[277,-165.4],[262.3,-159.5],[261.2,-162]],21.6],[[[209.6,-142.4],[220.1,-115.1],[261.7,-131.1],[254,-151.2],[228.9,-141.5],[226.1,-148.8]],89],[[[258.6,-198.9],[243.7,-192.5],[251.2,-175.2],[266.1,-181.6]],46.8],[[[208.2,-140],[189.2,-132.3],[199.7,-106.8],[218.7,-114.5]],66],[[[141.4,-159.8],[162.2,-167.6],[155.7,-185],[134.9,-177.2]],18],[[[103.9,-146.7],[121.8,-153.3],[116.8,-166.8],[98.9,-160.2]],21.6],[[[102.1,-146.9],[96.3,-162.4],[71,-153.1],[76.8,-137.5]],25.2],[[[118.6,-147.5],[108.3,-143.4],[114.2,-128.5],[124.6,-132.6]],33],[[[116.6,-172.2],[123.3,-154.7],[139,-160.7],[134.7,-171.7],[127.9,-169.1],[125.5,-175.6]],30],[[[127.7,-133.3],[151.3,-142.2],[153.6,-136.9],[167,-142.4],[169.2,-146.5],[162.5,-164.1],[145.7,-157.9],[146.7,-155.6],[122,-146.2]],48],[[[103.5,-121.3],[114.1,-125.2],[108.4,-140.4],[103.7,-138.7],[103.1,-140.5],[99.4,-139.1],[100.2,-136.9],[98.1,-136.1]],25],[[[86.4,-133.6],[87.9,-134.1],[87.2,-136],[91.6,-137.5],[92.2,-135.7],[95.7,-137],[101.3,-120.9],[92,-117.7]],10.5],[[[74,-121.4],[77.1,-122.6],[80.9,-112.7],[88.2,-115.5],[82.1,-131.5],[71.6,-127.6]],29],[[[42.2,-115.8],[46.6,-117.4],[45.2,-121.3],[60.3,-126.8],[68.8,-103.5],[54,-98.1],[53.1,-100.3],[48.5,-98.6]],14.4],[[[154.2,-126.8],[166.6,-95.1],[189.3,-103.9],[177,-135.6]],84],[[[136,-110.3],[143.3,-90.5],[163.8,-98.1],[155.2,-121.2],[149.3,-119],[150.5,-115.6]],33],[[[111.4,-107.2],[121.2,-82.8],[138.7,-89.7],[128.9,-114.1]],40],[[[88.7,-88.4],[96.7,-67.4],[117.3,-75.3],[109.2,-96.2]],62],[[[74,-86.3],[82.9,-62.8],[93.7,-66.8],[83.3,-94.2],[79.9,-93],[81.9,-87.6],[78.5,-86.3],[77.9,-87.8]],63],[[[67.9,-54.3],[81.7,-59.7],[67.8,-94.4],[54,-88.9]],70],[[[-79.8,-299.3],[-74,-282.9],[-62.5,-287],[-66.1,-297.2],[-62.9,-298.3],[-65.1,-304.4]],28.8],[[[-83.8,-298.1],[-46.2,-312.3],[-53.5,-331.6],[-61.2,-328.7],[-65.5,-339.8],[-72.6,-337.1],[-68.1,-325.3],[-90.9,-316.7]],40],[[[-90.5,-339],[-84.1,-321.5],[-73.1,-325.5],[-79.4,-343]],28.8],[[[-96.7,-338.9],[-62.2,-352.4],[-64.8,-358.9],[-67.1,-358.1],[-78.1,-387.1],[-105.8,-367.8],[-97.5,-345.8],[-99.3,-344.9]],46],[[[-17,-232.3],[-18.2,-235.4],[-16.3,-236.1],[-21.5,-249.8],[-23.2,-249.2],[-24.1,-251.4],[-35,-247.3],[-27.8,-228.2]],21.6],[[[-10,-232],[-24.6,-226.6],[-21.4,-217.9],[-6.8,-223.3]],17.5],[[[-20.8,-211.6],[-15.2,-196.4],[-2.8,-200.9],[-4.5,-205.5],[-1.4,-206.6],[-5.8,-218.8],[-19.3,-213.8],[-18.8,-212.3]],21.6],[[[-70.2,-274.9],[-63.6,-257.7],[-38.1,-267.3],[-38.7,-269],[-35.9,-270],[-36.8,-272.4],[-35.1,-273.1],[-34.6,-278.2],[-38.3,-281.6],[-39.9,-281],[-41,-284.1],[-43.9,-283],[-44.5,-284.6]],47],[[[-43,-250.6],[-45.8,-257.9],[-56.2,-253.9],[-45.7,-226.5],[-35.2,-230.5],[-38.2,-238.3],[-35.8,-239.2],[-40.6,-251.5]],25.2],[[[-36,-223.7],[-50.6,-218.4],[-38.8,-186.2],[-24.3,-191.5]],25.2],[[[-20.6,-187],[-37.2,-180.8],[-29.7,-160.7],[-19.6,-164.5],[-21.4,-169.3],[-23,-168.7],[-26.1,-177.1],[-18.1,-180.1]],18],[[[-1,-194],[-11.4,-190.1],[-6.1,-176.2],[4.3,-180.2]],7],[[[-6.2,-169.1],[-2.3,-158.7],[12.8,-164.2],[8.9,-174.7]],17.5],[[[-28.6,-159.3],[-24.8,-149.5],[-10.4,-155],[-12.6,-160.7],[-14.1,-160.1],[-15.7,-164.3]],17.5],[[[-25.4,-147.9],[-16.1,-123],[17.7,-135.5],[8.3,-160.4]],57],[[[443.9,-101.3],[425.4,-94.4],[430.2,-81.6],[448.7,-88.5]],18],[[[404.7,-58.4],[412.4,-38.6],[423.1,-42.8],[415.4,-62.6]],33],[[[402.5,-61.6],[403.4,-59.5],[412.6,-63.1],[407.9,-75],[394.3,-69.6],[399,-57.8],[401.1,-58.6],[400.3,-60.7]],38],[[[381.4,-67.4],[385.3,-56.8],[387,-57.4],[388.2,-54.2],[398.1,-57.8],[393,-71.7]],38],[[[366.3,-42.6],[365.1,-39.3],[368.1,-31.1],[386,-38.8],[381.8,-48.6]],45],[[[355.6,-41.9],[382.5,-52.3],[379.9,-58.9],[378.7,-58.4],[377.5,-61.6],[379.5,-62.4],[378.4,-65.2],[377.1,-64.7],[376.3,-67],[349.9,-56.8]],40],[[[360.3,-41.9],[346.7,-36.6],[354.7,-16.1],[364.3,-19.9],[359.3,-32.7],[363.3,-34.3]],25.2],[[[348.4,72],[362.4,67.1],[355.6,47.6],[345.7,51.1],[349.7,62.7],[345.7,64.1]],18],[[[332.6,38.7],[336.3,48.1],[338.1,47.4],[339.7,51.5],[347.3,48.5],[344.3,40.6],[346.5,39.8],[344.3,34.2]],17.5],[[[289.1,-49.7],[288.1,-47.7],[304.4,-3.8],[306.5,-3.5],[320.7,-9.2],[322,-11.1],[306,-54.8],[304.4,-55.6]],55],[[[278.8,18.8],[302.7,85.7],[340.9,72.2],[336.4,59.3],[333.9,60.2],[318.1,16.1],[320.6,15.2],[317.1,5.3]],45],[[[262.6,180.8],[264.3,185.3],[265.7,184.8],[263.8,179.7],[269.2,177.7],[270.7,181.9],[268.6,182.7],[271,189.2],[259.9,193.3],[256.2,183.1]],14],[[[228.3,199],[233,212],[247.4,206.8],[242.7,193.8]],44],[[[208.5,179.9],[217.3,202.4],[242.3,192.7],[233.4,170.2]],46],[[[325.1,17.2],[332.4,35.5],[345.2,30.5],[337.9,12.2]],35],[[[272.3,-12],[278.1,2.7],[294.9,-3.9],[289.1,-18.6]],14.4],[[[272,-34.7],[273.6,-30.2],[274.5,-30.5],[279.1,-17.3],[287.8,-20.3],[281.6,-38]],10.5],[[[250.2,48.2],[257.1,66.7],[273.8,60],[272.6,56.6],[271.2,56.3],[272,55.5],[271.3,53.5],[271.7,49.8],[270.6,47.7],[267.7,45.9],[268.7,44.9],[267.2,41.1]],37],[[[255.8,21.4],[241,27.2],[248.8,46.8],[263.5,40.9]],25.2],[[[234.5,10],[240.3,24.7],[259.9,17],[254.1,2.3]],25.2],[[[227.7,-13.3],[235.1,6.1],[254.9,-1.4],[247.4,-20.8]],28.8],[[[225.7,81],[236.3,109.1],[269.7,96.7],[259.1,68.5]],67],[[[219.1,204.5],[221.5,211.6],[222.3,211.5],[223.9,216.2],[201.5,225.3],[200.7,222.6],[201.9,221.3],[199.1,214.1],[217,207.3],[216.3,205.7]],32],[[[205.9,186],[209.6,195.5],[182.6,206],[178.8,196.5]],29],[[[208.1,154.6],[229.4,146.3],[237.3,166.3],[221,172.7],[219.2,168.2],[204.6,174],[200.3,163.1],[210,159.3]],50],[[[220.9,4.5],[223,10.3],[229.4,8],[227.3,2.2]],17.5],[[[166,204.9],[171.7,219.5],[158.9,224.4],[153.2,209.7]],7],[[[136.6,202.7],[142.9,220],[119,228.6],[112.8,211.3]],68],[[[213.6,59.9],[221.2,79.1],[253.8,66.4],[246.2,47.1]],50],[[[212.4,39.2],[218.5,54.5],[245.4,43.9],[239.3,28.6]],40],[[[197.5,23.6],[203.4,38.9],[238,25.9],[232.2,10.5]],64.6],[[[197.5,21.9],[217.4,14.5],[210,-7.2],[205.2,-5.5],[204.4,-8],[196.1,-4.9],[197.3,-1.3],[192.9,.2],[193.9,3.7],[191.2,4.7]],55],[[[198.6,141],[221.6,132.2],[225.4,133.1],[229,144.3],[203.3,154]],50],[[[274.6,-75.3],[273.7,-73.3],[279.6,-58],[281.7,-57.8],[304,-66.5],[305.3,-68.4],[299.7,-83.4],[298.1,-84.3]],50.4],[[[246.1,-64.6],[245.2,-62.6],[251.9,-45.5],[254.1,-45.2],[274.9,-53.4],[276.2,-55.3],[269.7,-72.1],[268.1,-73]],50.4],[[[197.1,-41.3],[206.7,-16.4],[248,-32.3],[238.4,-57.2]],81],[[[188.4,132.4],[214.5,122.5],[203.6,94.1],[208.7,92.2],[204.3,80.7],[181.5,89.4],[188.4,107.3],[190,106.7],[192.8,113.8],[182.7,117.6]],57],[[[168.2,153.2],[189.6,145.1],[201.5,176.6],[179.8,184.8],[175.5,173.6],[173,174.6],[169.6,165.8],[172.5,164.7]],50],[[[138.3,183.7],[155.2,177.6],[164.5,203],[147.6,209.1]],28.8],[[[151.8,126.8],[164.6,122.1],[172,141.9],[161.1,145.9],[160.3,143.7],[159.2,144.1],[158.4,141.8],[157.5,142.2]],47],[[[147.1,62.2],[158.2,57.7],[163,69.7],[152,74.1]],7],[[[135.3,70.9],[146.2,66.4],[149.7,75],[138.8,79.5]],44],[[[147.9,77.8],[163.2,72.1],[168.1,85.1],[152.8,90.8]],18],[[[142.8,161.3],[155.3,156.7],[160.6,170.8],[148.1,175.5]],40],[[[132.1,168.5],[142.5,164.6],[147.4,177.4],[137,181.4]],17.5],[[[99.1,181.7],[115.5,187.4],[123.1,184.8],[127.7,197.6],[106.4,205.3],[101.2,191.1],[101.3,188.4],[99.9,187.7],[100.5,185],[98.6,183.9]],99],[[[86.7,159.7],[104.4,152.8],[100.2,142.2],[107.9,139.2],[116.5,161],[91.1,170.8]],72],[[[-130,74.8],[-118.1,70.4],[-110.6,90.4],[-122.4,94.8]],30],[[[109.7,132.3],[140.2,120.5],[150,145.5],[119.4,157.3]],57],[[[80.6,142.3],[94.2,137.1],[99.9,151.8],[86.3,157]],52],[[[115.9,25.9],[171.4,6.3],[183.4,41],[168.4,46.7],[161,29.6],[154.2,32.1],[152.9,32.5],[146,35],[142.5,27.8],[129.5,33.1],[133,41],[139.7,38.9],[143.3,48.2],[149.7,46],[155,48.1],[156.6,52.7],[128.1,62.8]],70],[[[566.5,-346.6],[565.8,-355.1],[553.7,-354.1],[554.4,-345.5]],14],[[[564.5,-337],[563.2,-345.4],[556.8,-344.5],[558,-336]],14],[[[551,-327.9],[547.4,-337.3],[538.9,-334.1],[538.2,-336.1],[525.7,-331.4],[530.1,-320]],28.8],[[[549.9,-344.9],[546.5,-354.4],[521.7,-345.5],[525,-336.1]],18],[[[507.7,-342.8],[505.7,-347.7],[490.5,-341.5],[492.5,-336.6]],17.5],[[[499.9,-335.1],[491.4,-331.6],[494,-325.2],[494.9,-325.5],[495.5,-324.1],[503.2,-327.2]],7],[[[510.5,-340.6],[502.6,-337.5],[507.7,-324.6],[515.6,-327.7]],10.5],[[[426.1,-329.3],[436.6,-333.1],[436.5,-335.9],[438,-336.9],[437.9,-339.4],[438.5,-339.7],[437,-343.2],[435,-342.3],[434.4,-343],[422.3,-338.4]],10.5],[[[456.4,-320.7],[467.2,-325.2],[469.3,-331.9],[467.9,-336.7],[452.6,-331.2]],17.5],[[[555.7,-329.4],[570.1,-330.7],[571.3,-318.4],[565.7,-317.9],[566,-315.1],[557.1,-314.3]],10.5],[[[431,-313.1],[436,-312.9],[448.9,-317.5],[444.1,-329.4],[431.8,-324.3],[428,-320.2]],7],[[[412.3,-314.7],[416.6,-303.5],[428.8,-308.2],[424.9,-318.2],[419.8,-316.3],[419.3,-317.4]],17.5],[[[417.5,-336.7],[405,-331.9],[410.1,-318.7],[422.6,-323.5]],7],[[[462.6,-352.4],[446,-345.7],[450.1,-335.8],[466.6,-342.5]],10.5],[[[568.8,-103.1],[557.6,-98.8],[561,-90.1],[572.2,-94.5]],31],[[[552.8,-113.9],[567.9,-119.5],[572.5,-107.3],[565.3,-104.5],[564.4,-106.9],[556.6,-104]],14],[[[467.5,-346.6],[479.4,-351.4],[486.6,-335.5],[483.2,-320.5],[471.9,-322.4],[473.1,-327.5],[471.2,-327.9],[472.6,-334.1]],28.8],[[[552.6,-321.8],[532.7,-314.2],[536.6,-304.1],[556.5,-311.7]],14.4],[[[489.7,-317.4],[493.2,-310.8],[505.3,-308.4],[507.7,-318.9],[490.7,-322.1]],10.5],[[[508.9,-316.3],[516.2,-315],[519.6,-316.5],[523.9,-307.1],[521.5,-304.5],[506.8,-308]],17.5],[[[549.1,-115.3],[566.4,-121.4],[562.4,-132.4],[547.7,-126.4],[548.4,-124.9],[545.6,-123.6]],10.5],[[[561.9,-61.4],[549.9,-56.4],[555,-44.3],[567,-49.3]],7],[[[451.9,-299.5],[456.3,-287.5],[472.1,-293.3],[469.2,-301],[465.3,-299.6],[464.3,-302.3],[460.2,-300.8],[459.6,-302.4]],14],[[[472.9,-284.9],[476.7,-275.6],[489.1,-280.2],[486.3,-287.7],[478.9,-287.2]],10.5],[[[489.4,-298],[499.1,-296],[500.1,-293.3],[497.2,-282.9],[488.3,-285],[490.5,-291.9],[488.3,-292.4]],17.5],[[[488.2,-300.1],[475.7,-302.8],[473.3,-292],[485.8,-289.3]],7],[[[456.5,-283.3],[463.2,-267],[477,-272.6],[473.6,-280.9],[471,-279.8],[470.2,-281.6],[465.9,-279.8],[463.3,-286.1]],7],[[[557.5,-66.3],[553.6,-77],[535.5,-70.3],[537.5,-64.9],[545.2,-67.8],[547.1,-62.5]],35],[[[553.4,-79.4],[549.4,-90],[531.4,-83.3],[533.4,-78],[541,-80.8],[543,-75.5]],35],[[[563.3,-135],[572.7,-111.2],[595.9,-120.2],[587.3,-141.1],[583.5,-142.5]],39],[[[518,-45.4],[538,-53.2],[543.7,-38.9],[523.6,-31.1]],18],[[[444.7,-267.1],[430,-260.9],[431.6,-257.2],[434.2,-255.9],[447.3,-260.9]],14],[[[444.2,-267],[434.9,-290.8],[422.1,-285.7],[430.5,-264.9],[435.5,-267.2],[437.6,-264.6]],18],[[[451.8,-296.5],[436.6,-290.4],[440.7,-280.5],[455.9,-286.6]],14],[[[455,-284.6],[440.9,-278.9],[445.6,-267.4],[459.7,-273.2]],17.5],[[[507.1,-283.8],[518,-281.3],[518.4,-283.2],[526.1,-286.1],[524.8,-289.5],[509.7,-293]],7],[[[527,-78.8],[513.9,-73.9],[521.8,-52.7],[534.9,-57.6]],45],[[[493.8,-59.7],[475.4,-106.4],[465.7,-102.6],[466.6,-100.5],[460.9,-98.3],[460,-100.5],[452.3,-97.5],[470.6,-51.1],[478.5,-54.2],[477.7,-56.3],[483.2,-58.5],[484.2,-56]],35],[[[462.1,-53.1],[443.6,-46.2],[447.1,-37],[465.6,-43.9]],42],[[[457.8,-63.6],[439.2,-56.7],[442.7,-47.5],[461.2,-54.4]],42],[[[539,-118.2],[503,-104.2],[511.8,-81.8],[547.8,-95.9]],35],[[[555.5,-244.9],[587.8,-256.6],[578.2,-282.7],[569.3,-279.5],[566.5,-287.1],[560.1,-284.8],[558.7,-288.8],[560.5,-289.4],[558,-296.2],[551.9,-294],[554.3,-287.4],[555.8,-288],[557.4,-283.6],[543.2,-278.4]],84],[[[508.2,-261.8],[526,-268.6],[521.9,-279.4],[506,-273.4],[506.7,-271.3],[505.9,-271],[507,-268.3],[505.9,-267.9]],36],[[[530.5,-261.9],[492.6,-246.7],[501.5,-224.4],[539.5,-239.6]],64.8],[[[501.2,-275],[488.6,-269.8],[494.3,-256.1],[506.9,-261.3]],30],[[[479,-266.4],[481.4,-260.4],[443.4,-245.7],[458.6,-207],[496.7,-221.8],[484.9,-251.8],[491.5,-254.3],[485.7,-269]],90],[[[479.2,-136.3],[516.2,-151.1],[510.1,-166.9],[480.3,-156.1],[477.4,-152.7],[475.5,-148.6],[476,-144.5]],84],[[[384.7,-48.2],[398.8,-54],[399.3,-52.8],[402.4,-54.1],[406.7,-43.8],[403,-42.3],[402.4,-43.8],[388.9,-38.2]],17.5],[[[452.9,-74.3],[434.4,-67.3],[437.8,-58.1],[456.4,-65]],35],[[[502.1,-139.3],[485.4,-132.7],[486.8,-129.3],[484,-128.2],[489.7,-113.8],[509.3,-121.5]],35],[[[448.4,-86.3],[432.2,-80],[435.4,-72],[433.1,-71.1],[434,-68.8],[452.4,-75.9]],7],[[[561.7,-183.5],[520.5,-167.7],[533.8,-133.3],[575,-149.1]],133],[[[471,-132],[452.7,-124.8],[460.8,-104.3],[479.2,-111.6]],21.6],[[[464.2,-148.7],[450.7,-143.3],[456.9,-128],[470.4,-133.3]],46],[[[446.9,-142.9],[433.4,-137.5],[439.5,-122.1],[453,-127.5]],39],[[[428.2,-135.7],[406.6,-127.1],[416.1,-103.4],[437.7,-112]],61.2],[[[-606.1,-342.7],[-609.5,-334],[-586.4,-324.9],[-588.3,-320.1],[-581.7,-317.5],[-578.6,-325.1],[-534.8,-341],[-537.8,-349.2],[-550.7,-344.5],[-553.4,-351.8],[-555.5,-351.1],[-554.2,-347.5],[-556.9,-346.6],[-555.5,-342.8],[-568.2,-338.2],[-569.1,-340.6],[-575.1,-338.5],[-576,-341],[-580.9,-339.1],[-579.9,-336.3],[-583,-335.1],[-588.2,-337.2],[-586.3,-342],[-594.2,-345.1],[-596.6,-339]],83],[[[-609.8,-400.5],[-613.8,-390],[-580.5,-377.5],[-572.5,-398.6],[-579,-401.1],[-583,-390.5]],97],[[[-569.3,-406.8],[-566.8,-398.8],[-543.6,-406],[-545.6,-412.5],[-550.6,-411],[-552.9,-418.1],[-558.9,-416.3],[-557.1,-410.6]],69],[[[-495.4,-458],[-498.9,-449.9],[-466.8,-436.4],[-472.3,-423.5],[-460.9,-418.8],[-459.9,-421.2],[-447.7,-416.1],[-431.3,-454.8],[-448.7,-462.1],[-452,-454.4],[-445.3,-451.7],[-450.6,-439.2]],86],[[[-376,-504.5],[-368,-500.7],[-382.8,-469.4],[-370.1,-463.4],[-375.4,-452.3],[-377.8,-453.4],[-383.4,-441.5],[-421.6,-459.4],[-413.5,-476.4],[-406,-472.9],[-409.1,-466.4],[-396.7,-460.7]],86],[[[-233.7,576.2],[-239.6,589.3],[-236.6,590.6],[-246.1,611.8],[-258.4,615.4],[-256.1,623.4],[-253.1,622.5],[-241.1,627.8],[-220.8,581.9]],95],[[[-278.9,545.3],[-283.5,556.3],[-241.7,573.7],[-233.7,554.5],[-242.9,550.7],[-246.4,558.9]],77],[[[-206.2,527.3],[-202.8,538.4],[-194.3,541.8],[-197.4,549.5],[-200.6,557.3],[-206.3,555],[-209.3,562.6],[-192.5,569.4],[-180.5,539.8],[-194.4,534.2],[-197.3,524.6]],97],[[[-189.4,585.6],[-192.8,594.8],[-181.3,599],[-179.5,594.2],[-175.6,595.7],[-171.6,605.8],[-163.9,602.8],[-167.9,592.3],[-165.1,584.8],[-176.2,580.7],[-179.5,589.3]],71],[[[-175.8,627.8],[-165.1,655.6],[-142.6,647.7],[-122.4,640.5],[-133.8,612.3]],21.6],[[[-215,642.2],[-211.2,652.3],[-193.9,645.9],[-197,637.4],[-199.4,636.4]],7],[[[-99,554.9],[-104.3,562.5],[-97.1,567.5],[-98.6,569.6],[-84.3,579.5],[-61.5,547.1],[-47,541.6],[-49.4,535.6],[-58.3,539],[-60.9,532.3],[-66.6,534.5],[-65.7,537],[-79.6,557],[-81.9,555.5],[-87.2,563]],89],[[[-74.3,496.6],[-85.2,507.8],[-80.4,524.1],[-91,527.7],[-95.3,510.9],[-132.8,496.6],[-130.4,488.8],[-123.2,491.1],[-122.3,488.3],[-119.3,489.2],[-118.3,485.9],[-113.3,487.5],[-115.2,493.2],[-91.3,502.3],[-81.5,490.4]],97],[[[-12.3,563.6],[-9,572],[-11.9,578.2],[-14.2,577.5],[-18.9,588.2],[-3.7,594.9],[-4.9,597.5],[2.7,600.8],[8.6,587.5],[30.2,579.2],[26.8,570.2],[22.9,571.7],[21,567],[16.7,568.6],[15.4,565.2],[9.1,567.6],[11.5,573.6],[8.2,574.9],[9.1,577.2],[5.3,578.7],[6.3,581.2],[4.4,582.5],[1.6,581],[-.1,584.2],[-4.6,581.7],[1.1,571.3],[-2.8,559.6]],97],[[[-34.8,507.7],[-31.1,519.2],[-37.2,532.7],[-8.6,545.5],[-2.4,531.9],[7.2,527.5],[2.6,517.4],[-8,522.3],[-5.6,527.6],[-9.9,525.5],[-13.2,532.1],[-18.6,529.5],[-14.8,521.6],[-22.6,517.9],[-26.6,505.1]],104],[[[-62.8,467.8],[-58.3,478.3],[-62.2,488.7],[-42.6,496],[-41,491.6],[-28.6,496.2],[-23.1,481.5],[-8.6,475.9],[-12.2,466.7],[-14.5,467.6],[-16.3,463.2],[-19.6,464.4],[-20.9,460.9],[-27.2,463.4],[-24.7,469.8],[-29.3,473],[-29.4,475.5],[-26.6,479.6],[-32.6,477.6],[-34.6,483.7],[-50.5,478.2],[-49.5,475.1],[-54.2,464.1]],97],[[[-95,612],[-88.3,628.4],[-86.4,629.3],[-74.9,625],[-59.6,630.1],[-42.6,623.7],[-53.3,596.8]],18],[[[-42.3,595],[-30.6,621.3],[-27.2,619.8],[-23.5,613.6],[-21.5,606.1],[-24,597.7],[-31.4,591.2],[-33.2,593.2],[-36.3,594.6],[-37.2,592.7]],21.6],[[[-138.3,382.3],[-135.5,379.9],[-133.6,376.7],[-132.8,373],[-133.3,369.3],[-134.9,365.9],[-137.6,363.2],[-140.9,361.6],[-144.7,361.1],[-148.4,361.8],[-150.7,363.1],[-151.7,363.7],[-154.2,366.6],[-155.6,370.2],[-155.8,374],[-154.7,377.7],[-152.4,380.8],[-149.3,382.9],[-145.6,384],[-141.8,383.8]],70],[[[-417.5,200.9],[-393.5,262.9],[-377.2,256.7],[-371.2,272.2],[-321.5,253.1],[-351.4,175.6]],53.2],[[[-365.1,423],[-348.4,466.4],[-351.4,467.7],[-349.6,471.9],[-372,481.7],[-373.5,478.2],[-375.5,479.1],[-392.2,433.8]],34.2],[[[-323.9,164],[-321.3,172],[-318,175],[-319.1,178.6],[-305.6,213.5],[-277.9,202.9],[-293.6,162.2],[-298.8,159.4],[-310.1,163.6],[-315.8,161.4]],60.8],[[[141.9,287.7],[151.5,313.3],[182.6,301.8],[172.9,276.1]],90],[[[171.9,314.2],[180.5,339.7],[202.4,332.3],[211.4,329.4],[202.8,303.8]],90],[[[164.5,364.6],[173.2,385.4],[198.6,376.1],[190.4,355.3]],54],[[[220.2,504],[226.8,522.3],[283.5,501.1],[274.1,474.2],[258.2,480.2],[261.4,488.5]],120],[[[224.5,485.9],[229.3,497.4],[253.9,487.9],[249.1,476.3]],56],[[[217.8,472.2],[220.8,479.7],[236.4,473.5],[239.5,477.2],[253.1,471.8],[249.9,463.9],[244,466.3],[242.4,462.4]],21.6],[[[-411.6,524.7],[-399.7,560.7],[-347,540.7],[-353.8,520],[-361.5,522.6],[-366.9,508.7]],57],[[[-112.4,301.4],[-80.8,385],[-64.6,379.3],[-97,295.9]],64],[[[-70.4,391.1],[-65,404.6],[-75.7,408.9],[-72.1,418],[-45.4,407.4],[-54.5,384.8]],61],[[[-274.7,282.1],[-265.3,304.7],[-245.4,298.1],[-255.4,275.2]],21.6],[[[-280.1,268.7],[-275.5,280.9],[-255.9,273.5],[-260.5,261.3]],28.8],[[[274.1,534.8],[290.7,578.5],[309.7,571.3],[293.2,527.6]],51],[[[378.8,2.4],[374.8,-7.5],[381.9,-10.8],[379,-18.8],[362,-12.2],[363.1,-8.2],[358.6,-7],[364.8,8.3]],52],[[[413.6,-29.9],[425.3,-34.2],[427.9,-27.2],[416.2,-22.9]],10.5],[[[389.2,-19.1],[402.5,-23.8],[404.9,-16.9],[410.4,-18.8],[413.9,-9.6],[395.6,-2.8],[394.5,-6.1],[386.6,-2.8],[383.1,-12.2],[390.4,-15.3]],14.4],[[[449.7,-20.3],[472.9,-28.9],[478.5,-14],[455.3,-5.4]],14.4],[[[490.5,-17.4],[511.2,-25.5],[519.8,-3.4],[499.1,4.6]],47],[[[455.9,-3.2],[477.6,-10.4],[487.8,16.1],[474.8,20.6],[475.2,21.7],[465.4,25.3],[460.4,12],[461.3,11.7]],49.4],[[[374.5,31.7],[383.5,55.2],[402.6,48.1],[402.1,46.8],[407.2,44.4],[398.6,21.7]],38],[[[429.3,1.7],[440,-2.1],[447.6,20.6],[437.4,24.2]],46],[[[450.4,28.2],[422.7,38.6],[419.1,28.9],[435,23],[436,26.3],[448.1,22]],25.2],[[[466.9,-47.2],[490,-56.4],[502.7,-24.6],[479.6,-15.4]],40],[[[523.6,-26.9],[566.9,-43],[574.6,-19.6],[532.3,-4.9]],47],[[[407.5,554.8],[399,532.1],[482.9,500.4],[491.9,523.2]],49.4],[[[478.2,535],[494.3,529.2],[525.6,608.1],[509.3,614.4]],38],[[[490.1,501.9],[521.7,489.7],[537.3,530.2],[505.4,542.2]],57],[[[426,477.6],[465.5,462.4],[473.7,483.7],[433.8,498.6]],38],[[[548.8,486.8],[559.5,482.4],[573.4,518.1],[562.5,522.2]],21.6],[[[530.6,442.5],[534.3,433.9],[550.4,428.1],[553.4,435.8],[550.1,437],[552.5,444.3],[544,447.7],[543.8,447.1],[533.6,450.9]],18],[[[535.8,452.2],[545.1,448.6],[549.9,460.4],[540.4,464.1]],7],[[[547,449],[558,445.2],[560.8,453.4],[549.9,457.2]],7],[[[543.8,466.8],[550.3,464.5],[555,478],[548.1,480.3]],7],[[[552,463.4],[563.1,459.3],[565.6,466],[563.6,466.9],[564,467.9],[555,471.3]],14],[[[435.8,427.1],[461.3,418],[466.9,432.2],[441.1,441.6]],38],[[[466.1,416.1],[472.1,431.1],[496.4,422.5],[498.1,417.8],[493.5,406.5]],42],[[[360.9,448.9],[383.1,440.9],[391.1,463.4],[369.4,471.2]],21.6],[[[379.3,495.3],[390.2,491.5],[398.3,512.6],[408.6,508.6],[400.9,488.2],[407.4,485.6],[409.4,490.5],[415.6,488.2],[413.5,482.5],[421.9,479.6],[434.2,511.7],[391.4,527.9]],49.4],[[[473.3,463.4],[487.8,457.7],[493,471.8],[481.9,475.9],[481.4,473.5],[477.9,474.8]],14],[[[493.1,465.5],[499.3,481.3],[505.1,479.2],[508.5,488.4],[518.9,484.3],[516.7,478.8],[519.7,477.9],[512.1,457.7],[510.3,456.3],[508.6,456.8],[508.2,455.4],[505.6,452.3],[504,451.2],[502.3,450.8],[500.1,451.2],[497.8,452.7],[496.6,456.5],[497,458.5],[499,463.3]],40],[[[387,451.7],[400.1,447.2],[404.2,459],[391.2,463.4]],7],[[[510.4,399.2],[515.8,412.5],[523.2,409.8],[527.2,396.9],[517.6,392]],10.5],[[[490,337],[503,332.4],[507.7,345.6],[512.6,343.9],[515.1,350.7],[497.2,357]],14.4],[[[467.2,277.5],[491.7,271.7],[521.7,260.1],[524.1,267.3],[513.7,274.2],[499.3,286.2],[489.4,289.8],[474.2,294.6]],53.2],[[[507.7,283.1],[515.1,276.6],[518.7,274],[525.1,284.1],[506.6,325.9],[498.9,329.4],[492.4,316.2],[500,300.7]],34.2],[[[489.4,289.8],[500,300.7],[507.7,283.1],[515.1,276.6],[513.7,274.2],[499.3,286.2]],7],[[[363,582.5],[380.4,576],[406.1,644.3],[388.6,650.8]],47],[[[337.2,527.3],[342.3,540.8],[364.6,532.5],[359.6,519]],59],[[[317.2,516.2],[331,510.7],[336.4,524.2],[322.6,529.7]],35],[[[286,460.3],[305.8,452.8],[317.7,484.1],[297.9,491.6]],44],[[[324.9,446.1],[338.1,480.8],[355.4,473.7],[342.4,439.4]],38],[[[314.7,468.9],[329.6,463.5],[336.3,481.8],[321.4,487.1]],40],[[[566.6,422.5],[570,431],[560.3,434.6],[557.1,426.2]],14],[[[545,399.1],[560.7,393.7],[563.5,401.9],[547.8,407.3]],14],[[[565.4,450.9],[577.2,446.4],[581.3,457.1],[569.4,461.6]],14],[[[560.5,438],[572.2,433.6],[575.1,441.5],[563.4,445.8]],10.5],[[[272.6,227.6],[284.3,258.1],[320.6,243.4],[330.7,240.6],[321.7,216.3],[307.8,224],[303.4,213.4]],57],[[[-191.2,48.3],[-186.2,46.4],[-188.5,40.3],[-190.8,41.1],[-193.4,42.1]],17.5],[[[128.1,476.2],[141.2,507.7],[158.8,500.4],[145.8,468.9]],56],[[[-133.1,-482.9],[-111.3,-491.3],[-105.6,-476.4],[-127.1,-468]],25.2],[[[-117.6,-465.3],[-108,-439.6],[-93,-445.5],[-102.9,-470.9]],21.6],[[[-82.6,-443.2],[-77.4,-430.7],[-67.2,-439.1],[-70.9,-448]],14],[[[-71.4,-452.2],[-66.9,-443.6],[-56.8,-455.8],[-58.5,-458.9]],10.5],[[[-91,-462],[-86.2,-449.7],[-74.2,-454.3],[-79,-466.6]],10.5],[[[-96.4,-478.9],[-91.6,-466.6],[-79.6,-471.3],[-84.4,-483.6]],7],[[[-82.7,-485.1],[-77.8,-472.8],[-65.8,-477.5],[-70.7,-489.8]],14],[[[-77.1,-470.4],[-72.3,-458],[-60.3,-462.7],[-65.1,-475]],7],[[[-103.9,-497.8],[-99.1,-485.4],[-87.1,-490.1],[-91.9,-502.4]],10.5],[[[-87.6,-504.4],[-82.6,-491.4],[-70.6,-496.1],[-75.6,-508.7]],14],[[[-60.1,-475.2],[-54.3,-463.5],[-44.9,-475.3],[-48.2,-482]],14],[[[-66.1,-492.1],[-61.2,-479.1],[-49.1,-483.7],[-54.1,-496.3]],14],[[[-71.7,-506.4],[-66.7,-493.5],[-54.7,-498.1],[-59.7,-510.7]],14],[[[-112.3,-524.1],[-103.6,-501.1],[-62.9,-516.4],[-66.1,-524.8],[-91.3,-515.4],[-96.8,-530]],45.6],[[[-95.2,-536.3],[-91.5,-525.8],[-69.4,-533.7],[-73.1,-544.2]],21.6],[[[-88,-553.4],[-83.5,-542.4],[-72.5,-546.1],[-77.6,-557.4]],14],[[[-98.1,-546.8],[-94.4,-538],[-84.6,-541.5],[-88.9,-550]],7],[[[-117.5,-543.9],[-119.2,-540.5],[-114.2,-527.2],[-107.1,-529],[-97.4,-539.6],[-102,-549.6]],14.4],[[[-51.8,-517.7],[-32.4,-525.3],[-29.4,-517.8],[-48.8,-510.1]],14],[[[-59.5,-532.5],[-49.1,-536.3],[-45.9,-527.8],[-56.3,-523.8]],14],[[[-45.3,-537.8],[-32.5,-542.8],[-29,-533.8],[-41.8,-528.8]],10.5],[[[-18.6,-533.4],[-7,-538.8],[-6.4,-533.9],[-15.1,-521]],17.5],[[[-31.3,-525.7],[-24.8,-510.4],[-16.9,-522],[-19.9,-530.7]],7],[[[-1.2,-522.7],[8.8,-516.5],[0,-502.5],[-9.9,-508.7]],14],[[[-16.2,-499.7],[-7,-493.3],[-13,-484.6],[-22.3,-491.1]],10.5],[[[-22.9,-486.2],[-13.9,-479.8],[-22.8,-467.3],[-26.7,-470.1],[-24,-473.9],[-29,-477.5]],14],[[[-36.6,-469.4],[-26.9,-463.4],[-35.1,-450.5],[-44.7,-456.5]],17.5],[[[-49,-448.9],[-39.4,-442.8],[-51.8,-425.4],[-60.5,-431.6]],28.8],[[[-36,-442.6],[-28.2,-438],[-34.3,-427.8],[-41.1,-423.8],[-44.3,-429]],17.5],[[[-21.1,-458.8],[-29.7,-447.2],[-23.7,-442.7],[-15,-454.3]],17.5],[[[-11.9,-478.8],[-20.5,-467.3],[-10.6,-460],[-2,-471.5]],10.5],[[[14.6,-513.6],[-5.5,-484.3],[2.1,-478.8],[22.2,-508]],14.4],[[[30.3,-504.4],[41.6,-496.5],[35.5,-487.9],[24.2,-495.7]],10.5],[[[14.6,-484.3],[26.2,-476.5],[18.5,-465.2],[6.9,-473]],7],[[[4.7,-467.7],[16.3,-459.9],[8.6,-448.6],[-2.9,-456.4]],14],[[[-7.1,-451.1],[4.2,-443.2],[-4,-431.7],[-15.2,-439.7]],14],[[[-18.2,-434.8],[-6.3,-428],[-10.4,-422.3],[-14,-419.9],[-25.1,-420.9],[-26.3,-423.5]],7],[[[-59.5,-399.1],[-51.5,-377.7],[-25,-387.6],[-28.5,-396.8],[-47.6,-389.7],[-52.2,-401.8]],18],[[[-45.5,-414.3],[-50.8,-412.4],[-46,-398.7],[-34.7,-402.7],[-38.9,-414.6],[-44.9,-412.5]],17.5],[[[-70.2,-412],[-66.3,-401.1],[-56,-404.7],[-60.1,-415.4]],17.5],[[[-17.2,-384.1],[-12.7,-372.2],[1.5,-377.5],[-3.1,-389.5]],7],[[[-23.9,-407.4],[-17.5,-390.7],[-6.5,-394.8],[-11.9,-408.8]],17.5],[[[76.6,-441.9],[80.4,-430.9],[93,-435.2],[89.2,-446.2]],7],[[[61.4,-435.4],[65.2,-424.3],[77.8,-428.7],[74,-439.7]],7],[[[66.4,-420.5],[70.6,-408.7],[83.9,-413.4],[79.6,-425.2]],17.5],[[[82,-425.7],[85.8,-414.6],[98.4,-419],[94.6,-430]],17.5],[[[27,-424.3],[30,-416.2],[44.3,-421.6],[41.3,-429.7]],7],[[[.4,-395.4],[3.6,-387.7],[20.7,-391],[16.7,-402]],7],[[[68.9,-395.8],[74.2,-381.4],[91.3,-387.6],[86,-402]],14.4],[[[88.6,-403.5],[92.5,-392.4],[105.1,-396.8],[101.3,-407.8]],7],[[[36.7,-460.5],[40.9,-450.9],[49.4,-454.6],[50.9,-451.1],[57.7,-454.1],[52,-467.1]],14],[[[56.1,-467.6],[59.2,-461],[65.5,-463.8],[67.3,-459.8],[74,-462.9],[69.1,-473.5]],17.5],[[[43.2,-477.1],[33.4,-470.8],[37,-465.1],[52.8,-472.1],[50.6,-475.8],[52.3,-477.5],[60.2,-481.8],[51.1,-489.2],[48.4,-489.4],[43.3,-482.5],[46,-478.6]],25.2],[[[71.7,-477.7],[75.5,-466.6],[88.2,-471],[84.3,-482]],17.5],[[[87.5,-483.7],[91.3,-472.7],[104,-477],[99.1,-488.5]],14],[[[92,-470.5],[95.9,-459.5],[108.2,-463.9],[104.3,-474.8]],7],[[[106.5,-475.7],[110.4,-465.6],[123.6,-470.7],[119.7,-480.8]],10.5],[[[122.1,-482.1],[126,-472],[139.2,-477.1],[135.3,-487.2]],7],[[[101.8,-488.7],[105.7,-478.6],[118.9,-483.7],[115,-493.8]],17.5],[[[117.5,-495.7],[121.5,-485.6],[134.7,-490.7],[130.7,-500.8]],17.5],[[[131.9,-501.2],[135.9,-491.1],[149,-496.2],[145.1,-506.3]],14],[[[54.4,-502.4],[63.9,-495.4],[71,-505],[61.5,-512]],17.5],[[[66.6,-514.1],[75.9,-507.3],[82.8,-516.7],[73.4,-523.5]],10.5],[[[80.2,-530.2],[92.3,-522.5],[91.1,-520.1],[94.6,-516.9],[101.1,-525.5],[85.1,-537.5]],14],[[[80.8,-504.1],[90.2,-497.3],[97,-506.7],[87.7,-513.5]],7],[[[63.8,-490.9],[70.8,-486.8],[84,-495.7],[73.1,-503.9]],10.5],[[[103.1,-517.7],[103.6,-515.5],[101.4,-514.9],[102.2,-513.1],[100.3,-511.8],[99.8,-507.2],[103.2,-499.5],[110.3,-502.1],[118.4,-506],[115.8,-512.9],[113.9,-512.4],[112.8,-515.3],[111.2,-514.8],[110,-517.6],[107.6,-517.2],[107.1,-519.1]],21.6],[[[124.9,-527.5],[117.5,-516.7],[128.2,-509.5],[135.5,-520.3]],10.5],[[[93.2,-550],[85.9,-539.3],[102.2,-528.3],[109.1,-537.9]],18],[[[113.3,-535.8],[105.8,-525.4],[113.8,-519.7],[121.3,-530.1]],14],[[[136.9,-546],[129.4,-534.9],[136.4,-530.2],[143.9,-541.3]],14],[[[127.3,-554.7],[122,-547.3],[130.7,-541],[136,-548.4]],17.5],[[[110.1,-560.1],[104.5,-552.3],[114.8,-545.1],[120.3,-552.9]],17.5],[[[142.9,-577.2],[131.5,-561.3],[139.1,-555.5],[151,-571.1]],7],[[[118.2,-573.7],[112.7,-565.9],[124.3,-556.9],[129.6,-564.4]],10.5],[[[126.4,-588.8],[117.2,-576.8],[128.9,-567.6],[138.1,-579.6]],28.8],[[[132,-608.1],[126.5,-600.2],[137.9,-592.7],[142.6,-600.4]],10.5],[[[144.9,-597.9],[139.4,-590],[149.5,-582.8],[155,-590.3]],10.5],[[[156.8,-589.2],[151.2,-581.4],[160.7,-574.5],[166.1,-581.9]],7],[[[142.6,-623.3],[152.6,-616.1],[145.3,-604.3],[141.3,-607.4],[144.2,-611.5],[138.6,-613.8],[137.1,-616.7]],7],[[[155.2,-613.3],[164.8,-606.3],[160.5,-600.5],[150.9,-607.5]],7],[[[167.2,-605.2],[161.7,-597.3],[171.8,-590],[177.3,-597.5]],14],[[[170.6,-576.6],[163.4,-566],[172.7,-559.7],[179.9,-570.3]],14],[[[184,-593.3],[182,-590.5],[180.8,-590.8],[176.5,-584.5],[176.7,-583.2],[173.9,-579.5],[182.6,-573.1],[192.8,-586.8]],10.5],[[[143.4,-468.8],[154.8,-473.8],[157.9,-466.8],[146.4,-461.9]],10.5],[[[127.3,-461.8],[130,-455.5],[138,-458.9],[139.1,-456.2],[145.1,-458.7],[141.3,-467.7]],10.5],[[[112.2,-456],[116.1,-445.9],[129.3,-451],[125.3,-461.1]],14],[[[98.2,-450.9],[102,-440.8],[112.2,-444.6],[108.4,-454.7]],10.5],[[[102.2,-432.8],[106.1,-421.9],[118.4,-426.3],[114.5,-437.2]],10.5],[[[135.8,-446.6],[139.7,-435.7],[152,-440],[148.1,-451]],14],[[[150.3,-452.5],[154.5,-442.4],[164.3,-446.4],[165,-449.8],[161.9,-457.3]],7],[[[117.7,-439],[133.6,-445],[136.2,-437.9],[120.3,-432]],17.5],[[[127.2,-418.2],[131.6,-408],[145.5,-413.9],[142,-422],[132.1,-417.9],[131.3,-419.9]],7],[[[144.3,-423.3],[147.5,-415.8],[158.5,-420.3],[155.4,-427.9]],7],[[[126.6,-416.9],[128.7,-411],[114.1,-405.8],[112,-411.7]],7],[[[131.5,-404.9],[133.6,-399],[119,-393.8],[116.9,-399.7]],7],[[[122.7,-388.7],[125.9,-379.8],[132.3,-382],[130.7,-386.5],[137.2,-388.7],[135.6,-393.3]],14],[[[134.5,-405.1],[137.1,-398.8],[139.2,-399.6],[139.7,-398.3],[137.6,-397.5],[141.4,-388.1],[145.6,-389.8],[146,-391.4],[142.3,-400.4],[145.7,-401.8],[146.9,-398.9],[150,-400.1],[146.2,-409.2],[144.2,-408.4],[143.6,-409.8],[139.7,-408.2],[140.8,-405.4],[138.6,-404.5],[137.9,-406.4]],10.5],[[[298.2,-379.9],[301.7,-371.5],[315.9,-377.3],[312.3,-385.8]],27],[[[318.2,-376],[321.7,-367.5],[335.9,-373.4],[332.3,-381.8]],27],[[[352.5,-382],[347.3,-395.4],[335.5,-390.9],[340.7,-377.5]],7],[[[369.1,-396.8],[365.1,-406.2],[352.1,-400.7],[356.1,-391.3]],10.5],[[[353.3,-373.3],[357.2,-363.7],[367.7,-367.9],[363.9,-377.5]],14],[[[373.6,-407.3],[380.5,-390.4],[392,-395],[385.2,-412]],21.6],[[[388.2,-412.3],[391.6,-404.4],[404.8,-409.9],[401.5,-417.8]],10.5],[[[395.2,-400.1],[398.6,-392.1],[411.8,-397.7],[408.4,-405.6]],7],[[[399.6,-387.5],[403,-379.6],[416.2,-385.2],[412.8,-393.1]],10.5],[[[404.5,-375.4],[409,-364.8],[421.7,-370.1],[417.3,-380.7]],14],[[[389.5,-368.8],[393.9,-358.3],[406.6,-363.5],[402.2,-374.1]],7],[[[383.2,-386.8],[387.6,-376.2],[400.4,-381.5],[395.9,-392]],10.5],[[[422.6,-428.5],[426.7,-417.6],[434.9,-420.6],[430.8,-431.5]],7],[[[407.8,-423.2],[410,-423.9],[411.2,-425.3],[420,-428.2],[423.1,-418.6],[410.7,-414.5]],10.5],[[[412.9,-408.8],[416.6,-399.1],[428.2,-403.5],[424.5,-413.2]],17.5],[[[419.5,-392.8],[423.2,-383.1],[434.7,-387.5],[431.1,-397.2]],10.5],[[[426,-378.6],[429.7,-369],[441.3,-373.4],[437.6,-383]],10.5],[[[412,-357.7],[416.7,-344.9],[433,-351.2],[428,-364.2]],21.6],[[[448.8,-360.5],[468.7,-368.2],[471.3,-361.5],[451.4,-353.9]],17.5],[[[445.3,-369.6],[465.2,-377.2],[467.8,-370.6],[447.9,-362.9]],10.5],[[[449.2,-385.8],[452.7,-377.2],[463.3,-381.5],[459.8,-390.2]],14],[[[438.5,-383],[442.5,-372.9],[451.5,-376.5],[447.5,-386.5]],7],[[[432.1,-397.6],[435.8,-387.9],[444.6,-390.9],[440.6,-400.2]],14],[[[442.2,-402.6],[445.9,-393],[456.2,-397.4],[452.7,-406]],17.5],[[[465,-396.8],[484.9,-404.5],[487.5,-397.8],[467.6,-390.2]],17.5],[[[455.8,-422.4],[475.6,-430.1],[478.2,-423.4],[458.4,-415.8]],14],[[[470.4,-446.6],[474.4,-437.3],[460.6,-431.3],[456.6,-440.6]],17.5],[[[436.1,-433.6],[440,-424.8],[450.6,-429.4],[446.7,-438.2]],17.5],[[[470.5,-382.8],[490.4,-390.5],[493,-383.8],[473.1,-376.1]],14],[[[477.5,-373.4],[481.4,-362.7],[488.9,-365.4],[485.2,-375.9],[480.1,-374.1],[479,-375.6]],17.5],[[[488.1,-376.2],[492,-366.2],[498.8,-368.8],[494.9,-378.8]],14],[[[484.1,-357.5],[488.7,-345.4],[505.6,-351.8],[501,-363.9]],18],[[[511.7,-364.7],[516.7,-349.5],[531.6,-354.3],[526.6,-369.6]],14.4],[[[504.1,-382.6],[510.1,-371.6],[525.7,-377.2],[521.7,-386.4]],7],[[[530.2,-428.3],[537.9,-420.7],[549,-431.8],[541.3,-439.4]],17.5],[[[546.5,-439.8],[550.3,-429.9],[561.5,-434.1],[557.6,-443.8]],10.5],[[[561.6,-444.2],[565.5,-434.3],[576.6,-438.6],[572.8,-448.2]],14],[[[546.4,-417.9],[565.2,-406.2],[574.5,-410.5],[566.9,-427.2]],25.2],[[[479.3,-467.2],[477.2,-457.3],[489.8,-454.7],[491.8,-464.6]],17.5],[[[505.6,-471.1],[494.6,-465.5],[497.2,-458.7],[502.4,-460.4],[507.9,-469.1]],17.5],[[[509.8,-468.4],[509.9,-472.7],[511.7,-473.8],[521.9,-474],[521.9,-466.2]],10.5],[[[523.9,-473.8],[524,-464.8],[531.6,-464.7],[532.2,-473.7]],17.5],[[[507.9,-463.5],[504.5,-456.7],[511.2,-450.7],[513.4,-451.6],[514.5,-450.6],[518.1,-452],[520.1,-460.8]],14],[[[489.7,-451.5],[493.2,-443.4],[504.9,-448.3],[501.4,-456.4]],10.5],[[[477.4,-451.5],[481,-453.2],[486.9,-451.6],[491,-442.6],[482.1,-439.6]],7],[[[521.7,-458.4],[521.7,-446.2],[526.5,-441.8],[532.2,-441.8],[532.1,-458.5]],14],[[[485.4,-430.9],[488.6,-422.6],[505.3,-428.9],[502.1,-437.3]],7],[[[489.3,-420],[492.5,-411.6],[509.2,-417.9],[506,-426.3]],7],[[[285.6,-551],[290,-539.4],[300.9,-543.5],[296.5,-555.1]],14],[[[300.6,-549.4],[304.9,-538.5],[312.9,-541.7],[308.5,-552.5]],14],[[[291.6,-534.2],[295.9,-523.6],[306.6,-527.8],[302.4,-538.5]],14],[[[265.9,-548.3],[270.1,-537.7],[280.9,-541.9],[276.6,-552.6]],10.5],[[[270.7,-535.3],[275,-524.6],[285.7,-528.8],[281.5,-539.5]],14],[[[275.9,-521.3],[280.2,-510.6],[290.9,-514.9],[286.7,-525.6]],10.5],[[[260.2,-544.9],[265.4,-533.8],[262.2,-528.7],[264.3,-523.9],[267.8,-525.4],[274.1,-510.7],[267.7,-508],[265.1,-514],[261.3,-513.8],[253.6,-534.7],[255.4,-535.4],[254.3,-538.3],[258.8,-544.2]],14.4],[[[265.3,-500.5],[269.5,-490],[284.8,-496.1],[280.7,-506.5]],17.5],[[[269,-485],[272.3,-476.9],[281.6,-480.6],[278.4,-488.7]],17.5],[[[279.6,-489.4],[282.8,-481.3],[292.1,-485],[288.9,-493.1]],7],[[[283.2,-506.6],[287.4,-496.6],[305.1,-503.9],[300.9,-513.9]],17.5],[[[291.4,-492.3],[295.5,-482.2],[313.3,-489.5],[309.1,-499.6]],10.5],[[[306,-519.7],[317.8,-490.7],[330.8,-496],[319.1,-524.9]],14.4],[[[348.6,-506.1],[352.9,-495.4],[363.6,-499.7],[359.4,-510.4]],17.5],[[[361.5,-514],[366,-502.5],[372.4,-505],[382.6,-514.7],[380,-521.1]],10.5],[[[336.7,-517.1],[355.6,-524.4],[359.6,-514.1],[340.7,-506.8]],25.2],[[[330.1,-534],[349,-541.3],[353,-531],[334.2,-523.7]],18],[[[324.6,-546.5],[345.7,-554.6],[348.6,-547.1],[327.5,-539]],7],[[[318.1,-558.3],[337,-565],[339.7,-557.6],[320.7,-550.9]],7],[[[341.2,-563.6],[344.5,-556.6],[358.6,-561.8],[356,-567.4]],17.5],[[[348.2,-552.9],[355,-536.4],[361.2,-538.9],[356.9,-549.4],[364,-552.3],[369,-539.9],[373.1,-543.3],[366.2,-560.2]],28.8],[[[316.1,-480.3],[320.3,-470.2],[338,-477.5],[333.8,-487.5]],10.5],[[[297,-471.4],[301.2,-461.3],[318.9,-468.6],[314.7,-478.7]],10.5],[[[277.8,-462.7],[282,-452.6],[299.7,-459.9],[295.5,-469.9]],17.5],[[[302.2,-450],[306.4,-440],[327.4,-448.3],[324,-459.6]],21.6],[[[326.7,-463],[331.4,-449.4],[345.5,-454.3],[340.8,-467.9]],17.5],[[[313.3,-423.1],[322.8,-399.7],[331,-403.1],[321.5,-426.4]],18],[[[326.5,-433.8],[330.5,-424.1],[341.6,-428.5],[337.7,-438.2]],17.5],[[[339.5,-439],[343.5,-429.3],[354.6,-433.7],[350.7,-443.4]],17.5],[[[343.8,-423.5],[347.7,-413.8],[358.9,-418.2],[355,-428]],14],[[[348.3,-487.8],[351.8,-478.9],[367.6,-485],[366.5,-494.8]],14],[[[353.1,-476.4],[356.6,-467.3],[374.9,-474.3],[371.4,-483.4]],17.5],[[[359.1,-462],[362.6,-452.9],[380.9,-459.8],[377.4,-469]],7],[[[374.1,-481.4],[377.6,-472.2],[395.9,-479.2],[392.4,-488.3]],17.5],[[[381.2,-468.7],[387.3,-453.6],[401,-465.5],[397.5,-474.6]],21.6],[[[369.2,-494.5],[373.2,-484.1],[390,-490.6],[390.6,-493.3],[380.1,-498.7]],10.5],[[[361.4,-443.8],[368.2,-427.5],[376.4,-423.7],[389.9,-429.3],[380.6,-451.7]],21.6],[[[390.6,-444.2],[393.3,-436.9],[403.6,-440.7],[402.6,-443.4],[409.5,-445.9],[406.9,-452.9],[395.6,-448.7],[396.4,-446.4]],10.5],[[[399.1,-502.3],[406.3,-483.3],[413.9,-486.1],[406.6,-505.1]],10.5],[[[414.2,-498.6],[425.5,-499.8],[426.2,-493.1],[414.9,-491.9]],7],[[[413,-507.5],[427.2,-509.6],[428.3,-504.5],[413.7,-500.8]],14],[[[429.9,-511.1],[438.1,-512.8],[439.9,-507.1],[431.5,-505.2]],17.5],[[[440.8,-511],[450.2,-514],[453.1,-504.7],[443.6,-501.8]],7],[[[452.3,-514.3],[461.8,-517.3],[464.6,-508],[455.2,-505.1]],17.5],[[[466,-517.6],[475.4,-520.5],[478.2,-511.3],[468.8,-508.4]],7],[[[471.9,-499.2],[461.3,-497.8],[459.1,-489.4],[465.1,-480.3],[470.5,-481.3],[475.7,-495.1]],17.5],[[[452.6,-490.3],[457,-491.4],[458.6,-485.4],[453.3,-484],[454.3,-480],[444.3,-477.4],[442.7,-483.5],[445.9,-484.3],[444.3,-490.2],[452.1,-492.3]],17.5],[[[437.2,-461.4],[441.5,-451.4],[456.4,-457.8],[452.1,-467.8]],14],[[[425.1,-479.6],[430.7,-467.5],[436.8,-470.3],[431.2,-482.4]],10.5],[[[418.3,-456.7],[422.7,-446.7],[437.6,-453.1],[433.3,-463.1]],17.5],[[[407.9,-474.3],[412.3,-464.3],[427.2,-470.7],[422.9,-480.7]],10.5],[[[484.2,-491.4],[482.2,-480.7],[498.2,-477.8],[500.2,-488.5]],17.5],[[[492.9,-504.5],[493.4,-491.2],[512.3,-491.9],[511.8,-505.2]],25.2],[[[490.2,-518.5],[490.4,-509.6],[505.3,-509.9],[505.4,-506.8],[512.5,-506.9],[512.2,-519]],7],[[[494.7,-525.8],[511,-532.2],[511.7,-524.3],[510.5,-521.4],[508.9,-520.1],[505.6,-520.5],[502.2,-522.5],[497.6,-522.7]],10.5],[[[514.2,-532.3],[513.1,-529.2],[515.5,-525.6],[519.1,-525],[528.8,-529.4],[530.6,-533.9],[530,-537.8],[528.4,-539.5]],17.5],[[[507.8,-489.3],[512.4,-490.8],[513.3,-487.9],[511.7,-486.5],[512.9,-482.6],[506.7,-480.6],[505,-486.1],[508.4,-487.2]],7],[[[524.7,-498],[524.9,-490.2],[516.4,-490],[516.6,-482.7],[530.1,-483],[531.9,-485.2],[531.6,-498.2]],7],[[[253.6,-578.6],[242.8,-584.9],[236.9,-574.8],[247.7,-568.6]],10.5],[[[238.3,-585.3],[227.2,-592.2],[222,-583.9],[233.1,-576.9]],10.5],[[[224.7,-594],[212.5,-602.2],[206.7,-593.6],[218.9,-585.4]],14],[[[233.5,-610.8],[224.3,-616.9],[216.9,-605.9],[226,-599.8]],7],[[[245.7,-602.1],[236.5,-608.2],[229,-597.2],[238.2,-591.1]],7],[[[259.7,-592.5],[250.5,-598.6],[243,-587.6],[252.2,-581.5]],14],[[[251,-566],[256.2,-562.9],[258.6,-566.9],[266.7,-562.1],[270.2,-567.9],[256.9,-575.8]],7],[[[266.1,-587.9],[260.4,-579.2],[266.5,-575.3],[272.1,-584]],14],[[[281.6,-577.3],[277.4,-571.5],[277.8,-569.4],[276.2,-569.1],[277.7,-562.4],[295.3,-566.1],[294.4,-570],[283.3,-578]],17.5],[[[209,-621.9],[199.4,-628.4],[194.4,-621.1],[204,-614.5]],14],[[[219.1,-628.7],[205.8,-637.7],[201,-630.3],[216.1,-619.9],[219.4,-625.2]],14],[[[221.9,-636.8],[211,-644.8],[207.1,-639.4],[217.9,-631.4]],14],[[[158.5,-646.5],[173.2,-635.9],[179.6,-644.7],[165,-655.3]],14],[[[200.9,-581],[196.2,-574.4],[203.5,-569.3],[208.1,-576]],10.5],[[[194.6,-570.7],[190,-564.1],[197.3,-559.1],[201.9,-565.7]],7],[[[287.6,-598.5],[281.9,-589.3],[286.9,-585.6],[292.2,-593.1],[301.6,-594.9],[301.5,-600.3]],10.5],[[[299.3,-617.4],[296.6,-614],[296.1,-603.5],[305.2,-603.1],[305.3,-604.9],[308.8,-604.8],[309.3,-617]],7],[[[311.8,-635],[324.2,-635.8],[324.6,-629.4],[313.1,-628.6],[309,-622.9],[305.1,-625.6]],7],[[[330.3,-635.3],[330.4,-623.6],[344.7,-623.7],[344.6,-635.4]],17.5],[[[346.9,-635.1],[347,-623.4],[361.3,-623.5],[361.2,-635.2]],17.5],[[[330,-611.6],[330.1,-599.9],[344.4,-600],[344.2,-611.7]],7],[[[347.3,-612.8],[347.4,-601.1],[361.7,-601.3],[361.6,-613]],7],[[[332.5,-588.6],[332.6,-576.9],[346.9,-577],[346.8,-588.7]],17.5],[[[348.3,-588.6],[348.4,-576.9],[362.7,-577],[362.5,-588.7]],10.5],[[[318.2,-652.7],[318.6,-644.6],[330,-645.1],[329.9,-648.7],[333.6,-648.8],[333.4,-653.4]],7],[[[369,-646.6],[392.2,-648.5],[392.8,-642],[389.5,-637.1],[373.9,-636.8],[369.6,-640]],28.8],[[[-8,-556.4],[-3.3,-545.6],[.5,-543.8],[3.7,-546.5],[9.3,-554.5],[5.9,-562.4]],10.5],[[[56.1,-600.4],[45.2,-584.7],[60.8,-573.9],[71.7,-589.6]],25.2],[[[46.8,-580],[34.5,-561.9],[46.7,-553.7],[58.9,-571.8]],25.2],[[[25.1,-561.4],[40.3,-551],[34.2,-542.2],[19,-552.6]],7],[[[30.5,-536.8],[21.4,-523.8],[33.9,-515.1],[43,-528]],28.8],[[[57.3,-519.5],[46.6,-504.5],[37.9,-510.7],[48.5,-525.7]],7],[[[88.1,-584.2],[95.5,-577.8],[96.2,-574.4],[91.3,-567],[80.9,-573.9],[87,-583]],7],[[[74.6,-588.6],[69.2,-580.9],[77.4,-575.3],[82.8,-583]],10.5],[[[51.2,-548.4],[64.5,-539.4],[70.7,-548.3],[57.4,-557.4]],17.5],[[[114.9,-631.7],[107.3,-621.6],[102.3,-625.3],[115.2,-642.5],[131.6,-630.3],[126.4,-623.2]],18],[[[99.3,-596.8],[92.6,-588.5],[99.8,-582.8],[106.5,-591.1]],10.5],[[[60.9,-611.4],[76.7,-599.7],[82.5,-607.3],[66.6,-619.1]],10.5],[[[69.5,-626.8],[87.4,-613.9],[92.7,-621.1],[74.8,-634]],10.8],[[[17.5,-595.2],[33.7,-600.4],[37.4,-599.5],[38.5,-597.5],[38.6,-595.7],[37,-593.4],[35.1,-591.9],[26.6,-586.9],[25.3,-583.5],[22.9,-582.8],[21.3,-583.6]],7],[[[17.7,-581],[7.6,-567.5],[13.1,-563.4],[23.2,-576.9]],17.5],[[[82,-637.8],[97,-626.9],[102,-634.2],[90.8,-642.3],[84.7,-641.1]],10.5],[[[-77.7,-579.9],[-73.9,-569.8],[-70,-567.7],[-63.1,-570.3],[-68.1,-583.5]],10.5],[[[-65.8,-584],[-60.8,-571.8],[-52.9,-575],[-57.9,-587.2]],7],[[[-57.3,-640.8],[-62.3,-629.7],[-59.6,-621.5],[-44.3,-626.5],[-48.7,-639.8]],14.4],[[[-45.4,-585.6],[-30.5,-590.9],[-28.3,-584.5],[-43.2,-579.3]],10.5],[[[-48.5,-593.8],[-33.6,-599],[-31.3,-592.7],[-46.2,-587.4]],7],[[[-53.8,-610.8],[-38.9,-616],[-36.6,-609.7],[-51.5,-604.4]],7],[[[-71.6,-600.1],[-66.1,-587.2],[-56,-591.5],[-61.6,-604.4]],7],[[[-75.5,-612.8],[-71.6,-603.1],[-63,-606.6],[-66.9,-616.2]],17.5],[[[-77.2,-629.7],[-77.6,-626.8],[-79.1,-624.8],[-76.6,-618.5],[-66.6,-622.4],[-69.1,-628.5]],14],[[[-92.8,-621],[-90.3,-614.3],[-78.7,-618.5],[-81.2,-625.3]],7],[[[-86.8,-647.1],[-89.9,-631.8],[-82.7,-630.3],[-79.6,-645.6]],14],[[[-74.4,-642],[-75.9,-634.1],[-65.4,-632.1],[-63.9,-640]],14],[[[-103.4,-648.8],[-97.6,-634.5],[-91.1,-637.2],[-91.2,-643.6],[-94.8,-652.4]],7],[[[-169.7,-604],[-158.4,-607.6],[-156.2,-600.8],[-167.4,-597.1]],10.5],[[[-179.2,-629.6],[-168,-633.7],[-162.8,-619.5],[-173.9,-615.4]],14],[[[-97.7,-611.4],[-108.5,-607.1],[-106.5,-601.9],[-115.4,-598.3],[-113.7,-593.9],[-93.8,-601.6]],14],[[[-120.7,-612.8],[-101.8,-620],[-99,-612.8],[-117.9,-605.6]],17.5],[[[-153.3,-633.6],[-142.6,-637.7],[-139.9,-630.7],[-150.5,-626.5]],7],[[[-156.6,-642.2],[-145.8,-646.2],[-143.3,-639.5],[-154.1,-635.5]],17.5],[[[-133.6,-622.3],[-131,-615.7],[-144,-610.7],[-146.5,-617.2]],17.5],[[[-121.5,-631.8],[-116.2,-619.3],[-128.4,-614.2],[-133.7,-626.7]],14],[[[-117.6,-628.9],[-105.2,-633.7],[-101.9,-625.2],[-114.3,-620.4]],10.5],[[[-121.8,-637.7],[-109,-642.1],[-107.1,-636.7],[-119.9,-632.3]],14],[[[-127.3,-652.3],[-116.1,-656.4],[-112.6,-647],[-123.9,-642.9]],17.5],[[[-143.8,-653.1],[-133.1,-657.1],[-124.3,-634],[-135,-629.9]],14.4],[[[-119.2,-565.7],[-113.9,-552.7],[-121.6,-549.6],[-126.8,-562.6]],7],[[[-112.6,-591.3],[-97.3,-596.7],[-94.9,-590],[-110.2,-584.6]],7],[[[-109.3,-580.9],[-89.5,-588],[-87.1,-581.2],[-106.8,-574.1]],17.5],[[[-139.7,-602.2],[-123.8,-608.4],[-116.9,-590.9],[-132.8,-584.7]],25.2],[[[-113.8,-574.7],[-129.3,-568.8],[-133.6,-580],[-118.1,-585.9]],17.5],[[[-104.1,-568.5],[-96.4,-571],[-90,-573.1],[-86.6,-562.7],[-100.7,-558.1]],14],[[[-79.1,-616.1],[-74.9,-604.1],[-85.6,-600.4],[-89.7,-612.5]],10.5],[[[-74.1,-596.9],[-70.4,-586.1],[-79.9,-582.9],[-83.6,-593.7]],14],[[[-32.2,-563.4],[-35.5,-572.9],[-24.2,-576.7],[-21,-567.2]],7],[[[-56.6,-557.8],[-60.8,-556.3],[-59.7,-553.3],[-67.2,-550.6],[-69.3,-556.6],[-68.4,-562.2],[-59.3,-565.3]],14],[[[-56.8,-565.6],[-48.5,-568.4],[-45.1,-558.3],[-53.4,-555.5]],7],[[[-63,-539.9],[-64.9,-545.1],[-55.2,-548.6],[-52.8,-542],[-61.5,-538.8]],17.5],[[[-44,-555.9],[-40.9,-546.8],[-50.3,-543.7],[-53.4,-552.7]],10.5],[[[-41.7,-556.5],[-36.1,-558.3],[-33.2,-549.5],[-38.7,-547.7]],14],[[[-44.1,-559],[-47.6,-569.6],[-40.1,-572.1],[-36.6,-561.4]],10.5],[[[47.3,-547.5],[59.5,-539.2],[52.8,-529.3],[40.6,-537.6]],10.5],[[[59.7,-562],[64.7,-570.1],[79.7,-560.7],[74.6,-552.7]],17.5],[[[213.6,-546.3],[228.9,-568.3],[242.8,-558.7],[227.6,-536.7]],18],[[[223.2,-565.3],[211.1,-547.9],[200.7,-555.1],[212.8,-572.5]],28.8],[[[152.3,-642.3],[169.5,-630.7],[164.2,-622.9],[147,-634.4]],10.5],[[[204.6,-607.3],[199,-599],[185.2,-608.3],[190.8,-616.6]],17.5],[[[199.4,-637.8],[194.1,-630.1],[183,-637.6],[188.3,-645.3]],10.5],[[[199.4,-659.2],[212.1,-650.6],[205.4,-640.8],[192.7,-649.4]],7],[[[235.2,-643.9],[229.9,-636.8],[226.5,-646.9],[232.7,-648.4],[231.6,-655.6],[238,-656.6],[238.9,-650.9],[245.9,-652],[246.8,-646]],7],[[[248.1,-640.8],[261.4,-631.7],[251.1,-616.7],[237.8,-625.8]],18],[[[270.2,-651.2],[260.2,-636.7],[250,-643.6],[260,-658.1]],14],[[[287.2,-620.5],[273.1,-600.5],[263.1,-607.5],[277.2,-627.5]],18],[[[246.8,246.9],[238.4,250.1],[234.1,239.1],[249,233.4],[253.2,244.4],[250.8,245.4],[251.1,246.2],[247.1,247.7]],40],[[[236.3,250.8],[222.3,256.2],[218.6,246.7],[232.7,241.3]],10.5],[[[250.1,232.8],[265,227.1],[269.4,238.6],[254.5,244.3]],40],[[[274.2,290.4],[266.3,293.5],[266.6,294.2],[259.1,297.1],[264.1,309.9],[290.7,299.6],[277.7,266.5],[266.4,270.9],[268.8,277],[264.3,278.8],[268.1,288.7],[272.8,286.8]],50],[[[237.2,304.8],[245.2,301.7],[245.4,302.4],[252.9,299.5],[257.9,312.3],[231.4,322.7],[218.4,289.7],[229.7,285.2],[232.1,291.3],[236.6,289.5],[240.5,299.4],[235.8,301.2]],50],[[[231.5,273.4],[232.5,275.9],[231.9,276.2],[232.8,278.5],[217.1,284.6],[203.7,249.8],[216.7,244.8],[221.6,257.6],[228.2,255.1],[229.4,258.2],[233.4,256.6],[238.8,270.6]],50],[[[262.5,259.6],[258.8,261.1],[257.4,257.5],[254.3,258.7],[255.7,262.1],[245.4,266.1],[244.1,262.6],[238.4,264.8],[234,253.7],[268.2,240.6],[276.6,262.2],[265.2,266.6]],50],[[[285.1,315.8],[284.7,314.6],[289.8,312.6],[290.2,313.7],[294,312.2],[300.6,328.4],[297,329.9],[297.4,330.9],[291.7,333.2],[291.3,332.1],[288,333.5],[281.4,317.3]],25.2],[[[248.9,358.6],[249.4,359.8],[246.5,361],[251.1,372.5],[261.8,368.2],[255.3,352],[247.5,355.2],[246.6,355.9],[246.3,357],[246.8,358.1],[247.8,358.7]],35],[[[248.8,327.3],[256.8,347],[242.2,352.9],[234.2,333.2]],34],[[[266.3,326],[273.2,343.1],[259.4,348.6],[252.5,331.5]],14.4],[[[270.5,350.2],[276,364],[262.9,369.2],[257.3,355.5]],35],[[[283.7,343.9],[289,357.1],[276.4,362.1],[271.1,349]],34],[[[301,353.9],[300.9,355.1],[300.3,356.1],[299.4,356.7],[298.2,356.9],[297,356.5],[296.1,355.6],[297,357.7],[294.9,358.5],[291.6,359.8],[284.4,342.1],[300.5,335.6],[307.7,353.4],[303.2,355.2],[301.7,355.8]],45],[[[274.7,396.5],[280.3,410.3],[269.4,414.7],[264.3,402.1],[266.2,401.4],[265.7,400.1]],14],[[[293.7,406.1],[282.2,410.7],[276.1,395.6],[287.6,391]],14],[[[287.1,389.3],[260.6,399.9],[255.5,387.2],[275.3,379.2],[278,385.9],[284.7,383.2]],28.8],[[[283.4,374.8],[294.6,370.3],[301.6,387.8],[290.4,392.3]],18],[[[312.8,361.1],[316.9,371.3],[299.1,378.5],[295,368.2]],7],[[[315.1,374],[319.4,384.5],[304.1,390.6],[299.9,380.1]],17.5],[[[293.1,398.3],[317.2,388.7],[321.4,399.2],[297.4,408.9]],18],[[[318.6,403.6],[324.3,417.8],[294.6,429.7],[295.8,432.7],[277.5,440],[270.6,422.8]],40],[[[309.6,448.8],[289.4,456.9],[282.5,439.7],[302.6,431.7]],21.6],[[[336.4,437.6],[311,447.8],[304.2,431.1],[329.6,420.9]],45],[[[480.7,-623],[482.3,-618.3],[477.6,-616.7],[476,-621.4]],17.5],[[[487.6,-638.8],[491.5,-627.1],[484.1,-624.6],[480.2,-636.3]],14],[[[513.9,-626.4],[516,-620.3],[500.5,-615.1],[498.4,-621.2]],17.5],[[[513.9,-631.6],[530.3,-637.1],[533.4,-628.2],[516.9,-622.6]],7],[[[487.2,-600.9],[496.7,-604.1],[498.8,-597.7],[489.4,-594.5]],7],[[[480.7,-610.6],[497.2,-616.1],[498.6,-612.1],[497.1,-611.6],[498.6,-607.1],[495,-605.9],[493.5,-610.4],[482.1,-606.5]],17.5],[[[465.2,-601.4],[480.4,-606.5],[483.8,-596.5],[468.6,-591.4]],10.5],[[[489.5,-643.5],[513.4,-651.6],[517.3,-640.1],[493.4,-632]],28.8],[[[481.2,-657.9],[486.4,-642.6],[472.2,-637.8],[467,-653.1]],28.8],[[[452.8,-647.1],[465,-651.2],[469.5,-637.8],[457.3,-633.8]],14],[[[506.8,-442.1],[514.8,-445.3],[517.4,-439],[509.4,-435.8]],7],[[[38.7,623.5],[43.9,636.6],[61.8,629.6],[59.2,622.9],[56.4,624],[53.9,617.5]],28.8],[[[141.2,542.1],[143.5,548.2],[152.8,555.3],[158.6,553.2],[156.2,546.7],[154.9,547.2],[151.6,538.3]],7],[[[113.5,442.6],[120.7,462.2],[137.4,456.1],[130.2,436.5]],54],[[[122.1,466.2],[124.9,473.7],[140.6,468],[137.8,460.5]],14],[[[87.1,388.5],[97.4,415.4],[117.8,407.6],[107.5,380.7]],89],[[[97.9,420.8],[104.8,439.9],[131,430.4],[124.1,411.3]],69],[[[168.5,502.5],[145.8,510.4],[149.3,520],[146.9,523.3],[146.4,525.7],[146.8,528.1],[147.9,530.3],[149.6,531.9],[151.9,532.9],[154.3,533.1],[156.5,532.6],[158.5,531.3],[160,529.5],[160.8,527.3],[160.6,524.1],[168.9,526.7],[176.1,524.2]],43],[[[-16.2,364.3],[-8.2,387],[10.4,380.6],[2.4,357.8]],48],[[[-62.1,244.6],[-47.7,284.6],[-20.6,274.9],[-35,234.9]],50],[[[51,461.1],[21.7,471.9],[4.9,426.8],[34.1,416]],70],[[[-541.8,-535.7],[-510.4,-550.4],[-496.5,-511.2],[-526.1,-498.3]],30.4],[[[-516.3,-496.8],[-510.7,-480.8],[-493,-487],[-498.1,-503.2]],21.6],[[[166.3,551],[177.7,546.5],[182.4,538],[177.7,525.5],[159.4,532.6]],70],[[[-421.7,247.2],[-417.1,259.5],[-451.8,272.2],[-467,235.5],[-431.6,222.1],[-426.2,236],[-447.9,243.9],[-443.4,255]],57],[[[-343.1,486.7],[-340,495.7],[-330.2,492.4],[-333.3,483.4]],14],[[[-338.9,499.6],[-335.4,509.3],[-325.1,505.6],[-328.6,495.9]],14],[[[-358.7,490.8],[-355.5,499.8],[-346.3,496.5],[-349.5,487.5]],10.5],[[[-355.6,503.7],[-351.5,514.4],[-341.3,510.5],[-345.5,499.8]],10.5],[[[-333.8,512.1],[-329.8,522.7],[-319.2,518.7],[-323.2,508.1]],14],[[[-346.4,526.8],[-336.6,523.5],[-339.6,514.6],[-349.4,517.9]],7],[[[-343.6,530],[-339.7,541.4],[-331.2,538.5],[-335.1,527.2]],14],[[[-329.1,525.3],[-325.6,535.5],[-315.3,532],[-318.8,521.8]],10.5],[[[-326.9,342.5],[-319.2,362.2],[-364.3,379.7],[-360.3,389.9],[-306.6,369.1],[-318.3,339.2]],41.8],[[[-278.1,389.5],[-269.7,410.4],[-217.5,391.1],[-225.3,369.1]],30.4],[[[86.7,646.5],[85.3,642.3],[84.4,638.2],[84.2,634.5],[82.5,634.4],[82.6,630.1],[83,625.8],[83.5,623],[84.8,618.9],[86.1,614.9],[87.1,612.8],[88.3,610.7],[89.6,608],[91.8,609.8],[103.4,606],[111.4,626.1],[115.2,636]],46],[[[-399.7,384.4],[-396.3,393.5],[-375.1,385.5],[-378.6,376.4]],18],[[[-196.5,245.5],[-187.5,270.1],[-162.3,260.9],[-171.3,236.3]],46],[[[-368.2,325.3],[-363.3,337.5],[-297.5,311.4],[-302.4,299.1]],64.6],[[[-602.9,526],[-577.7,535.1],[-570.2,514.6],[-580.6,510.9],[-583.1,517.8],[-588.2,515.9],[-587.3,513.5],[-590.2,512.4],[-592.3,518.3],[-599.2,515.8]],46.8],[[[-462.8,278.1],[-458.8,288.6],[-417.7,273.2],[-421.7,262.7]],18],[[[14.2,324.7],[18.7,336.4],[29.9,332.1],[25.4,320.4]],45],[[[-24.1,228.5],[-13,256.7],[14.1,246.1],[3.1,218]],50],[[[171.9,84.3],[159.6,88.9],[164.8,102.6],[177,98]],17.5],[[[49.5,403.5],[77,392.8],[82.4,407.1],[53.8,417.8]],45],[[[41.8,426.1],[59.1,419.9],[67.2,441.9],[49.8,449.1]],54],[[[56.4,455.5],[78.4,447.1],[84.5,463.6],[61.7,472]],48],[[[58.8,366.6],[47.2,370.5],[52.3,385.8],[63.9,382]],32],[[[29.4,364.4],[40.3,360.4],[50.7,388.2],[39.9,392.2]],31],[[[40.6,353],[55,347.6],[60.8,362.9],[46.4,368.3]],40],[[[23.2,351.7],[26.7,360.7],[36,357.1],[32.5,348.1]],14],[[[10.9,314.1],[13.8,322.6],[24.6,319],[21.7,310.4]],39],[[[32.2,495.6],[40.8,492.5],[38.2,485.3],[58.4,478],[72.1,515.8],[52.4,522.9],[47,508],[37.9,511.3]],40],[[[32.8,470.7],[37.1,483.5],[58,476.5],[53.7,463.7]],52],[[[53.6,524.7],[75.7,516.2],[91.7,557.2],[64.8,567.6],[60.9,557.6],[65.7,555.7]],65],[[[63.2,577.7],[67.5,576.5],[66.1,571.4],[73.6,569.3],[74.6,572.7],[77.7,571.8],[80.1,580.1],[65.2,584.4]],49],[[[71.6,493.4],[76.3,505.3],[102.5,495.1],[97.8,483.2]],54],[[[479.6,188.7],[488.5,212],[490.8,221.8],[470.5,229.4],[469.7,227.7],[459.3,231.7],[446.2,197.6],[470.1,189.2],[471.1,191.7]],40],[[[-388,-634.3],[-395.7,-654.3],[-380.5,-660],[-372.9,-640.1]],21.6],[[[-455.3,-499],[-467.8,-494.5],[-472.5,-507.6],[-460,-512.1]],10.5],[[[-427.4,-511],[-438,-506.5],[-440.8,-508.2],[-443.4,-514.1],[-430.2,-518.8]],14],[[[243.1,-514.3],[246.1,-515.4],[254.5,-497.6],[247.7,-494.6],[245.9,-504.8]],10.5],[[[-410.6,-557.4],[-389,-565.7],[-382.7,-548.9],[-404.5,-540.2]],25.2],[[[328.8,339.2],[332.2,349.9],[321.7,353.6],[318.3,343.2]],7],[[[332.8,337.8],[337,348.6],[349.2,343],[345.3,332.5]],14],[[[327.2,358.6],[332.1,368.6],[362.3,355.9],[358.7,344.3]],25.2],[[[332.8,373.2],[336.8,382.9],[352.1,376.6],[348.9,366.6]],17.5],[[[340.6,385.5],[344,394],[355.4,389.4],[352.8,383.5],[355.4,382.4],[354.2,378.5],[340,383.5]],14],[[[342,397.3],[345,404.5],[359.6,399],[357.3,392.8]],7],[[[348,410.8],[351.2,417.7],[367.9,411.1],[366.6,407.2],[359.8,409.6],[358.8,407.3]],17.5],[[[365.4,416],[371,434.1],[387.1,429.3],[381.2,410.6]],14.4],[[[395.8,408.4],[397.7,413.7],[412.6,408.7],[410.2,404],[404.7,406.4],[403.3,404.1]],14],[[[377.1,383.6],[380.2,393.1],[389.1,389.8],[386,380.6],[382.1,381.9],[381.4,380.2],[377.8,381],[378.6,382.9]],7],[[[360.2,341.1],[363.2,350.3],[374.6,345.7],[371.4,337.6]],17.5],[[[364.5,354.5],[368.4,363.7],[379.5,358.4],[376.2,349.8]],17.5],[[[351.7,369.5],[354.2,375.4],[366.1,370.8],[363.4,364.2]],7],[[[356.3,379.7],[359.3,387.6],[370.1,382.9],[368,376.3]],7],[[[369,370.7],[371.7,379],[383.4,373.1],[382.2,369],[380.4,369.5],[380.2,367.1]],17.5],[[[383.2,359.9],[388.3,372.4],[403.8,366.8],[398.8,353]],28.8],[[[381.1,348.3],[384.2,356.9],[394.9,352],[392.4,344.4]],7],[[[375.6,335.7],[378.6,343.2],[389.3,338.7],[387.5,331]],7],[[[368.5,320.7],[372.7,333.1],[387.1,327.5],[383.3,315.5]],14],[[[351.4,327.5],[355,339.4],[370.5,333.7],[367.5,321.4]],7],[[[368.2,430.6],[354.1,435.9],[356,441.4],[369.7,436.5]],10.5],[[[365.9,399.1],[370.4,410.7],[382.3,407],[379.6,395.5]],7],[[[361,390.2],[363.8,397.4],[376.6,392.8],[374,383.4]],14],[[[383.5,399.8],[386.5,406.8],[409.3,399.5],[408.3,396.4],[394.7,401.5],[393,397.2]],10.5],[[[389.5,382.2],[391.7,389.6],[405.5,383.9],[403.5,374.3]],10.5],[[[394.2,276.4],[404.6,299.6],[433.1,288.2],[425,264.1]],41.8],[[[382.2,281.7],[390.2,305.8],[402.4,300.7],[393.1,277.9]],25.2],[[[433.3,297.6],[446.4,333.7],[464.1,327],[450.3,291.6]],31],[[[386.9,307.8],[391.4,321.4],[403.1,316.9],[399.3,304]],17.5],[[[401.8,302.3],[403.6,309.5],[409.8,306.7],[410.3,308.8],[415.9,306.7],[412.1,298]],17.5],[[[410.7,323.6],[414.9,337.5],[425.5,333.6],[421,319.8]],7],[[[396.9,329.3],[401.5,342.5],[411.8,337.9],[408.6,325.2]],14],[[[400.7,345.3],[405.4,354.3],[416.4,351.1],[413.9,340.1]],7],[[[435.6,356.9],[438.9,364.9],[447.1,361.9],[449.3,367.6],[469.2,359.5],[464.4,345.7]],21.6],[[[470.9,362.3],[454.8,367.8],[456.6,375.1],[445.5,379.4],[448.1,387.9],[459.3,382.5],[475.8,375.3]],18],[[[469.7,380.2],[474.9,393.3],[485.6,389.9],[481.1,375.5]],37],[[[452.1,392.2],[454.5,401.3],[464.5,397.6],[461.3,389.1]],10.5],[[[430.7,384.4],[433.5,393.3],[445.7,388.7],[442.4,379.9]],10.5],[[[422.8,400.6],[426.5,411.1],[437.5,407.2],[434.1,397.3]],17.5],[[[436.9,396.8],[439.9,406.5],[451.7,401.4],[449.3,392.8]],14],[[[412.5,372.1],[415.2,381.5],[427,376.9],[423.7,368.7]],17.5],[[[417.4,341.5],[419.8,349.6],[430,345.8],[426.9,337.5]],10.5],[[[407.1,360.5],[410,368.5],[420.4,364.9],[417.4,355.9]],17.5],[[[420.5,355.4],[422.5,363],[434.8,358.7],[432.6,351.3]],10.5],[[[423.5,365.7],[426.7,373],[438.2,369.5],[435.4,360.5]],10.5],[[[449.4,334.4],[450.9,338.8],[453.9,337.9],[457.6,347.5],[469.2,342.8],[464.4,329.3]],7],[[[437.2,288.8],[439.5,293.9],[449,290.5],[447,285.7]],10.5],[[[432.3,340.1],[434.5,347.6],[447.8,341.8],[446.1,335.4]],14],[[[424.7,141.8],[434.4,168.5],[449.3,163.1],[439.6,136.4]],39],[[[464,140.7],[467.2,149.9],[492.2,141.2],[489,132]],14.4],[[[470.9,157.7],[474,165.7],[497.3,156.9],[494.2,148.9]],17.5],[[[444.6,169.7],[452.2,189.2],[472.6,182.1],[464.3,161.8]],21.6],[[[473.6,172],[477.5,182.4],[504,172.6],[500.1,162.2]],14.4],[[[418.3,116.5],[424.3,134.4],[450.2,125.8],[444.3,107.9]],25.2],[[[390.3,69.6],[397.4,88.4],[410.4,83.6],[406.2,72.4],[412.3,70.1],[409.4,62.5]],18],[[[444.1,52],[448.1,62.5],[439.8,65.6],[441.2,69.3],[443.3,74.7],[439.7,76.1],[443.2,85.2],[455.9,80.4],[467.7,75.9],[458.4,51.5],[455.6,52.5],[454.2,48.9],[451.4,50],[450.4,47.6],[446.9,48.9],[447.6,50.7]],49.4],[[[277.5,191.4],[284.9,209.2],[303.1,202.3],[296.2,184.1]],14.4],[[[290.5,266],[301.1,294.9],[316,290.3],[312,275.9],[314.1,273.3],[312.8,267.5],[322.3,263.2],[318.4,251.9]],30.4],[[[323.5,252.1],[327.9,264.7],[353.3,253.9],[348.7,242.6]],14.4],[[[333.3,224.5],[338.6,239],[350.7,234.3],[345.6,219.8]],7],[[[315.8,274.1],[320.9,289.1],[333,284.9],[327.2,268.8]],17.5],[[[334.7,266.5],[335,270],[332.4,270.3],[337.3,282.9],[348.2,279.9],[342.6,264.7]],10.5],[[[345.4,264.1],[350.4,277.3],[360.9,273.1],[362.5,269],[362.2,265.4],[357.9,259.5]],17.5],[[[321.6,209.3],[325.9,221.7],[341,215.2],[337.7,203.2]],14],[[[263.9,199.7],[267.7,211.2],[281,205.6],[277.1,195]],10.5],[[[305.9,165.2],[309.4,172],[321,167],[318.1,159.7]],14],[[[302.4,191.4],[305.6,201.6],[310.4,200],[313.2,205],[331.4,198.3],[325.9,182.4]],28.8],[[[297,180.2],[300.3,189.1],[317.4,183.2],[314.4,174.6]],10.5],[[[248.3,156.1],[250.9,163.3],[272.5,156],[269.9,147.9],[257,152.4],[254.8,146.4],[246.2,150.1]],25.2],[[[254.2,133.2],[257.5,143.5],[268.9,139.6],[265.4,129.3]],17.5],[[[240.7,136.6],[244.7,147.7],[254.8,144.1],[251,132.9]],17.5],[[[238.8,121],[236.1,125],[238.5,131.5],[255.2,126.2],[251,116.4]],10.5],[[[255.1,115],[258.4,124.6],[262.1,122.7],[260.3,112.4]],17.5],[[[273.5,179.9],[274.5,185.8],[284.9,182.1],[282.7,177.6]],7],[[[251.8,168],[255.1,177.6],[268.6,173],[265.4,164.4]],14],[[[268.2,161.9],[270.3,168.6],[274.5,170.7],[283.3,167.6],[280.8,162.1],[278.3,162.3],[276.5,159],[269.2,159.8]],17.5],[[[294,166.5],[297.4,175.9],[306.3,172.9],[303.3,164.3]],14],[[[284.7,154.8],[288.6,165.2],[301.4,159.7],[298.6,150.2]],7],[[[300,149.7],[303.9,159],[314.3,154.4],[312,144.8]],10.5],[[[279.7,141.1],[282.6,150.5],[296.8,145.8],[293.1,136.9]],10.5],[[[295.7,135.5],[299,144.9],[310.9,140.2],[308.4,130.6]],17.5],[[[276,126.9],[279,137.2],[290.8,134],[288.5,126.7],[283.3,127.7],[282.4,125.3]],14],[[[268.2,111.4],[271.6,120.4],[284.2,115.1],[282.3,106.4]],17.5],[[[285.3,107.4],[287.8,117.5],[302.2,112.4],[300.1,102.8],[297.1,101.9]],7],[[[290.3,124.7],[293.5,132],[306.4,126.7],[303.6,119]],17.5],[[[337.4,295.9],[341.5,308.3],[347.7,306.2],[345,297.9],[343.7,298.2],[342.3,294]],10.5],[[[305.7,307.4],[310.6,318],[322.9,314.5],[318.4,302.1]],17.5],[[[320.2,303.1],[325.8,313.7],[338.2,308.4],[334.9,296.3]],10.5],[[[311.7,325.6],[314.9,335.6],[327.6,330.5],[324.7,322.4],[322,323.1],[321.2,321.4]],7],[[[325.8,317.8],[329.4,329.4],[344.6,323.9],[341.5,312],[335.7,313.8],[336.1,315.4],[334.2,315.7],[333.6,313.9]],17.5],[[[344.1,311.4],[345.5,315.4],[344.3,316],[345.8,320.8],[347.4,320.1],[348,322.1],[360.8,317.4],[357.3,306.8]],17.5],[[[359.7,306.6],[363.2,316],[378.1,310.8],[374.5,300]],14],[[[353.7,290.5],[357.3,301.6],[372.7,296.2],[369.3,284.7]],7],[[[461.2,249],[469.1,270.6],[481.9,265.9],[474,244.4]],18],[[[487.9,244.1],[493.8,260.8],[499.7,258.7],[493.9,242]],10.5],[[[498.3,240.4],[504,256.7],[510.1,254.6],[504.4,238.3]],10.5],[[[505,231.2],[509.2,243.1],[522.9,238.3],[518.6,226.4]],7],[[[527.6,223.2],[523.9,238.1],[525.3,241.3],[541.6,234.4],[535.4,219.9]],18],[[[548.2,250.6],[532.6,253.1],[532.1,264.6],[544.9,266.8]],14],[[[528.4,243.1],[530.8,249.8],[545.8,244.4],[543.3,237.7]],14],[[[530.8,267.7],[528.6,285.4],[541.9,287],[544.1,269.4]],25.2],[[[526.4,286.4],[522.6,299.9],[539,304.5],[542.8,291]],28.8],[[[519.5,302.1],[514.4,314.8],[530.7,321.4],[535.8,308.7]],28.8],[[[517.8,320.6],[511.9,334.7],[522.4,339],[528.2,324.8]],17.5],[[[498.6,361.8],[502.9,374],[507,373],[509.3,366.5],[508.3,360.3],[504.1,358.3]],10.5],[[[533.4,359.5],[527.1,371.7],[537.3,376.9],[543.6,364.8]],14],[[[524.3,352.2],[515.7,370.5],[521.8,373.3],[523.6,369.5],[526.8,370.9],[533.5,356.5]],10.5],[[[512.3,379],[507.2,381.1],[512.1,392.1],[514.7,391.3],[519.2,378.5],[513.4,376.1]],10.5],[[[525,374.7],[521.2,384.1],[536.2,390.1],[540,380.6]],17.5],[[[533,401.3],[534.5,411.8],[542.3,409.2],[538.5,399.7]],7],[[[520.6,-409.7],[497.6,-399.8],[501.7,-388.6],[526.9,-399.4]],25.2],[[[521.6,-391.6],[526.9,-381.7],[531.3,-384],[535.5,-397.5]],14],[[[533.2,-372.7],[534.5,-367.6],[544.5,-371.1],[542.3,-375.5]],10.5],[[[532,-362.9],[534.2,-356.4],[549.3,-362.5],[546.2,-369.3]],14],[[[537.4,-393.1],[532.1,-382.2],[534.5,-380.8],[547.9,-386.8]],17.5],[[[557.8,-399.1],[554.5,-398.7],[551.1,-387.9],[552.1,-376.5],[564.4,-377.9]],7],[[[544.8,-406.8],[538,-396.1],[546.4,-390.8],[552.6,-404.1]],14],[[[522.9,-421.7],[518.8,-414.1],[522.1,-412.9],[524.5,-405.2],[529.9,-402.1],[538.8,-414.9]],17.5],[[[509.9,-434.4],[511.5,-430.1],[513.6,-431.3],[515.4,-430.2],[519.1,-432.6],[515.9,-437]],10.5],[[[373.3,-275.8],[382.5,-248.4],[413.6,-260.9],[404.6,-288.9]],53.2],[[[381.2,-546.6],[386.6,-530.9],[401.9,-536.6],[396.7,-553.6]],25.2],[[[389.1,-526.2],[393.4,-516.2],[407.6,-521.6],[404.9,-532.5]],14],[[[157.1,645.2],[154.1,637],[175.6,629.3],[178.6,637.5]],44],[[[154.2,635.3],[151.3,627.1],[172.7,619.3],[175.7,627.6]],44],[[[95.7,564.1],[79.2,570],[82.3,578.6],[98.8,572.8]],47],[[[99.2,533.7],[110.6,564],[99.3,568.3],[87.9,537.9]],44],[[[85.9,535.6],[115.8,524.9],[109.4,507.4],[79.6,518.1]],44],[[[76.7,506.1],[80.7,516.9],[107.6,507],[103.6,496.2]],38],[[[-4.5,287],[10.2,281.4],[6.8,272.5],[-7.9,278]],46],[[[4.4,285.3],[12.9,282],[12.2,280],[27.3,274.2],[32.4,287.4],[8.8,296.5]],55],[[[6.4,301.6],[19.7,296.6],[18.6,293.7],[33,288.2],[36.7,297.6],[34.9,301.6],[10,311]],59],[[[-8,390.4],[.2,411],[31.8,398.6],[23.6,377.9],[14.2,381.6],[16.4,387.3],[2.5,392.8],[.3,387.2]],45],[[[-194.4,271.4],[-220,280.4],[-231.3,248.5],[-205.7,239.5]],77],[[[-233.3,240.8],[-184.3,222],[-192.3,201.4],[-241.2,220.2]],63],[[[-244.2,212.1],[-222.2,203.9],[-226.4,192.8],[-248.4,201]],35],[[[-61.5,-77.2],[-54.5,-58.3],[-74.7,-50.8],[-81.7,-69.7]],100],[[[-112.8,-135.2],[-106.4,-119.1],[-80.5,-129.2],[-86.9,-145.3]],94],[[[-220.3,-23.6],[-226.1,-39],[-212.6,-44],[-206.9,-28.5]],44],[[[-163.2,-144.7],[-177.2,-183.2],[-163,-188.3],[-149,-149.8]],78],[[[-388.8,-606.3],[-360.7,-617.4],[-366.8,-632.8],[-350.3,-639.3],[-340.6,-614.9],[-385.3,-597.4]],50],[[[-390.5,-625.7],[-385.1,-611.9],[-366.6,-619.2],[-372,-632.9]],40],[[[73.7,-136.8],[67.5,-154.2],[37.9,-143.6],[44.1,-126.3]],45],[[[415.4,-10.4],[420.9,3.7],[435.6,-2.1],[430.1,-16.1]],35],[[[419.4,-13.9],[432.4,-18.6],[429.4,-26.9],[416.4,-22.2]],39],[[[162.8,111],[171.5,134.3],[185.1,129.3],[176.4,106]],50],[[[139.3,277.8],[167.4,267.6],[166.2,264.4],[172.9,261.9],[169.7,253.2],[164,255.2],[161.5,248.5],[132.4,259.1]],85],[[[234.4,227.6],[245.7,223],[241,211.3],[229.7,215.8]],40],[[[247.1,222.2],[258.4,217.7],[253.7,205.9],[242.3,210.5]],39],[[[215.5,466.2],[195.7,413],[228.6,400.9],[248.4,454.1]],99],[[[214.6,378.4],[207,357.3],[222.1,351.9],[229.7,373]],36],[[[524.2,102.4],[550.5,92.7],[541.5,68.6],[515.2,78.2]],28],[[[333.5,642.1],[329,630.8],[314.6,636.5],[319.1,647.8]],41],[[[380.3,636.9],[376.2,626.7],[350.4,636.9],[354.5,647.2]],34],[[[-558.4,622.7],[-539.3,617.2],[-555.7,560.8],[-565.5,563.7],[-551.6,611.7],[-560.8,614.3]],35],[[[565.3,333.1],[572.4,336.9],[579.9,322.9],[572.8,319.1]],7],[[[519.4,411.8],[520,414.1],[525.1,415.9],[532.6,412.7],[532.5,403.7],[526.6,404.1],[525.3,409.1]],10.5],[[[544.8,384],[542.8,390.9],[558.6,392],[563.4,391.4],[564.4,387.6],[559.3,385]],7],[[[549,362.2],[546.6,377.1],[555.6,378.5],[558,363.7]],10.5],[[[560.7,366.4],[556.7,375.7],[566.9,380],[570.9,370.8]],10.5],[[[574.1,349.3],[563.9,362.3],[568.7,364.6],[574.8,364.1],[581.5,354.7]],10.5],[[[550.4,352.7],[546.3,359.6],[550.8,361.3],[560.5,363.2],[562,359.6]],17.5],[[[529.2,338.6],[524.6,347.9],[532.5,351.8],[537.1,342.4]],17.5],[[[540.3,343.5],[535.8,352.5],[546.2,357.7],[550.7,348.7]],10.5],[[[560.6,338.6],[552.4,350.2],[564.1,358.4],[572.3,346.7]],17.5],[[[537.8,323.7],[531.7,334.8],[540.9,339.9],[547,328.7]],10.5],[[[550.2,327.9],[542.6,340.4],[551.7,345.8],[559.3,333.3]],14],[[[542.7,315.6],[539.1,322.6],[547.1,326.6],[550.6,319.6]],10.5],[[[556.9,307.7],[550.1,319],[561.6,325.8],[568.4,314.6]],7],[[[546.7,305.3],[542.9,314.5],[549.8,317.4],[553.7,308.3]],14],[[[551.1,276.4],[551.5,284.8],[565,284.2],[564.7,275.8]],17.5],[[[550.5,288.2],[550.6,303],[569.3,302.8],[569.1,288]],28.8],[[[555.6,252.9],[553.9,261.9],[557.6,266.6],[564.3,266],[570.6,261],[561.8,248.1]],10.5],[[[562.3,247.3],[571.7,260.2],[578.5,255.3],[569.2,242.4]],17.5],[[[545.2,212.9],[555.5,241.1],[565.6,237.4],[555.3,209.3]],25.2],[[[564.3,227.4],[568,237],[578.4,233],[574.7,223.5]],10.5],[[[558.3,210.8],[563.4,225.3],[573.5,221.9],[568.5,207.3]],7],[[[553.7,644],[555.5,649.2],[565.3,645.7],[563.4,640.5]],7],[[[548.5,626.3],[551.5,633.7],[559.6,630.4],[556.6,623.1]],7],[[[544.3,614.7],[547.1,621.6],[554.9,619.3],[550.9,609.3],[545.6,611.1]],14],[[[557.4,613.2],[563.1,629.2],[567.2,627.7],[567.8,629.4],[572.5,627.7],[573.1,629.3],[577.2,627.8],[570.3,608.6]],21.6],[[[534.6,645.8],[537.3,653],[551.8,647.6],[549.6,641.9],[546.1,643.2],[545.6,641.8]],14],[[[529.8,634.6],[532.6,642.1],[543.9,637.9],[541.1,630.4]],10.5],[[[523.5,618.5],[527.6,629.1],[538.2,625.1],[534.2,614.5]],10.5],[[[518.8,655],[520.4,659.9],[532.7,655.8],[531.1,651]],17.5],[[[514.6,643.4],[516.7,649.4],[529.7,644.6],[527.8,639.6],[525.6,640.5],[525.2,639.5]],17.5],[[[509.4,621.9],[508.6,627.4],[511.6,635],[524.3,630.1],[520.1,617.8]],7],[[[428.3,563.4],[441.3,599.9],[423.5,606.2],[410.5,569.7]],41.8],[[[555.2,57.3],[557.5,63.8],[571.2,59.1],[569,52.6]],17.5],[[[558.3,66.4],[561.3,75.5],[575.5,70.9],[572.6,61.8]],17.5],[[[563.9,79.7],[566.7,87.6],[580.2,82.9],[577.5,75.1]],17.5],[[[362.8,202.7],[365.9,210.7],[376.7,206.5],[373.6,198.5]],17.5],[[[347.9,208.8],[352.8,214.1],[362,211.5],[359.5,204.6]],7],[[[513.5,38.2],[516.2,45.3],[535.7,38],[533,30.9]],14],[[[507.4,22.4],[510.7,33],[515.1,31.6],[514.2,28.6],[528.5,24.2],[526.1,16.6]],17.5],[[[496.3,27.9],[502.3,46.5],[511.6,43.5],[505.7,24.9]],14],[[[531.4,51.1],[535.1,62.8],[544.8,59.7],[541,48]],7],[[[507.2,57.7],[511.5,70.4],[521.6,67],[519,59.4],[526.3,56.9],[524.6,51.9]],10.5],[[[551.2,46.6],[553.9,54.3],[568.2,49.3],[565.5,41.6]],17.5],[[[539.3,19.8],[548.1,43.8],[555.6,41.1],[546.8,17.1]],17.5],[[[552.6,182.1],[557.8,197.5],[577.7,190.8],[572.5,175.5]],14.4],[[[537.9,186.4],[544.3,203.8],[553.5,200.4],[552.7,198.3],[555.5,197.2],[549.9,182]],14.4],[[[522.4,192.6],[528.6,210.3],[541.6,205.7],[535.4,188.1]],25.2],[[[537.7,161.5],[541.7,171.6],[581.1,156.1],[577.1,146]],25.2],[[[529.1,165.6],[533,175.3],[539.1,172.9],[535.1,163.2]],10.5],[[[514.6,172.6],[518.6,182.6],[529.4,178.4],[525.4,168.3]],10.5],[[[542.6,104.7],[544.6,110.5],[561,105],[559.1,99.2]],7],[[[540.5,118.2],[544.7,130.2],[561.4,124.4],[559.9,120.1],[567.6,117.4],[564.9,109.7]],25.2],[[[558.1,128.6],[562.4,139.8],[570.8,136.9],[572.8,133.7],[569.8,124.4]],10.5],[[[543.9,133.1],[547.5,143.2],[556.5,140],[552.9,129.9]],7],[[[535.1,139.9],[538,148.1],[546.2,145.3],[543.3,137]],7],[[[522.2,144.6],[524.9,152.9],[535.4,149.4],[532.6,141.2]],7],[[[507.1,151.8],[510.4,160.4],[522.3,155.9],[519,147.3]],17.5],[[[499.5,137.5],[502.7,146.4],[529.7,136.7],[526.4,127.8]],25.2],[[[491.4,116.5],[495.6,128.1],[524.8,117.5],[520.3,105.1],[505.4,110.5],[504.6,108.3],[495,111.8],[496.1,114.8]],21.6],[[[503.3,89.3],[507.3,100],[517.5,96.2],[513.6,85.5]],7],[[[485.1,96.7],[488.4,106.2],[502,101.5],[498.7,92]],14],[[[495.7,72.4],[498.7,80.7],[510.7,76.4],[507.7,68.1]],7],[[[479.2,77.8],[482.8,87.8],[495.2,83.4],[491.6,73.4]],10.5],[[[473.1,62.1],[477.3,73.4],[505.3,63.2],[501.2,51.9]],18],[[[465,40.7],[469.2,52],[497.2,41.8],[493,30.5]],28.8],[[[369,112],[374.8,128.4],[386.3,124.4],[380.4,108]],7],[[[373.5,132.1],[379.4,148.3],[388.1,145.2],[382.1,129]],7],[[[367,156.6],[368,159.8],[365,160.8],[369.8,175.5],[403.7,164.5],[400.7,155.5],[392.2,158.2],[389.3,149.3]],21.6],[[[387.9,171.4],[390.5,178.6],[385.9,180.2],[389.2,189.7],[409.2,182.7],[403.3,166]],14.4],[[[398.1,189.5],[398.9,191.7],[395.9,192.8],[397.9,198.6],[394.6,199.8],[397,206.6],[415,200.4],[409.8,185.5]],18],[[[397.9,209.9],[403.3,224.7],[422.6,217.8],[417.2,202.9]],18],[[[409.6,230.2],[413.1,239.7],[427.3,234.5],[423.4,223.7],[411.7,227.9],[412.2,229.3]],14],[[[400.7,248.3],[403.9,257.8],[420.2,252.3],[417,242.8]],14],[[[383.8,252.5],[387.6,264],[397.6,260.8],[393.9,249.2]],10.5],[[[368.7,260.2],[370.3,265.9],[374.5,267.8],[384.9,264.6],[381.9,256]],17.5],[[[377.6,237.1],[380.4,245.7],[391,242.3],[388.2,233.7]],10.5],[[[362.8,243.4],[366.8,254.6],[378.3,250.5],[374.3,239.3]],14],[[[371,218.1],[372.1,221.3],[374.1,220.7],[374.9,223.1],[372.9,223.7],[374.7,229.3],[384.1,226.3],[380.4,215]],17.5],[[[357,224.7],[360,233.3],[369.7,230],[366.7,221.3],[364.6,222],[364.9,222.9],[361.6,224],[361.4,223.2]],17.5],[[[342.6,193.7],[345.4,202.5],[370.1,194.7],[367.3,185.9]],21.6],[[[346.4,162.4],[349.5,170.5],[360.9,166.3],[357.8,158.1]],17.5],[[[334.2,166.2],[337.2,175.5],[346.8,172.4],[343.7,163.1]],14],[[[356.5,141.5],[359.9,150.5],[373.2,145.5],[369.9,136.6]],14],[[[340.3,146.3],[343.1,154.1],[355,149.9],[352.2,142.1]],14],[[[325.8,147.5],[329,156.9],[340.8,152.9],[337.6,143.5]],10.5],[[[350.3,124.4],[354.4,135.6],[367.8,130.7],[363.6,119.5]],17.5],[[[334.9,128],[338.6,138.6],[349.1,134.9],[345.4,124.4]],14],[[[321.8,133.7],[324.9,142.8],[334.5,139.6],[331.4,130.5]],17.5],[[[375.1,90.8],[378.7,102.2],[366.8,106],[363.2,94.6]],17.5],[[[358.7,77.9],[360.4,83],[359,83.5],[362,92.3],[372.6,88.7],[367.9,74.8]],14],[[[344.3,101.1],[347.9,111.3],[359.8,107.2],[356.2,96.9]],7],[[[339.5,87.8],[342.9,97.8],[355.1,93.7],[351.7,83.6]],17.5],[[[321.4,90.3],[326.6,104.4],[336.3,100.9],[331.1,86.8]],7],[[[329.5,108.9],[333,118.1],[344.5,113.9],[341,104.7]],17.5],[[[312.9,113.9],[317.2,125.4],[330.7,120.4],[326.4,108.9]],7],[[[309.1,95.8],[307.3,98.9],[310.6,107.1],[323.2,102.5],[319.1,92.2]],14]],[[[[251.1,-898.2],[178.5,-799.1],[90.7,-667.7]],6],[[[48.3,-497.2],[29.3,-509.5],[2.4,-528.5],[-.4,-531.9],[-10.2,-555.1],[-21.8,-582.9],[-44.2,-642],[-50,-650.8],[-68.8,-707.7],[-98,-784.1]],6],[[[513.5,429.2],[498.4,387.5],[496.9,383.7],[495.9,380.9],[444.6,247.2]],6],[[[-383,750.2],[-539.9,233.3]],14],[[[-562.4,240],[-405.7,757.3]],14],[[[-539.9,233.3],[-553.1,188.9]],14],[[[-553.1,188.9],[-568.1,138.6],[-651,-136.5],[-700.6,-297.6]],14],[[[-575.9,196.3],[-562.4,240]],14],[[[207.6,988.6],[202.6,975.8],[184.8,929.8],[177.1,909.9],[153.7,849.4],[139.1,811.8],[122.3,768.5],[98.7,707.6],[88.7,681.5],[69.2,631.1],[62.6,614.3],[58.7,603.9]],6],[[[115,-315.8],[129.9,-346.8],[132.9,-352.6],[153.1,-393.2],[165.6,-422.2],[170.2,-440.6],[171.1,-447],[161.4,-478],[147.6,-514]],6],[[[364.6,-620.1],[441.7,-648.8]],6],[[[252.8,-556.2],[238.7,-536.5],[274.4,-470.3],[335.1,-494.4],[339.3,-491.8]],6],[[[455.3,-186.4],[450.9,-197.8],[431.6,-249.4],[413.5,-294.9],[391.5,-354.2],[385.8,-369.9],[369.7,-412.2]],6],[[[455.1,-617.5],[365.6,-583.7]],6],[[[-198.8,-744.1],[-178.3,-687.4],[-172.3,-671],[-125.2,-543.3],[-101,-482.2],[-76.6,-418.5]],6],[[[-40.9,-473.7],[-64.4,-533.8],[-75.8,-562.6],[-109.8,-658],[-151.9,-763.6]],6],[[[392.4,-506.9],[376.2,-550.4],[365.9,-572.7],[365.6,-583.7],[364.6,-620.1],[364.4,-639.8],[363.2,-702.1]],6],[[[141.2,-632.2],[164.8,-616.2],[201.3,-591.4],[252.8,-556.2],[277.8,-559.3],[310.6,-564.1],[328.9,-566.8],[365.9,-572.7]],6],[[[90.7,-667.7],[66.4,-683.1],[45.6,-675.4],[-44.2,-642],[-85.1,-652],[-109.8,-658],[-141.6,-665.5],[-172.3,-671]],6],[[[486.6,-526.2],[485.6,-534.8],[467.6,-583.5]],6],[[[376.2,-550.4],[467.6,-583.5],[502,-596.7],[542.2,-612.2],[621.1,-640.7]],6],[[[147.6,-514],[71.9,-482.7],[48.3,-497.2]],6],[[[363.2,-702.1],[441.7,-648.8],[446.2,-646.2],[455.1,-617.5],[467.6,-583.5]],6],[[[276,-835.8],[251.4,-795.5],[229.5,-763.8],[194.9,-713.9],[141.2,-632.2],[129.1,-614],[103,-576.8],[100.7,-573.4],[48.3,-497.2],[-8.3,-414.7],[4.8,-376],[12.7,-353],[15.4,-348.1],[27.1,-316.2]],6],[[[521.9,347.5],[538.4,312.2],[542.7,301.6],[545.1,290.6],[547.7,270],[550.8,244.4],[537.8,212.1]],4],[[[598.7,188.1],[579.3,136.1],[563.4,95],[562.5,92.8],[529.6,6.6]],6],[[[761.9,-153.1],[742.7,-122.6],[704.6,-66.5],[697.7,-60.4],[633.4,-34.2],[582.9,-14.2],[529.6,6.6],[456.8,34.2],[376.5,66.1]],6],[[[547.7,270],[563.9,270.1],[589.7,251.7],[599.5,243.9],[661.9,211.7],[670.8,206.4],[681.9,197.6],[687.7,188.7],[690.4,184.7],[709.5,146.1],[714.3,140.4],[731.2,90.8],[743.5,53.5]],6],[[[456.8,34.2],[507,165.3],[525.6,216.7]],4],[[[-333.5,-424.3],[-374.8,-408.6],[-380.9,-406.3],[-443.5,-382.6],[-483.9,-367.6]],4],[[[-519.8,-468.9],[-511.6,-472.4],[-500.8,-477.2],[-485,-483.2],[-447.3,-497.5],[-441.5,-499.6],[-389.1,-520.3],[-369.5,-527.9]],4],[[[-105.7,32.6],[-167.4,-130.9]],4],[[[-234,-437.2],[-249.7,-473.7],[-256.1,-490.4]],4],[[[-320.4,-393.4],[-271.8,-411.9],[-236.2,-424.6]],4],[[[-499.1,-637.6],[-494.5,-625.2],[-448.1,-499.5],[-447.3,-497.5]],4],[[[-369.5,-527.9],[-419,-650.9],[-424.9,-665.6]],6],[[[-201.4,-509.4],[-213.5,-505.1],[-256.1,-490.4]],4],[[[-320.4,-393.4],[-333.5,-424.3],[-339,-440.3],[-342.8,-455.4],[-361.9,-506.4],[-367.7,-523],[-369.5,-527.9]],6],[[[-149.1,49.6],[-152.9,40.2],[-154.6,36.1],[-167.3,2.8],[-208.5,-105.1],[-211.7,-113.5]],6],[[[-363.3,-59.7],[-372.2,-55.9],[-516.1,-5.5],[-523.3,-2.9]],6],[[[-496.3,-166.8],[-554,-145.1],[-596.9,-129]],4],[[[14.5,-176.1],[122.9,-218]],6],[[[46.7,-91.3],[178.7,-139.5],[280.6,-177.3]],6],[[[197.7,-85.2],[193.8,-96.2],[178.7,-139.5],[170.4,-168.1],[158.5,-197.6]],6],[[[25.9,-147.8],[158.5,-197.6],[188.1,-208.6],[261.1,-235.7],[337.5,-265.5],[366.5,-277],[373.7,-279.9],[413.5,-294.9],[455.6,-313.3],[462,-315],[484.1,-308.6],[509.8,-301.9],[523.8,-298.7],[532.7,-297.7]],6],[[[-53.6,-177.5],[-43.4,-181.6],[6.2,-200.9],[40.5,-214.1],[82.5,-228.8],[113,-238.6]],4],[[[40.5,-214.1],[24.1,-260.7]],4],[[[115,-315.8],[107.7,-328.5],[104.4,-333.7],[99.6,-336.8],[88.1,-337.6],[69.5,-332.7],[27.1,-316.2],[13.9,-311.5],[-29.8,-295.8],[-79,-276.8],[-90,-272.9]],6],[[[389.2,-139.7],[392.5,-131.5],[427.5,-41.7],[456.8,34.2]],4],[[[536.8,487.2],[568,475]],4],[[[582.6,517.8],[568,475],[571.2,473.7],[548.5,416.4]],4],[[[462.3,-168.2],[465.9,-158.3],[486.9,-107.7],[529.6,6.6]],6],[[[672.6,66.4],[652.3,127.4],[637.2,173.5],[598.7,188.1],[537.8,212.1],[525.6,216.7],[444.6,247.2]],6],[[[427.5,-41.7],[346,-10.2]],4],[[[-299.8,107.8],[-313.1,112.9],[-316.8,114.3],[-371.4,135.3],[-449.1,166],[-504.8,187.1],[-533.4,198],[-582.6,218.9],[-595.2,229.7]],16],[[[-286,-86],[-282.7,-77.6],[-244,20.8],[-225.9,67.8],[-225.1,69.7],[-222.3,77]],4],[[[515.4,869.4],[511.5,859.2],[493.4,812],[455.9,713.6],[440.7,671.9],[432.2,648.6]],6],[[[-724.4,-557.1],[-718,-557.7],[-711.6,-558.3],[-694.1,-561.7],[-675.7,-567],[-590.7,-598.5],[-583.6,-603.1],[-573.1,-609.9]],16],[[[-299.8,107.8],[-304.3,96.2],[-306.2,91.3],[-308.5,86.1],[-322.4,49.8]],10],[[[7.1,-10.9],[3.6,-24.4],[-4.7,-47],[-9.9,-60.6]],16],[[[160.7,-54],[234.3,-81.8],[291.5,-103.5],[307.1,-109.2],[326.8,-116.9],[389.2,-139.7],[462.3,-168.2],[488.7,-178.3],[565.8,-207.3],[701.4,-258.1],[716.2,-263.7],[737.2,-271.8],[772.8,-284.9],[808,-298.1],[812.9,-299.9],[830.7,-306.6]],16],[[[44.2,139.8],[61.3,184.9],[91.7,264.5],[111.5,311.1],[119.2,333.7]],16],[[[204.1,548.7],[182.1,557.2],[144.9,571.2],[125.5,578.6],[58.7,603.9],[51.6,606.6],[-10.6,630.2]],13],[[[-90.4,660.4],[-95.8,646.2],[-107.8,612],[-112.8,597.6],[-120.2,585.1],[-132.1,555.9]],10],[[[-137.9,-336.3],[-127.5,-306.8],[-114,-272.3],[-81.8,-190.4],[-73.1,-168.6]],16],[[[204.1,548.7],[210.9,568.9],[264,712.6],[268.2,724.6],[286.7,771.6]],16],[[[-573.1,-609.9],[-558.7,-615.3],[-528.9,-626.4],[-499.1,-637.6]],16],[[[-582.6,218.9],[-581.5,231.7],[-580.2,238.4],[-579.7,241.3],[-552.4,335.5],[-547.6,351],[-527.5,398.7],[-512.1,440.2],[-435.9,697.2],[-431.8,714.6],[-424.9,751.6],[-422.3,762.3],[-420.2,769.8],[-419.1,775.3],[-416.7,783.7]],6],[[[-631.8,244.9],[-627.5,259.6],[-614.7,303.3],[-598.8,351.4],[-583.8,406.5],[-569.7,456.2],[-551.8,516.3]],6],[[[-552.4,335.5],[-576,343],[-598.8,351.4],[-713.7,393.2],[-765.9,414],[-816.8,434.2],[-857.5,449.7],[-919.2,473.2],[-970.8,493.8],[-1021.5,514.1],[-1096,524.3],[-1151.6,531.8],[-1219.9,540.5]],6],[[[-551.8,516.3],[-571.7,570.6],[-584.6,605.7],[-595.3,634.7],[-596.8,639],[-599.5,646.3],[-601.4,651.4],[-624.9,716.3],[-608.5,772.9],[-588.2,839],[-585.4,848.2]],6],[[[676.8,-490.7],[605.6,-465.7],[574.9,-454.3],[538.5,-441],[529.8,-433.4],[523.2,-427],[493.1,-399.1]],6],[[[532.7,-297.7],[538.7,-298.8],[576.3,-313.3],[596.8,-321.2],[613.3,-327.6],[639.4,-337.4],[678.3,-352]],6],[[[472,-454.1],[421.1,-433.5]],6],[[[565.7,-402.3],[523.2,-427]],6],[[[486.6,-526.2],[476.6,-473.8],[472,-454.1],[479,-434],[493.1,-399.1]],6],[[[538.5,-441],[537.2,-480],[534.6,-544.7]],6],[[[196.5,-397.2],[194.6,-426.8],[194.8,-447.6],[197.9,-454.5],[204.3,-455.4],[210.7,-449.3],[230.8,-407.9],[280.7,-424.9],[250.1,-489.2],[228.2,-522.5]],4],[[[593.4,-500],[537.2,-480],[509.6,-478.4],[491.5,-470.8],[476.6,-473.8],[467.1,-476.4],[440.3,-471.8]],4],[[[318.7,-392.4],[309.1,-425.5],[310,-432.4]],4],[[[514.5,-344.3],[545.9,-355],[571.1,-356.9]],6],[[[484.1,-308.6],[490,-335.3],[467.7,-388.5]],4],[[[147,-210.7],[181.7,-225.1]],4],[[[161.4,-478],[91.6,-451.7],[-8.3,-414.7]],6],[[[-11.4,-246.5],[24.1,-260.7],[31.5,-263.4],[119.6,-298.4]],4],[[[91.6,-451.7],[105.4,-414.1]],6],[[[15.4,-348.1],[115.6,-385.5]],4],[[[170.2,-440.6],[105.4,-414.1],[4.8,-376]],6],[[[79.1,-38.3],[54.4,-34.8],[42.6,-33.9],[32.7,-34],[28.4,-34.3],[23.6,-35.4],[15.5,-38.4],[8.2,-42.4],[-.6,-49],[-9.9,-60.6]],5],[[[-178.3,-687.4],[-225.2,-670.6],[-239.4,-665.4]],6],[[[542.2,-612.2],[520,-675.1],[501,-686.7],[449.8,-722.7],[417.4,-744],[399,-756.1],[344.2,-793.2],[327.4,-804.4],[280.9,-837.4]],6],[[[-424.9,-665.6],[-432.3,-697.9],[-432.9,-710.8],[-432.9,-726.1],[-433.8,-738.7]],6],[[[-573.1,-609.9],[-580,-627],[-598.2,-679.5],[-613.9,-712.4],[-628.7,-721.1]],6],[[[-76.6,-418.5],[-44.7,-334.7],[-29.8,-295.8],[-11.4,-246.5],[6.2,-200.9],[14.5,-176.1],[25.9,-147.8],[30.2,-136.8],[46.7,-91.3]],6],[[[-265,200.1],[-258.3,197.7],[-216.4,182.6],[-190.8,177.4],[-184,176]],4],[[[-39.2,85.5],[6,197.8],[8.9,205]],4],[[[-216.5,90],[-211.4,102.5],[-184,176],[-172.1,208],[-169.6,214.9],[-153.9,257],[-151,264.9]],4],[[[-11.3,-3.8],[-61.6,16]],16],[[[-31.4,-55.8],[-30.6,-36.4],[-30.8,-27.1],[-31.2,-21],[-32.6,-14.8],[-35.2,-8.5],[-39.1,-2.2],[-45.5,3.4],[-61.6,16]],5],[[[170.4,-168.1],[222,-188.1],[270.1,-205.6]],4],[[[-77.6,-13.8],[-115.2,-112.4],[-116.8,-116.4],[-118.8,-120.1],[-121.2,-124],[-123.7,-128.1],[-126.2,-132],[-128.6,-134.1],[-131.5,-136.3],[-134.6,-143.8]],4],[[[-371.4,135.3],[-373.8,129.2],[-390.9,88.2],[-416.9,28.6],[-426.1,1.4]],4],[[[-379.7,83.6],[-390.9,88.2],[-531.3,143.4],[-554.9,91.4],[-546.9,64.2],[-526.8,68.8],[-485.9,54],[-416.9,28.6]],4],[[[-426.1,1.4],[-495.9,27.5],[-520.8,36.4]],4],[[[-426.1,1.4],[-380.3,-15.2],[-372.1,-13],[-365.9,-12.1],[-360.5,6.9],[-416.9,28.6]],4],[[[-546.9,64.2],[-546.2,58.5],[-540.7,15.8],[-537.6,8.6],[-534.8,1.9],[-523.3,-2.9]],4],[[[-335.3,-225.9],[-265.5,-253.3]],4],[[[-265.5,-253.3],[-219.2,-270.6],[-181.1,-285.5],[-138.4,-302.4],[-127.5,-306.8]],4],[[[228.3,329.5],[248.4,381.3],[298.1,511.8]],6],[[[159.2,148],[231.3,120.4],[262.5,109.1],[302.4,93.1]],6],[[[-573.1,-609.9],[-586.3,-609.5],[-594.1,-609.3],[-687.8,-576.4],[-721,-571.9]],16],[[[823.3,-328],[805.1,-321.3],[800,-319.4],[768.9,-307.9],[706.4,-283.6],[692.9,-278.3],[623.4,-251.1],[558.1,-225.5],[481.6,-196.5],[455.3,-186.4],[320.4,-133.1],[300.7,-125.6],[285.3,-119.3],[197.7,-85.2],[79.1,-38.3]],16],[[[-569.7,456.2],[-512.1,440.2]],6],[[[-580,640.8],[-576.5,651.8],[-560.5,702.5],[-558.4,708.9],[-557.7,711.3],[-555.5,718.2],[-555.3,718.9],[-545.6,749.5]],6],[[[-435.1,371.8],[-498,205.3],[-500,200]],6],[[[-308.2,540.9],[-301.5,538.5],[-233.7,514],[-165.7,489.3],[-157.7,486.4]],6],[[[-599.5,646.3],[-591,643.9],[-580,640.8]],6],[[[-444.4,178.3],[-441.7,185.4],[-389.2,322.5],[-381.7,342.1],[-378.6,350.2],[-370.6,372.3],[-361.1,398.4],[-359.1,403.9],[-354.5,416.5],[-341,453.1],[-335.1,469.1],[-333.1,474.6],[-331.4,479],[-314.4,524],[-310,536.7],[-308.2,540.9],[-305,548.5],[-302.9,554.1],[-281.3,611.5],[-276,625.2],[-269.5,641.5],[-263.1,657],[-245.8,700.3],[-242.3,709.1],[-239.3,716.6]],6],[[[369.2,275.3],[349.4,219.7],[327.8,162.6],[315.8,129.8],[302.4,93.1]],4],[[[262.5,109.1],[287.5,178.1]],6],[[[315.8,129.8],[389.3,101.9]],4],[[[313.5,338.4],[385.3,310.6]],4],[[[248.4,381.3],[319.7,354.8]],4],[[[357.9,151.3],[327.8,162.6]],4],[[[424.6,414.6],[498.4,387.5]],4],[[[37.1,405.1],[-32.9,219.8]],4],[[[251,903.6],[204.1,781.4],[189.2,742.5],[178.5,714.8],[129.2,587.6],[128.3,585.1],[125.5,578.6]],6],[[[349.4,219.7],[383,207.4],[402.9,262.1]],6],[[[197,247.8],[267.9,220.2]],4],[[[152.5,358.5],[193.1,342.6],[228.3,329.5],[298.9,303.3],[369.2,275.3],[370.6,274.7],[371.9,274.2],[402.9,262.1],[444.6,247.2]],6],[[[298.1,511.8],[359.8,676.2]],4],[[[503,622.3],[527.8,687.7],[533.4,700.2],[565.4,786.6]],4],[[[547.6,638.9],[536.1,608.4]],4],[[[542.7,301.6],[567,307],[576,307.1]],6],[[[521.9,347.5],[543.2,360.2],[545,361.8],[545.6,363.7],[545.6,365.7],[539.7,389.8],[539.1,394.2],[539.8,398.3],[544.6,407.2],[548.5,416.4]],4],[[[-99.1,-688.7],[-85.1,-652]],4],[[[7.6,-627],[18.6,-597.2]],4],[[[-64.4,-533.8],[-10.2,-555.1]],6],[[[-101,-482.2],[-69.2,-493.6],[-53.9,-454.2]],4],[[[-76.6,-418.5],[-68.3,-420.8],[-31.3,-418.2],[-8.3,-414.7]],6],[[[13.9,-311.5],[31.5,-263.4]],4],[[[-8.9,-346.4],[-32,-411.8],[-31.3,-418.2]],4],[[[-182.5,-521.5],[-174,-524.8],[-168.8,-526.8],[-125.2,-543.3],[-75.8,-562.6],[-45.7,-573.8],[-21.8,-582.9],[18.6,-597.2],[53.6,-609.6]],6],[[[715.9,-612.7],[701.6,-607.8],[652.7,-591.1],[641.6,-585.1],[608.6,-572.5],[571.6,-558.5],[534.6,-544.7],[523.3,-540.3],[486.6,-526.2],[426.5,-515.9],[392.4,-506.9]],6],[[[238.7,-536.5],[228.2,-522.5],[214.5,-509],[206.4,-496.8],[197.6,-483],[192,-472.7],[184.6,-452.4],[186.5,-430.9],[192.2,-408.2],[196.5,-397.2],[217.9,-341.9],[245.6,-275.3],[261.1,-235.7],[270.1,-205.6],[280.6,-177.3],[295.2,-139],[300.7,-125.6]],6],[[[90.7,-667.7],[53.6,-609.6],[-.4,-531.9],[-40.9,-473.7],[-53.9,-454.2],[-76.6,-418.5],[-114.5,-369.8],[-120.6,-363.4]],6],[[[90.7,-667.7],[141.2,-632.2]],6],[[[339.3,-491.8],[344.2,-490.2],[392.4,-506.9]],6],[[[392.4,-506.9],[403,-478.8],[421.1,-433.5]],6],[[[227.9,-632.3],[223.1,-648.4],[245.4,-680.9],[278.2,-729],[301,-762.3],[327.4,-804.4]],6],[[[147.6,-514],[190.8,-576.2],[201.3,-591.4]],6],[[[493.1,-399.1],[514.5,-344.3],[532.7,-297.7],[553.4,-238.5],[554.1,-236.4],[558.1,-225.5]],6],[[[421.1,-433.5],[403,-426.2],[369.7,-412.2]],6],[[[369.7,-412.2],[318.7,-392.4],[294.8,-382.7]],6],[[[294.8,-382.7],[314.7,-328.1],[337.5,-265.5]],6],[[[587.5,-411.6],[569.8,-402.7],[565.7,-402.3]],6],[[[467.7,-388.5],[463.7,-389.3],[460.9,-396.5],[456.1,-408.6]],4],[[[446.2,-646.2],[480.9,-660.8],[485.8,-667.1],[501,-686.7]],4],[[[105.4,-414.1],[115.6,-385.5],[129.9,-346.8]],4],[[[577.9,596.6],[552.8,529.6]],6],[[[444.6,247.2],[389.3,101.9],[376.5,66.1],[346,-10.2],[312.2,-96.4],[310.3,-101.1],[307.1,-109.2],[300.7,-125.6]],6],[[[159.2,148],[197,247.8],[228.3,329.5]],6],[[[298.9,303.3],[267.9,220.2],[231.3,120.4],[180.5,-4.5],[166.1,-40],[163.5,-46.8],[160.7,-54]],6],[[[369.2,485.4],[319.7,354.8],[313.5,338.4],[298.9,303.3]],6],[[[432.2,648.6],[369.2,485.4]],6],[[[618.1,273.6],[576,307.1],[562.6,331.5],[561.4,333.5],[561.1,334.9],[561.9,336.2],[590.9,359.6]],4],[[[540.1,-129.3],[582.9,-14.2]],4],[[[58.7,603.9],[54.4,592.3],[21.1,501.6],[-5.4,429.3],[-8.2,421.6]],6],[[[-228.8,294.6],[-236.3,300],[-315.4,327.9],[-363.1,344.7],[-378.6,350.2],[-435.1,371.8]],6],[[[11.5,3],[8.9,-4.3],[7.1,-10.9]],16],[[[-41.9,22.5],[-6.1,9.4]],16],[[[-11.3,-3.8],[-8.7,2.7],[-6.1,9.4]],16],[[[7.1,-10.9],[1.6,-8.7],[-1.7,-7.5],[-11.3,-3.8]],16],[[[507,165.3],[579.3,136.1]],4],[[[562.5,92.8],[616.2,73.3]],4],[[[-61.6,16],[-105.7,32.6]],16],[[[432.2,648.6],[359.8,676.2],[294.6,700.7],[281.6,705.6]],6],[[[188.2,459.8],[182.9,445.7],[152.5,358.5],[131.7,303.8],[112.7,256.6],[101.1,233.8]],16],[[[218.4,543.7],[245.6,532.8],[298.1,511.8],[369.2,485.4],[440.9,457.2],[484.5,440.9],[513.5,429.2],[548.5,416.4]],13],[[[204.1,548.7],[209.4,546.8],[218.4,543.7]],13],[[[182.9,445.7],[171.8,437.4],[155.2,397.2],[134.8,342.8],[120.9,307.7],[108.1,258.4],[101.1,233.8]],4],[[[-6.1,9.4],[1.8,6.5],[5.6,5.1],[11.5,3]],16],[[[-550.5,-547],[-560,-543.4],[-695.4,-492.6],[-691.1,-479.2],[-579.7,-519.6]],4],[[[-149.1,49.6],[-222.3,77]],16],[[[-79.8,237.9],[-98,186],[-99.3,182.3],[-111.5,152.2],[-119.8,130.2],[-141.7,75.5],[-146.6,62.8]],6],[[[61.3,184.9],[47.8,190.1],[8.9,205],[-26,217.4],[-32.9,219.8],[-79.8,237.9],[-144.3,262.3],[-151,264.9],[-157.5,267.3],[-178.4,275.3],[-228.8,294.6]],6],[[[-160.8,477.2],[-152.1,474],[-141,469.8],[-83.8,448.4],[-8.2,421.6],[37.1,405.1],[77.7,388.3],[129.8,366.7]],6],[[[-8.2,421.6],[-21.3,389.8],[-43,337.5],[-47.8,324.3],[-70.5,263],[-79.8,237.9]],6],[[[-222.3,77],[-284.3,101.7],[-287.8,103.1],[-299.8,107.8]],16],[[[8.9,205],[41.1,290.7],[77.7,388.3],[141.5,559.3],[144.9,571.2]],4],[[[-151,264.9],[-147.8,273.7],[-116.1,362],[-112.1,372.7],[-87.3,438.9],[-83.8,448.4]],4],[[[-73.1,-168.6],[-85.9,-163.5],[-134.6,-143.8],[-167.4,-130.9],[-211.7,-113.5]],6],[[[-167.4,-130.9],[-168.9,-134.9],[-219.2,-270.6]],4],[[[-219.2,-270.6],[-271.8,-411.9]],4],[[[-105.7,32.6],[-149.1,49.6]],16],[[[-236.2,-424.6],[-190.5,-441.4],[-180.3,-445]],4],[[[-181.1,-285.5],[-137.8,-174.6],[-135.6,-169.5],[-135,-167],[-135.9,-161.8],[-136.6,-158.6],[-137.5,-155.9],[-137.9,-154],[-137.2,-150.5],[-134.6,-143.8]],4],[[[-256.1,-490.4],[-261.5,-494.6],[-269.6,-497.7],[-285.6,-496.8],[-303.4,-496.7],[-310.8,-497.6],[-319.6,-500.4],[-324.9,-502.8],[-330.2,-506.4],[-336.4,-511.1],[-344.1,-517.9],[-353,-524.5],[-360.9,-531.8],[-369.5,-527.9]],4],[[[-322.4,49.8],[-316.6,47.6],[-283.8,34.5],[-277,32.2],[-244,20.8]],4],[[[-277,32.2],[-277.7,28.8],[-277.7,24.1],[-276.5,20.6],[-273.7,17.5],[-269.6,16.1],[-264.7,16.6]],4],[[[-322.4,49.8],[-360.4,-52],[-362.6,-57.7],[-363.3,-59.7],[-365.5,-65.1],[-417.7,-196.3],[-424.1,-212.8],[-429.2,-225.9],[-430.9,-230.4],[-443.1,-262],[-452.5,-286.2],[-457.7,-299.8],[-466,-321.2],[-467.4,-324.8],[-471,-334.2],[-473.9,-341.8],[-483.9,-367.6],[-499,-413.9],[-502.3,-423.8],[-511.3,-447.1],[-514.8,-456.1],[-519.8,-468.9],[-525.2,-483],[-536.1,-511],[-550.5,-547],[-561.8,-578.5],[-568.3,-596.7],[-573.1,-609.9]],10],[[[79.1,-38.3],[57.7,-29.9],[7.1,-10.9]],16],[[[-9.9,-60.6],[-24,-98.5],[-40,-142.2],[-53.6,-177.5],[-55.9,-183.4],[-67.4,-213.8]],16],[[[119.2,333.7],[129.8,366.7],[194.6,526],[204.1,548.7]],16],[[[-6.1,9.4],[3.3,35.1],[10.9,55.1]],16],[[[-288.3,-718.6],[-279.3,-696.8],[-235.6,-616.5],[-225.9,-590.4],[-213.8,-545.7],[-201.4,-509.4]],16],[[[-138.3,-409.4],[-154.8,-446.8],[-167.8,-481.7],[-182.5,-521.5],[-224.8,-627.2],[-239.4,-665.4],[-254.1,-704.9],[-262.5,-727.8]],16],[[[218.4,543.7],[209.3,521.2],[188.2,459.8]],16],[[[101.1,233.8],[79.3,180.2],[34.8,66.7],[28.7,50.1]],16],[[[268,669.6],[254.2,633.3],[237.9,591.8],[226.2,563.6],[218.4,543.7]],16],[[[-201.4,-509.4],[-180.3,-445],[-162.7,-399],[-137.9,-336.3]],16],[[[-67.4,-213.8],[-90,-272.9],[-115.3,-344.8],[-120.6,-363.4],[-138.3,-409.4]],16],[[[-551.8,516.3],[-517.8,624],[-502.9,673.4],[-500.2,682],[-488.2,721.8],[-486.1,728.8],[-481.6,741.4],[-477.7,755.7],[-471.9,776.9],[-469,786.9],[-467.2,793.3],[-464.7,802.1]],6],[[[-604.4,138.3],[-586.8,209],[-582.6,218.9]],10],[[[-265.5,-253.3],[-282.4,-296.7],[-289.5,-313.3],[-306.4,-355.8],[-315.7,-380.6],[-320.4,-393.4]],6],[[[-73.1,-168.6],[-67.4,-154.3],[-46.5,-97.1],[-37,-70.6],[-31.4,-55.8],[-15.8,-16.1],[-11.3,-3.8]],16],[[[-364.2,-688.5],[-357.7,-671.9],[-342,-631.7],[-330.6,-602.7]],4],[[[-330.6,-602.7],[-300.8,-523.6],[-300.4,-518.5],[-300.6,-514],[-300.7,-511.1],[-301.3,-505.8],[-303.4,-496.7]],4],[[[-235.6,-616.5],[-257.5,-609.4],[-294.9,-596],[-299.2,-597.4],[-307.6,-600.1],[-310,-601],[-313.3,-602.1],[-318.9,-604.4],[-321.8,-605.8],[-323.5,-608.1],[-330.6,-626.2]],4],[[[-318.7,-588.6],[-317.6,-586],[-316.7,-585.1],[-315.6,-584.4],[-314.1,-583.8],[-312.8,-583.5],[-311.3,-583.4],[-309.6,-583.7],[-308,-584.1],[-306.5,-584.9],[-304.8,-587],[-304.3,-588.5],[-304.3,-590.1],[-304.8,-592.7],[-305.9,-594.9],[-306.8,-596.4],[-310,-601]],4],[[[-321.8,-605.8],[-330.6,-602.7]],4],[[[-330.6,-626.2],[-332.6,-627.7],[-334.2,-629],[-335.3,-630],[-337.2,-630.9],[-339.5,-631.4],[-342,-631.7]],4],[[[-330.6,-626.2],[-330.9,-628.3],[-332.2,-632.7],[-336.2,-644.2]],4],[[[-499.1,-637.6],[-424.9,-665.6],[-364.2,-688.5]],16],[[[373.7,-279.9],[352,-342.5],[314.7,-328.1]],6],[[[188.1,-208.6],[181.7,-225.1],[132.9,-352.6]],6],[[[-44.7,-334.7],[-8.9,-346.4],[12.7,-353]],4],[[[455.6,-313.3],[440.7,-349.8]],4],[[[366.5,-277],[390.7,-216.6]],4],[[[431.6,-249.4],[504.5,-281],[509.8,-301.9]],4],[[[-310,536.7],[-327.2,542.7],[-342,547.8],[-398.1,567.2],[-400.5,567.5],[-402,567],[-403.3,565.6],[-406.1,556.2]],6],[[[-331.4,479],[-348,484.2],[-327.2,542.7]],4],[[[552.8,529.6],[536.8,487.2]],6],[[[536.8,487.2],[513.5,429.2]],6],[[[548.5,416.4],[594.9,399],[598,397.6],[667.3,372],[733.8,346.3],[738.7,344.4],[743,342.7],[826.7,310.4],[828.7,309.6],[886.1,287.5],[937,268.4],[1011.6,240.8],[1032.4,232.3]],13],[[[536.1,608.4],[503,622.3],[432.2,648.6]],6],[[[34.8,66.7],[70.2,-12.3],[74.2,-21.2]],5],[[[-651.9,-53.1],[-575.9,196.3]],14],[[[-580,640.8],[-517.8,624]],6],[[[391.5,-354.2],[423,-366.7],[423.9,-369],[403,-426.2]],4],[[[277.8,-559.3],[291.8,-521],[296.4,-519],[324.5,-530.5]],4],[[[364.4,-639.8],[326.7,-638.5],[309.3,-638]],4],[[[328.9,-566.8],[326.7,-638.5]],4],[[[164.8,-616.2],[220,-697.5]],4],[[[-45.7,-573.8],[-62.7,-616.1]],6],[[[53.6,-609.6],[103,-576.8]],4],[[[-31.3,-418.2],[-29.5,-423.7],[29.3,-509.5]],4],[[[309.3,-638],[304,-639.5],[273.9,-660.7],[245.4,-680.9]],4],[[[309.3,-638],[275.1,-589.1]],4],[[[565.7,-402.3],[571.1,-356.9],[576.3,-313.3]],6],[[[523.3,-540.3],[502,-596.7]],4],[[[386.2,-736.7],[485.8,-667.1]],4],[[[330.4,-742.8],[273.9,-660.7]],4],[[[129.1,-614],[170.6,-583.4]],4],[[[552.8,529.6],[582.6,517.8]],4],[[[495.9,380.9],[509.8,373.4],[521.9,347.5]],4],[[[440.9,457.2],[424.6,414.6],[385.3,310.6],[371.9,274.2]],6],[[[122.9,-218],[116.4,-225.1],[113,-238.6],[119.5,-271],[120.9,-283.9],[119.6,-298.4],[115,-315.8]],6],[[[158.5,-197.6],[152.6,-208],[147,-210.7],[122.9,-218]],6],[[[479,-434],[512.8,-446.2],[515.6,-446.4],[517.6,-445.5],[529.8,-433.4]],4],[[[440.3,-471.8],[432.9,-489.1],[403,-478.8]],4],[[[460.9,-396.5],[447.5,-391.1]],4],[[[467.7,-388.5],[493.1,-399.1]],4],[[[310,-432.4],[314.1,-436.5],[354.9,-451.2]],6],[[[201.3,-591.4],[220.8,-620.1]],4],[[[-571.7,570.6],[-565.1,573.7],[-563.2,576.7],[-562,581.2],[-561.4,584.8],[-562.3,588.7],[-573.8,615.1]],4],[[[-584.6,605.7],[-599.6,600.6],[-642,586.1],[-643.3,584.4],[-643.8,582.8],[-643.7,581.2],[-631.1,551.5],[-626,550.9],[-624.5,550.6],[-622.7,549.8],[-620.9,549],[-619.6,546.9],[-604.6,509.4],[-601.5,506.1],[-597,503.8],[-591.5,502.8],[-583.9,504.2],[-566.6,510.1],[-565.6,511.5],[-564.9,512.9],[-564.8,514.2],[-599.6,600.6]],4],[[[-315.4,327.9],[-292.9,390.5],[-283.8,414.2],[-282.2,415.8],[-279.6,417.2]],4],[[[-116.1,362],[-103.1,358.4],[-101.6,358.7],[-99.8,360],[-75.9,420.9],[-74.8,422.6],[-73.1,423.8],[-70.5,424.7],[-68.2,425.2],[-66.1,425.3],[-36.3,415.3],[-34.9,414.1],[-34.1,412.9],[-33.4,410.7],[-33.3,409.4],[-56.9,348.4],[-57.5,346.1],[-57.5,345.1],[-57.4,344],[-56.5,343.3],[-43,337.5]],4],[[[-41.9,22.5],[-32.8,24.9],[-22.3,27.3],[-14.9,30.4],[-6.8,35.9],[-1.1,40.7],[10.9,55.1]],5],[[[-265.5,-253.3],[-258.3,-233.9],[-247.4,-206.4],[-213.9,-119.1],[-211.7,-113.5]],6],[[[28.7,50.1],[32,35.8],[32.8,32.8],[37.8,18.9],[42.8,8.7],[51,-2.7],[62.5,-16.6]],5],[[[180.5,-4.5],[253.7,-31.8]],4],[[[-466,-321.2],[-523.7,-300.4],[-527.8,-303.2],[-540.1,-298.9]],4],[[[-473.9,-341.8],[-546.2,-315.7]],4],[[[-491.7,-168.5],[-495.1,-175.6],[-498.2,-176.4],[-501.3,-176.6],[-511.9,-172.5]],4],[[[-342.8,-455.4],[-360,-449.8],[-367,-442.4],[-374.3,-436],[-381.6,-434],[-392.6,-429.1]],4],[[[-380.9,-406.3],[-385.7,-421.5],[-394.1,-423.4]],4],[[[-452.5,-286.2],[-389.7,-309.9]],4],[[[62.5,-16.6],[74.2,-21.2],[99,-30.5],[160.7,-54]],16],[[[28.7,50.1],[11.5,3]],16],[[[11.5,3],[36.1,-6.5],[62.5,-16.6]],16],[[[-166.8,689.4],[-170.3,681.2],[-190.7,631.8]],4],[[[-211.7,-113.5],[-286,-86],[-349.9,-63.7],[-360.6,-60],[-363.3,-59.7]],6],[[[-131.2,675.9],[-134.6,667.4],[-138.7,656.1]],4],[[[-138.7,656.1],[-135.3,650.5],[-119.2,643.7],[-130.8,609],[-182.3,628.9]],4],[[[-389.2,322.5],[-385.2,320.8],[-382.2,319.1],[-380.4,317.3],[-379.3,315.2],[-379.2,313],[-379.5,310],[-380.9,303.5],[-388.4,284.9],[-401,252.1],[-423.7,193.6],[-380.2,176.9],[-363.7,171],[-359.7,170.3],[-355.1,170.3],[-351.6,170.5],[-347.5,170.6],[-344.9,171.5],[-342.9,173.5],[-337.9,184.9],[-322.1,223.9]],4],[[[-379.3,315.2],[-374.7,306.3],[-365.3,289.6],[-363.5,286.7],[-360.4,284.7],[-358,283.8],[-355.6,282.9],[-341,277.1],[-329.3,272.8],[-309.7,265.1],[-305.3,261.6],[-303.7,259.2],[-302.2,254.2],[-301.3,249],[-302.1,244.6],[-305.2,235.9],[-307.7,228.9],[-309.8,227.4],[-321.2,231.2],[-322.3,232.7],[-320.7,237.2],[-318.7,238.5],[-307.6,235],[-305.2,235.9]],4],[[[-379.3,315.2],[-377,315.9],[-374.3,318.6],[-367.2,338.6],[-366.4,341.1],[-347.3,334.3],[-312.5,321.1],[-282.6,309.1],[-284.5,304.8],[-295.4,277.1],[-295.9,274.2],[-295.6,269],[-295.9,264.2],[-296.7,260.4],[-301.3,249]],4],[[[-358,283.8],[-362.5,271.1]],4],[[[-355.6,282.9],[-352.5,292.5]],4],[[[-341,277.1],[-345.4,265.2]],4],[[[-329.3,272.8],[-325.9,282.8]],4],[[[-389.2,322.5],[-393.5,324.4],[-397,324.4],[-398.8,324.4],[-401.8,322.6],[-406,319.5],[-408.3,316.8],[-409.9,313]],4],[[[-401.8,322.6],[-405.3,322.6],[-435.3,334.3],[-439,323.4],[-409.9,313]],4],[[[-397.8,333.7],[-423.7,343.6],[-427.9,345.2],[-423.5,357.9],[-393.4,346.6],[-397.8,333.7],[-398.2,331.1],[-398.1,328.6],[-397,324.4]],4],[[[-427.9,345.2],[-434.3,347.2]],4],[[[-423.5,357.9],[-429.6,360.2]],4],[[[-439,323.4],[-448.3,300.3],[-450.2,294.8],[-450.3,292.3],[-449.9,290.1],[-448.7,288.7],[-444.6,287],[-429.4,282.2],[-427.2,282.5],[-424.4,282.8],[-418.4,280.8]],4],[[[-418.4,280.8],[-401.8,322.6]],4],[[[-348.6,413.8],[-343.5,411.5],[-342.3,410.3],[-340.9,407.5],[-339.4,404.5],[-339.3,403.1],[-339.2,402.4],[-339.7,398.9],[-344.5,387.4]],4],[[[-330.2,400],[-321.2,396.8],[-315.4,411.3]],4],[[[-341.7,421.3],[-329.4,416.6],[-315.4,411.3],[-313.4,409.8],[-311.8,408],[-309.7,404.9],[-308.8,402.6],[-307.9,399.8],[-306.4,397.6],[-304.1,395.4],[-292.9,390.5]],4],[[[-298.9,416.5],[-306.4,397.6],[-308.6,395.5],[-310.5,392.4],[-314.9,380.8]],4],[[[-329.4,416.6],[-324.3,431]],4],[[[-309.2,424.7],[-324.3,431],[-327.4,431.6],[-335.7,434.9]],4],[[[-263.1,657],[-258.9,655.5],[-251.7,652.9]],4],[[[-107.8,612],[-98.6,608.3],[-74.8,598.6]],4],[[[-132.1,555.9],[-119.5,551.5],[-90.7,541.3]],4],[[[-132.1,555.9],[-141.8,559.7],[-156.4,565.4]],4],[[[-198.1,375.6],[-207.3,378.6],[-215,381.1]],4],[[[90.2,605.3],[87.5,610.1],[85.8,614.1],[83.4,621.4],[81.1,628.9],[80.5,633],[77.6,634.2],[70,612.5],[68.6,608.8],[89.4,601.9],[93.3,600.6],[90.2,605.3]],6],[[[-21.3,649.5],[-21.5,647.6],[-21.2,646],[-21.1,645.2],[-20.6,643.3],[-18.8,638.9],[-16.6,635.6],[-14.2,633.2],[-10.6,630.2]],4],[[[-18.9,656.2],[-21.3,649.5]],4],[[[-40.5,641.5],[-35.2,641.9],[-32.2,642.3],[-28.9,643.5],[-26.2,644.9],[-24.1,646.1],[-22.4,647.8],[-21.3,649.5]],4],[[[49.1,639.3],[65.6,632.6],[69.2,631.1]],4],[[[-337.5,145],[-337.2,145.9],[-333.7,155],[-332.2,156.5],[-330.1,157.8],[-326.9,157.9],[-323.5,156.4],[-318.8,154.8],[-313.6,153.9],[-310.6,153.6],[-308.5,153.6],[-305.3,154.3],[-301.7,155.6],[-292,160],[-302.1,135.9],[-303.6,134.9],[-305.4,134.4],[-307.1,133.1],[-337.5,145]],6],[[[-335.1,469.1],[-345.3,472.1],[-352.4,474.9],[-362.2,479.4],[-373.2,485.5],[-373.8,485.9],[-380.9,489.1]],4],[[[-412.7,399.1],[-413.3,395.6],[-414.9,392.4],[-417.4,389.8],[-420.6,388.2],[-424.1,387.6],[-425.7,387.8],[-427.6,388.1],[-429.2,388.7],[-430.9,389.6],[-433.5,392.1],[-435.2,395.2],[-435.9,398.7],[-435.4,402.3],[-434.4,404.8],[-432.7,407],[-430.6,408.8],[-428.2,410],[-425.5,410.6],[-422.7,410.5],[-420,409.8],[-418.3,415.1],[-413.1,413.1],[-410.1,412],[-408.8,411.6],[-408,409.9],[-404.2,408.3],[-400.4,407.5],[-397.2,407.5],[-393.5,407.5],[-389.3,408.1],[-383.8,408.6],[-380,408.4],[-376.2,407.4],[-370.9,406.1],[-364.5,403.3],[-365.7,400.1],[-367,396.6],[-381.8,401.4],[-386.1,402.1],[-388.8,402],[-393.2,401.7],[-396.7,401.3],[-401,400.5],[-404.5,400],[-408.8,399.3],[-409.8,399.2],[-410.8,399.1],[-411.6,399.1],[-412.7,399.1]],6],[[[-425.7,387.8],[-430.5,374.2],[-433.9,375.2],[-435.9,375.8],[-430.9,389.6],[-429.2,388.7],[-427.6,388.1],[-425.7,387.8]],6],[[[-354.5,416.5],[-348.6,413.8]],4],[[[-40.5,641.5],[-77.2,655.4],[-90.4,660.4]],13],[[[-10.6,630.2],[-26.2,636.8],[-40.5,641.5]],13],[[[-341,63.1],[-375.9,76.5],[-378.1,77.7],[-379.4,79.2],[-379.9,81.4],[-379.7,83.6],[-378.5,84.6],[-376.4,85],[-373.6,84.3],[-342.1,73],[-335.9,71.1]],4],[[[-495.9,27.5],[-485.9,54]],4],[[[-554.9,91.4],[-557.5,76.5],[-569.8,29.1],[-569.8,28.1],[-569.3,26.8],[-568.5,25.9],[-567.1,25.2],[-555.6,21.8],[-542.3,17.8],[-541.4,17.2],[-540.7,15.8]],4],[[[-555.6,21.8],[-551.6,37.9],[-546.2,58.5]],4],[[[-534.8,1.9],[-538.4,2.6],[-541.5,2.8],[-546.8,1.6],[-551.9,.2],[-555.6,-.1],[-562.3,-.2]],4],[[[-429.2,-225.9],[-416.7,-230.5],[-413.4,-231.6],[-411,-233.1],[-407.2,-235.7],[-356.7,-255.1]],4],[[[-372.1,-13],[-372.8,-10.1],[-373.9,-8.4],[-393.1,-1.4]],4],[[[-279.6,417.2],[-277.7,417.7],[-275.1,417.4],[-270.8,416.7],[-207.6,392.1],[-202.9,390.3],[-193.9,386.8]],4],[[[-189.2,399.6],[-163.3,388.8],[-159.7,386.7],[-157.7,385.1],[-157.1,383],[-157.8,379.6],[-158.8,376.5]],4],[[[-132.1,555.9],[-136.7,543.5],[-152.5,499.9],[-154.3,495.1],[-157.7,486.4],[-160.8,477.2],[-173.2,443.3],[-176.6,434],[-189.2,399.6],[-193.9,386.8],[-198.1,375.6],[-228.8,294.6],[-265,200.1],[-287.1,141.6],[-289.3,136],[-290.8,131.8],[-295.2,120.3],[-297.4,114.3],[-299.8,107.8]],10],[[[-116.8,69.9],[-111.3,69.3],[-103.3,66.8],[-91.1,61.9],[-59.6,49.4],[-55,60.2],[-68.8,66.4],[-63.6,79.9],[-82.1,87.1],[-106.5,96.6],[-116.8,69.9]],6],[[[-61.1,29.9],[-55.1,46.1],[-39.2,85.5]],4],[[[-341,453.1],[-334.2,450.4]],4],[[[-173.2,443.3],[-181.7,446.1],[-183.4,446.5],[-186.8,447.5],[-189.4,447.6],[-195.1,445.1],[-194.5,440.9],[-193.9,437.3],[-193.5,433.8],[-193.5,433.4],[-193.5,430.6],[-194.3,426],[-205.1,397.3],[-226.2,404.9],[-227.3,406],[-228.8,408.2],[-229.6,409.4],[-230.2,410.2],[-252.7,419.1]],4],[[[-373.2,485.5],[-375.9,480.3],[-377.9,477.6],[-378.9,476.9],[-379.7,476.4],[-380.4,476],[-382.1,473.9],[-383.5,472],[-385.3,468.8],[-396.2,440.3]],4],[[[-417.7,-196.3],[-426.5,-193],[-471.3,-176.2],[-491.7,-168.5],[-496.3,-166.8]],4],[[[-182.3,628.9],[-168.9,663.6],[-145.5,654.8],[-138.7,656.1]],4],[[[-295.2,120.3],[-284,116],[-279.5,114.2],[-216.5,90],[-146.6,62.8],[-61.1,29.9],[-41.9,22.5]],16],[[[-595.2,229.7],[-581.5,231.7],[-531.7,212.3],[-500,200],[-444.4,178.3],[-315.4,128.1],[-311.9,126.8],[-308.5,125.5],[-295.2,120.3]],16],[[[10.9,55.1],[27.8,98.2],[44.2,139.8]],16],[[[-485,-483.2],[-486,-485.9],[-492.5,-504.2]],4],[[[-225.9,-590.4],[-208.4,-557.6],[-195.1,-524.5],[-180.5,-484],[-149.5,-405.5],[-139.8,-375.4],[-130.3,-338.9],[-126.4,-324.9],[-121.4,-306.2],[-114,-272.3]],4],[[[-55.9,-183.4],[-69.1,-205.3],[-87,-238.8],[-97.7,-267.9],[-106.4,-291.4],[-125.5,-340.8],[-138.3,-384.9],[-145,-406.9],[-154.8,-446.8]],4],[[[27.8,98.2],[44.5,122.9],[65,160.2],[83,203.7],[104.2,259.8],[117.2,309],[118.7,323.6],[119.2,333.7]],4],[[[204.1,548.7],[214.6,567.9],[222.6,579.9]],4],[[[222.6,579.9],[242.3,622.5],[277.1,720.9],[281.9,744],[286.7,771.6]],4],[[[57.7,-29.9],[57,-26.8],[56.1,-25.4],[53.6,-24.4],[31.4,-16.3],[30.1,-15.2],[28.7,-13.3],[28.3,-10.8],[29.3,-8.7],[30.5,-7.9],[32.3,-7.4],[36.1,-6.5]],5],[[[-236.2,-424.6],[-181.1,-285.5]],4],[[[-236.2,-424.6],[-234,-437.2]],4],[[[369.7,-412.2],[354.9,-451.2],[340.3,-489.4],[339.3,-491.8],[337.8,-495.5],[324.5,-530.5],[310.6,-564.1]],6],[[[310.6,-564.1],[275.1,-589.1],[233.2,-619.6],[227.9,-632.3]],6],[[[563.4,95],[532,107.4],[538.4,123.4]],4],[[[565.8,-207.3],[569.8,-196.3],[586.6,-150.8],[589.6,-148]],6],[[[589.6,-148],[540.1,-129.3],[486.9,-107.7]],6],[[[302.4,93.1],[376.5,66.1]],6],[[[234.3,-81.8],[237.3,-74],[253.7,-31.8],[302.4,93.1]],4],[[[79.3,180.2],[159.2,148]],6],[[[159.2,148],[108.6,15.5],[112.6,8.1],[105.4,-11.8]],6],[[[577.9,596.6],[538.7,605.4],[536.1,608.4]],6],[[[14.7,-78.8],[46.7,-91.3]],6],[[[46.7,-91.3],[61.5,-53.7]],6]]]});function Kl(n,t){let e=document.createElement("canvas");e.width=e.height=n;let i=e.getContext("2d");t(i,n);let s=new vn(e);return s.colorSpace=Re,s.wrapS=s.wrapT=Ui,s.anisotropy=n>1024?4:1,s}function O4(n){return Kl(512,t=>{let e=["#365467","#466175","#3d5366","#4e5155","#536b7a","#436071"][n],i=["#9eaab2","#212f3c","#c1b9ac","#9c9389","#455060","#bbc0bf"][n];t.fillStyle=i,t.fillRect(0,0,512,512);let s=[47,62,38,46,57,42][n],r=[26,30,31,22,29,26][n];for(let a=0;a<512;a+=32)for(let o=0;o<512;o+=64)t.fillStyle="#151d29",t.fillRect(a,o,r+1,s+2),t.fillStyle=rn()>.935?Mo(["#ffcb84","#fff3d2","#ffd896"]):e,t.fillRect(a+2,o+2,r-2,s-2),t.fillStyle="rgba(6,14,25,"+rn()*.54+")",t.fillRect(a+1,o+1,r-1,s-1),t.fillStyle="rgba(219,242,255,"+rn()*.25+")",t.fillRect(a+2,o+2,r-2,rn()*(s-4)),t.fillStyle="#ffffff70",t.fillRect(a,o+s+2,32,1),n%2===1&&(t.fillStyle="#172331",t.fillRect(a,o+s*.64,32,2))})}function qh(n,t=!1){let e=i=>{n.beginPath(),i.forEach(([s,r],a)=>a?n.lineTo(s,r):n.moveTo(s,r)),n.stroke()};n.fillStyle=t?"#0a151ad9":"#80848a",n.fillRect(-640,-640,1280,1280),n.lineCap="round",n.lineJoin="round";for(let i=0;i<2;i++)for(let[s,r]of $l)n.strokeStyle=i?t?"#506676":"#424851":"#939498",n.lineWidth=i?r:r+4,e(s);if(!t){n.lineCap="butt";for(let[i,s]of $l)if(!(s<8))for(let r=1;r<i.length;r++){let[a,o]=i[r-1],[l,c]=i[r],u=Math.hypot(l-a,c-o);n.save(),n.translate(a,o),n.rotate(Math.atan2(c-o,l-a)),n.strokeStyle="#dadcd9",n.lineWidth=.23,n.setLineDash([4,5]);let f=Math.round(s/3.4);for(let d=1;d<f;d++)e([[0,s*d/f-s/2],[u,s*d/f-s/2]]);n.restore()}n.save(),n.rotate(-.368),n.fillStyle="#414852",n.fillRect(-17.5,-20,35,40);for(let i=0;i<4;i++){n.rotate(Math.PI/2);for(let s of[2.5,6,9.5,13])n.fillStyle="#e1e4e3",n.fillRect(s-.26,34,.52,5),n.beginPath(),n.moveTo(s-1.15,34),n.lineTo(s,31),n.lineTo(s+1.15,34),n.fill()}for(let i=0;i<4;i++){n.rotate(Math.PI/2),n.fillStyle="#dadbd7";for(let s=-16;s<=16;s+=1.35)n.fillRect(s,-26,.74,5);n.fillRect(-16,-28,15,.5),n.fillStyle="#eda84e",n.fillRect(-.21,-560,.42,532)}n.restore();for(let i=0;i<18e4;i++)n.fillStyle=rn()>.5?"#10161d11":"#ffffff0a",n.fillRect(rn()*1280-640,rn()*1280-640,.7,.7)}}function z4(){return Kl(1024,n=>{let t=["\uBA54\uAC00 \uCEE4\uD53C","\uAC15\uB0A8 \uC2A4\uD018\uC5B4","\uD55C\uBE5B \uC99D\uAD8C","\uC11C\uC6B8 \uC57D\uAD6D","PC  ARENA","\uAC15\uB0A8  \uCE58\uACFC","\uB178\uB798\uBC29","K - MART","\uD0DC\uC591 \uC740\uD589","\uB3C4\uC2DC \uC11C\uC810","24\uC2DC \uD3B8\uC758\uC810","\uC2A4\uD3EC\uCE20 \uC13C\uD130","\uC11C\uC6B8 \uBE4C\uB529","\uD55C\uAC15 \uBD80\uB3D9\uC0B0","\uAC15\uB0A8 \uD638\uD154","\uD14C\uD5E4\uB780\uB85C"];n.textAlign="center",n.textBaseline="middle",n.font="bold 55px KR, sans-serif",t.forEach((e,i)=>{let s=Math.floor(i/2)*128,r=i%2*512;n.fillStyle=["#f9bc34","#085872","#162434","#0b7869","#16152b","#1d6393","#bc2a3b","#db6c20"][i%8],n.fillRect(r,s,512,128),n.fillStyle=i%8?"white":"#21170c",n.fillText(e,r+256,s+64,480),n.fillRect(r+16,s+15,480,3)})})}function Xh(n,t,e,i){let s=!1;for(let r=0,a=n.length-1;r<n.length;a=r++){let[o,l]=n[r],[c,u]=n[a],f=c-o,d=u-l;l>e!=u>e&&t<f*(e-l)/d+o&&(s=!s);let h=Math.max(0,Math.min(1,((t-o)*f+(e-l)*d)/(f*f+d*d||1)));if((o+f*h-t)**2+(l+d*h-e)**2<i*i)return!0}return s}function Jd(n){let t=new Ge({vertexColors:!0,side:Be}),e=Array.from({length:6},(P,N)=>new Ge({map:O4(N),vertexColors:!0,side:Be}));e.push(t,new ye({map:z4(),side:Be,vertexColors:!0}));let i=new Map,s=[],r=[],a=[],o=Xd(n,Kl(4096,(P,N)=>{P.scale(N/1280,N/1280),P.translate(640,640),qh(P)})),l=[],c=[];function u(P){return i.has(P)||i.set(P,{p:[],colors:[],uv:[],roadside:P>=10006,i:P%8}),i.get(P)}function f(P,N,D,z,F,Y,tt){P.p.push(...D,...z,...F),P.uv.push(...Y),P.colors.push(...tt)}function d(P,N,D,z,F,Y,tt,ot=[0,0,1,1],ht=1){let[ut,X,q,st]=ot,et=new Rt(tt).toArray(),dt=et.map(wt=>wt*ht);f(P,N,D,z,F,[ut,X,q,X,q,st],[...dt,...dt,...et]),f(P,N,F,Y,D,[q,st,ut,st,ut,X],[...et,...et,...dt])}function h(P,N,D,z,F,Y,tt,ot,ht){let ut=[[D-Y/2,F-ot/2],[D+Y/2,F-ot/2],[D+Y/2,F+ot/2],[D-Y/2,F+ot/2]];for(let X=0;X<4;X++){let[q,st]=ut[X],[et,dt]=ut[(X+1)%4];d(P,N,[q,z,st],[et,z,dt],[et,z+tt,dt],[q,z+tt,st],ht,void 0,.72)}d(P,N,...ut.map(([X,q])=>[X,z+tt,q]),ht)}for(let[P,N]of B4){let D=P.map(wt=>wt[0]),z=P.map(wt=>wt[1]),F=(Math.min(...D)+Math.max(...D))/2,Y=(Math.min(...z)+Math.max(...z))/2,tt=Math.max(...P.map(([wt,ct])=>Math.hypot(wt-F,ct-Y))),ot=Math.abs(P.reduce((wt,[ct,Pt],Bt)=>{let[Nt,O]=P[(Bt+1)%P.length];return wt+ct*O-Pt*Nt},0))*.5,ht=sn.clamp(Math.round(16+.48*N+.36*Math.sqrt(ot)),22,96),ut={x:F,z:Y,h:N,p:P,radius:tt,hp:ht,max:ht,spans:[],kind:"\uAC74\uBB3C"};s.push(ut);let X=8*(Math.floor((F+700)/220)+Math.floor((Y+700)/220)*8),q=u(X+Math.floor(rn()*6)),st=u(X+6),et=u(X+7);for(let wt of[q,st,et])ut.spans.push([wt,wt.p.length/3]);let dt=Mo([16777215,15001579,14210254,12175309,11251897]);for(let wt=0;wt<P.length;wt++){let[ct,Pt]=P[wt],[Bt,Nt]=P[(wt+1)%P.length],O=Math.hypot(Bt-ct,Nt-Pt);if(d(q,ut,[ct,0,Pt],[Bt,0,Nt],[Bt,N,Nt],[ct,N,Pt],dt,[0,0,Math.round(O/1.8)/16,Math.round(N/3.55)/8],.36),O>9&&N>9&&rn()<.76){let Le=Math.floor(rn()*16),Xt=Le%2/2,Ct=1-Math.floor(Le/2)/8;for(let mt of[-.16,.16]){let Ot=(I,T)=>[ct+(Bt-ct)*I+(Nt-Pt)*mt/O,T,Pt+(Nt-Pt)*I-(Bt-ct)*mt/O],pt=Math.min(.45,8/O);d(et,ut,Ot(.5-pt,3.7),Ot(.5+pt,3.7),Ot(.5+pt,6.9),Ot(.5-pt,6.9),16777215,[Xt,Ct-.125,Xt+.5,Ct])}}}for(let wt of cs.triangulateShape(P.map(ct=>new St(...ct)),[]))f(st,ut,...wt.map(ct=>[P[ct][0],N,P[ct][1]]),[0,0,0,0,0,0],Array(9).fill(.3));tt>10&&Xh(P,F,Y,.01)&&(h(st,ut,F,N,Y,6,2.5,6,9607580),N>50&&(h(st,ut,F,N+2.5,Y,.42,7,.42,5068896),h(st,ut,F,N+9.5,Y,.52,.52,.52,16732189)));for(let wt of ut.spans)wt.push(wt[0].p.length/3)}function m(P,N,D){if(Math.abs(P*.933-N*.36)<16.6||Math.abs(P*.36+N*.933)<16.6||s.some(Y=>Math.hypot(Y.x-P,Y.z-N)<Y.radius+1&&Xh(Y.p,P,N,1)))return;let z=u(10006+8*(Math.floor((P+700)/80)+20*Math.floor((N+700)/80))),F={x:P,z:N,kind:D,h:7,hp:1,max:1,spans:[[z,z.p.length/3]],radius:1.3};if(r.push(F),D==="\uAC00\uB85C\uC218"){h(z,F,P,0,N,.4,4,.4,5719867);for(let Y=0;Y<4;Y++){let tt=new as(Y?1.38:2);tt.translate(P+(Y?Math.cos(Y*2.1):0),Y===0?5.35:4,N+(Y?Math.sin(Y*2.1):0));let ot=tt.attributes.position;for(let ht=0;ht<ot.count;ht+=3){let ut=new Rt(Mo([5141065,7639885,4614463,7177543])).multiplyScalar(Y?.73:1.1).toArray(),X=q=>[ot.getX(q),ot.getY(q),ot.getZ(q)];f(z,F,X(ht),X(ht+1),X(ht+2),[0,0,0,0,0,0],[...ut,...ut,...ut])}tt.dispose()}}else h(z,F,P,0,N,.21,7,.21,3752008),h(z,F,P,6.8,N,2.8,.24,.45,12044751),h(z,F,P,6.72,N,2.54,.1,.43,16768660),h(z,F,P,1,N,.3,1,.32,16750380);F.spans[0].push(z.p.length/3)}for(let[P,N]of $l)if(!(N<10))for(let D=1;D<P.length;D++){let[z,F]=P[D-1],[Y,tt]=P[D],ot=Math.hypot(Y-z,tt-F),ht=(Y-z)/ot,ut=(tt-F)/ot;for(let X=7;X<ot;X+=14)m(z+ht*X-ut*(N*.5+2),F+ut*X+ht*(N*.5+2),rn()>.48?"\uAC00\uB85C\uC218":"\uAC00\uB85C\uB4F1")}for(let P of i.values()){if(!P.p.length)continue;let N=new ue;for(let[z,F,Y]of[["position","p",3],["color","colors",3],["uv","uv",2]])N.setAttribute(z,new Gt(P[F],Y)),delete P[F];N.computeVertexNormals(),N.computeBoundingBox();let D=new Wt(N,e[P.i]);D.receiveShadow=!0,D.castShadow=P.i!==7,P.mesh=D,n.add(D),D.matrixAutoUpdate=!1,N.computeBoundingSphere(),(P.i===6&&P.roadside?l:c).push(D)}let x=new Cn(new Ve,new Ge,12500);x.frustumCulled=!1,x.castShadow=!0,n.add(x);let g=Kl(64,P=>{let N=P.createRadialGradient(32,32,0,32,32,32);N.addColorStop(0,"#fff"),N.addColorStop(.6,"#fffe"),N.addColorStop(1,"#fff0"),P.fillStyle=N,P.fillRect(0,0,64,64)}),p=new Cn(new un(1,1).rotateX(-Math.PI/2),new ye({color:1053467,map:g,transparent:!0,opacity:.63,depthWrite:!1}),1600);p.frustumCulled=!1,n.add(p);let S=new Cn(new Ke(.37,.37,.25,10).rotateZ(Math.PI/2),new Ge({color:1185307}),3500);S.frustumCulled=!1,n.add(S);let y=new ge,_=new Rt,R=0;function A(P,N,D,z){let[F,Y]=P[0],[tt,ot]=P[1],ht=Math.hypot(tt-F,ot-Y),ut=(tt-F)/ht,X=(ot-Y)/ht,q=D?N/2+1+rn()*1.6:N>8?Mo([-4,0,4]):0;a.push({x:0,z:0,ox:F-X*q,oz:Y+ut*q,dx:ut,dz:X,d:ht,angle:Math.atan2(ut,X),offset:z,speed:D?1+rn():5+rn()*6,human:D,h:D?1.85:1.6,radius:D?.43:2.18,kind:D?"\uBCF4\uD589\uC790":"\uCC28\uB7C9",hp:1,max:1,paint:Mo(D?[15620157,2634585,16757830,3356215,8820655]:[15330542,2698549,14062889,14869743,11085340,2053524,4476766])})}for(let[P,N]of $l)if(!(N<6))for(let D=1;D<P.length;D++){let[z,F]=P[D-1],[Y,tt]=P[D],ot=Math.hypot(Y-z,tt-F);if(!(ot<18)){for(let ht=6;ht<ot;ht+=N>9?13:38)A([P[D-1],P[D]],N,!1,ht);for(let ht=8;ht<ot;ht+=N>9?16:34)A([P[D-1],P[D]],N,!0,ht)}}let b=Hd(s,r,a,o,Xh);function w(P,N,D,z,F=!1,Y=0,tt=!1){let ot=Math.sin(Y),ht=Math.cos(Y);for(let q of l){let{center:st,radius:et}=q.geometry.boundingSphere;q.visible=(st.x-D)**2+(st.z-z)**2<(et+(F?145:245))**2}for(let q of c){let{center:st,radius:et}=q.geometry.boundingSphere;q.visible=(st.x-D)**2+(st.z-z)**2<(et+520)**2}R=0;let ut=0,X=0;for(let q of a){let ct=function(Pt,Bt,Nt,O,Le,Xt,Ct){if(y.position.set(q.x+Pt*q.dz+Nt*q.dx,Bt+wt,q.z+Nt*q.dz-Pt*q.dx),y.rotation.y=q.angle,y.scale.set(O,Le,Xt),y.updateMatrix(),Ct===-1){S.setMatrixAt(ut++,y.matrix);return}x.setMatrixAt(R,y.matrix),x.setColorAt(R++,_.setHex(Ct))};if(q.dead)continue;q.offset=(q.offset+P*q.speed)%q.d,q.x=q.ox+q.dx*q.offset,q.z=q.oz+q.dz*q.offset;let st=D-q.x,et=z-q.z,dt=st*st+et*et;if(dt>(q.human?F?90:115:F?178:230)**2||st*ot+et*ht<(tt?-48:-10))continue;let wt=o.height(q.x,q.z);if(y.position.set(q.x,wt+.048,q.z),y.rotation.y=q.angle,y.scale.set(q.human?1.4:3.21,1,q.human?1.38:6.38),y.updateMatrix(),p.setMatrixAt(X++,y.matrix),dt>(F?53:100)**2){q.human?(ct(0,.84,0,.49,1.5,.38,q.paint),ct(0,1.71,0,.34,.36,.35,14332305)):(ct(0,.58,0,1.95,.96,4.48,q.paint),ct(0,1.26,-.22,1.74,.69,2.72,2308942));continue}if(q.human){let Pt=.23*Math.sin(N*8+q.ox);ct(0,1.06,0,.52,.74,.33,q.paint),ct(0,1.63,0,.32,.39,.33,14789766),ct(0,1.8,0,.35,.13,.37,2564899);for(let Bt of[-1,1])ct(.13*Bt,.39,Bt*Pt,.19,.78,.23,2303543),ct(.33*Bt,1.06,-Bt*Pt,.14,.64,.2,q.paint)}else{ct(0,.64,0,1.95,.78,4.48,q.paint),ct(0,1.22,-.22,1.74,.62,2.72,1782084),ct(0,1.56,-.22,1.69,.1,2.45,q.paint);for(let Pt of[-1,1]){ct(0,.35,Pt*1.42,1.7,.3,.36,1382686);for(let Bt of[-1,1])ct(Bt*.92,.36,Pt*1.42,1,1,1,-1);ct(0,.48,Pt*2.24,1.66,.16,.08,2237995),ct(0,.66,Pt*2.26,.48,.16,.04,16184283),ct(.875*Pt,1.25,-.32,.04,.5,.11,q.paint),ct(Pt*.64,.77,-2.25,.55,.24,.05,16722705),ct(Pt*.64,.77,2.25,.55,.24,.05,16774351)}}}b.update();for(let[q,st]of[[p,X],[S,ut],[x,R]])if(q.count=st,!!st)for(let et of[q.instanceMatrix,q.instanceColor])et&&(et.clearUpdateRanges(),et.addUpdateRange(0,st*et.itemSize),et.needsUpdate=!0)}let M=[...s,...r,...a];function v(P){for(let[N,D,z]of P.spans||[]){if(D===z)continue;let F=N.mesh.geometry.attributes.position;F.array.fill(0,D*3,z*3),F.addUpdateRange(D*3,(z-D)*3),F.needsUpdate=!0}}let{trace:C,nearby:L,blocked:U}=b;return{move:w,remove:v,nearby:L,trace:C,blocks:s,all:M,ground:o,blocked:U}}var B4,$l,rn,Mo,Yh=Ee(()=>{Wd();qd();We();Yd();[B4,$l]=Zd,rn=Math.random,Mo=n=>n[Math.floor(rn()*n.length)]});function Zh(n=512){let t=document.createElement("canvas");return t.width=t.height=n,t.getContext("2d")}function $d(n,t=!0){let e=new vn(n.canvas);return e.wrapS=e.wrapT=Ui,t&&(e.colorSpace=Re),e.anisotropy=4,e}function k4(){let n=Zh();n.fillStyle="#443c33",n.fillRect(0,0,512,512);let t=Math.random;for(let e=0;e<27;e++)for(let i=0;i<24;i++){let s=(i+e%2*.5)*512/24,r=e*512/27,a=9+t()*3,o=n.createRadialGradient(s-3,r-4,1,s,r,a);o.addColorStop(0,t()>.3?"#fff9ef":"#c0b5a5"),o.addColorStop(.76,t()>.45?"#b6a983":"#8e887f"),o.addColorStop(1,"#625b55"),n.fillStyle=o,n.beginPath();for(let l=0;l<7;l++){let c=(l+.4)*Math.PI/3.5,u=a*(.85+.32*t());n.lineTo(s+Math.cos(c)*u,r+Math.sin(c)*u*.91)}n.closePath(),n.fill()}return $d(n)}function V4(){let n=Zh(),t=Math.random;n.fillStyle="#d0d5da",n.fillRect(0,0,512,512);for(let e=0;e<54e3;e++)n.fillStyle=t()>.5?"#212c3580":"#ffffff99",n.fillRect(512*t(),512*t(),2*t(),2*t());for(let e=0;e<900;e++){let i=512*t(),s=512*t(),r=t()**5;n.strokeStyle=t()>.45?"#1e252d7f":"#ffffffe6",n.lineWidth=.3+t()*.9,n.beginPath(),n.moveTo(i,s),n.lineTo(i+(t()-.5)*r*135,s+r*26),n.stroke()}return $d(n)}function G4(){let n=[];for(let e=0;e<6;e++){let i=Zh(128),s=i.createLinearGradient(0,0,0,128);for(let[r,a]of[[0,"#465469"],[.23,"#f2f7ff"],[.28,"#a7bad3"],[.5,"#161a25"],[.8,"#322e2e"],[1,"#080c10"]])s.addColorStop(r,a);i.fillStyle=e===2?"#adbbc9":e===3?"#171416":s,i.fillRect(0,0,128,128),e!==3&&(i.fillStyle="white",i.fillRect(30,12,10,63),i.fillRect(42,12,2,63),i.fillRect(83,12,26,39)),n.push(i.canvas)}let t=new os(n);return t.colorSpace=Re,t.needsUpdate=!0,t}function Kd(n,t,e,i,s,r){let a=V4(),o=G4(),l=k4();for(let[c,u]of[[n,.24],[t,.35],[e,.09]])Object.assign(c,{map:a,bumpMap:a,bumpScale:.025,flatShading:!1,envMap:o,combine:el,reflectivity:u});i.color.setHex(8677720),Object.assign(i,{map:l,bumpMap:l,bumpScale:.145,flatShading:!1}),r.flatShading=!1,s.flatShading=!1}var jd=Ee(()=>{We()});function Nn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;So.copy(t),So[i]=0,So.normalize();let c=.5*a/(a+o),u=1-So.angleTo(n)/l;return Math.sign(So[e])===1?u*c:o/(a+o)+c+c*(1-u)}var So,jl,Qd=Ee(()=>{We();So=new B;jl=class extends Ve{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new B,l=new B,c=new B(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,h=u.length/6,m=new B,x=.5/s;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(o.fromArray(u,g),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[g+0]=c.x*Math.sign(o.x)+l.x*r,u[g+1]=c.y*Math.sign(o.y)+l.y*r,u[g+2]=c.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/h)){case 0:m.set(1,0,0),d[p+0]=Nn(m,l,"z","y",r,i),d[p+1]=1-Nn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[p+0]=1-Nn(m,l,"z","y",r,i),d[p+1]=1-Nn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[p+0]=1-Nn(m,l,"x","z",r,t),d[p+1]=Nn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),d[p+0]=1-Nn(m,l,"x","z",r,t),d[p+1]=1-Nn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),d[p+0]=1-Nn(m,l,"x","y",r,t),d[p+1]=1-Nn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[p+0]=Nn(m,l,"x","y",r,t),d[p+1]=1-Nn(m,l,"y","x",r,e);break}}}});function Yn(n,t=0,e=0,i=0){let s=new nn;return s.position.set(t,e,i),n?.add(s),s}function Ms(n,t=35,e=6846082){return new In({color:n,shininess:t,specular:e,flatShading:!0})}function lr(n,t,e,i,s,r){let a=new Wt(t,e);return a.position.set(i,s,r),n.add(a),a}function Lt(n,t,e,i,s,r,a,o,l=0,c=0,u=0){let f=lr(n,new jl(r,a,o,1,Math.min(.16,r*.17,a*.17,o*.17)),t,e,i,s);return f.rotation.set(l,c,u),f}function on(n,t,e,i,s,r,a,o,l=0){let c=lr(n,new Xn(1,24,16),t,e,i,s);return c.scale.set(r,a,o),c.rotation.x=l,c}function jt(n,t,e,i,s,r,a=10){let o=new ar(...s),l=new ar(...r),c=o.clone().lerp(l,.5),u=lr(n,new Ke(i,e,o.distanceTo(l),a),t,...c.toArray());return u.quaternion.setFromUnitVectors(new ar(0,1,0),l.sub(o).normalize()),u}function e1(n,t,e){let i=[],s=[],r=[],o=e.map(([f,d,h,m])=>new ar(f,d,h)),l=new Bi(o),c=new Bi(e.map(([f,d,h,m])=>new ar(f,d,m)));e=Array.from({length:46},(f,d)=>{let h=l.getPoint(d/45);return[h.x,h.y,h.z,c.getPoint(d/45).z]}),e.forEach(([f,d,h,m],x)=>{for(let g=0;g<40;g++){r.push(g/40*4,f*.53);let p=g/40*2*i1,S=y=>Math.sign(y)*Math.pow(Math.abs(y),.72);if(i.push(h*S(Math.cos(p)),d+m*S(Math.sin(p)),f),x){let y=x*40+g,_=x*40+(g+1)%40;s.push(y-40,_-40,y,_-40,_,y)}}});let u=new ue;u.setAttribute("position",new Gt(i,3)),u.setAttribute("uv",new Gt(r,2)),u.setIndex(s),u.computeVertexNormals(),lr(n,u,t,0,0,0)}function s1(n){for(let e of[...n.children])e.isGroup&&s1(e);let t=new Map;for(let e of[...n.children]){if(!e.isMesh)continue;e.updateMatrix();let i=e.geometry.index?e.geometry.toNonIndexed():e.geometry;if(e.material===Si&&e.scale.x>1.2){let s=i.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,s.getX(r)*5,s.getY(r)*3)}i.applyMatrix4(e.matrix),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(i),n.remove(e)}for(let[e,i]of t){let s=lr(n,sr(i),e,0,0,0);s.castShadow=!0,s.receiveShadow=!0}}function n1(n,t,e,i){let s=new Bi(i.map(r=>new ar(...r)));lr(n,new $r(s,18,e,8,!1),t,0,0,0)}function or(n,t,e,i,s,r){let a=(o,l,c,u)=>jt(n,o,r*l,r*l,[e,i,s],[e+t*r*c,i,s],u);a(Jt,1,.21,20),a(xe,.83,.27,20),a(oe,.68,.32,16),a(Jt,.48,.36,16),a(ze,.31,.37,16),a(xe,.21,.39,6);for(let o=0;o<8;o++){let l=o*i1/4,c=i+.72*r*Math.sin(l),u=s+.72*r*Math.cos(l);jt(n,Jt,r*.088,r*.088,[e+t*r*.26,c,u],[e+t*r*.34,c,u],6)}}function Jh(n,t,e,i,s,r){let a=document.createElement("canvas");a.width=a.height=64;let o=a.getContext("2d"),l=o.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#ffffffff"),l.addColorStop(.22,"#ffffff77"),l.addColorStop(.6,"#ffffff14"),l.addColorStop(1,"#ffffff00"),o.fillStyle=l,o.fillRect(0,0,64,64);let c=new kr(new Zs({map:new vn(a),color:r,blending:yi,depthWrite:!1}));c.position.set(t,e,i),c.scale.setScalar(s),n.add(c)}function r1(){Kd(oe,xe,Jt,Si,Ql,bo);let n=[],t=Yn(),e=Yn(t,0,5.6,0);on(e,Si,0,.2,0,2.15,2.25,3.75,.24),on(e,oe,0,1,.1,2.3,1.96,3.15,.15),on(e,Jt,0,2.25,-2.5,1.57,2.75,1.83,-.48),on(e,Si,0,2.8,-3,1.43,2.42,1.66,-.53);for(let o=0;o<6;o++)Lt(e,o%2?oe:xe,0,2.95-.049*o*o,-1.35+o*.89,3.1-o*.25,.58,1,.18*o),Lt(e,Jt,0,3.27-.049*o*o,-1.35+o*.89,.96,.21,.64,.18*o),Lt(e,ze,0,3.39-.049*o*o,-1.35+o*.89,.64,.05,.16,.18*o);let i=Yn(e,0,4,-3.9),s=Yn(i,0,-.22,.45);e1(i,Si,[[-4.35,.26,0,0],[-4.19,.32,.78,.44],[-3.69,.39,1.06,.67],[-2.5,.44,1.08,.69],[-1.48,.62,1.22,.95],[-.55,.49,1.49,1.29],[.75,.4,1.47,1.44],[1.6,.14,.74,.84],[1.67,0,0,0]]),e1(s,Si,[[-4.55,-.27,0,0],[-4.38,-.28,.75,.35],[-3.82,-.34,.97,.38],[-2.1,-.36,1.08,.32],[-.9,-.23,1.29,.58],[.12,-.1,1.08,.56],[.65,0,0,0]]),on(s,Ql,0,-.03,-2.48,.89,.23,1.89),on(i,Ql,0,-.17,-2.12,1.01,.16,1.96),on(i,Ql,0,-.36,-.65,1.12,.85,.65);for(let o=0;o<6;o++)Lt(i,o%2?oe:xe,0,1.1+Math.min(o,.5+o*.55)*.185,-3.52+o*.83,1.34+o*.15,.27,.99,.23);on(s,Ms(9449020),0,.09,-2.3,.66,.22,1.47,-.12),Lt(i,Jt,0,1.64,.16,2.5,.31,1.55);for(let o=0;o<6;o++)Lt(i,oe,0,1.825,.8-o*.23,1.86,.12,.11);let r=[];for(let o of[-1,1]){for(let h=0;h<15;h++){let m=-4.04+h*.215,x=o*(.99+h/14*.11-(h<3?.29/(h+1):0)),g=.38+.2*Math.sin(h*2.2)**2;jt(i,bo,.12,.083,[x,-.09,m],[x*.99,-g*.6,m+.009],12),jt(i,bo,.083,.005,[x*.99,-g*.6,m+.009],[x*.9,-g-.1,m+.105],12),jt(s,bo,.11,.012,[x*.9,-.08,m-.3],[x*.86,g*.65,m-.26],8)}for(let h=0;h<3;h++){let m=o*(.11+h*.2);jt(i,bo,.126,0,[m,-.05,-4.12],[m*.96,-.48,-4.07])}on(i,Si,o*.87,.61,-3.86,.156,.216,.318),on(i,Jt,o*.929,.62,-3.92,.114,.125,.169);for(let h=0;h<3;h++)Lt(i,oe,o*(.74+h*.135),1.01+h*.137,-3.46+h*.66,.47,.22,.78,.21,0,-o*.6),jt(i,xe,.061,.061,[o*(.87+h*.13),1.055+h*.137,-3.46+h*.66],[o*(.915+h*.13),1.112+h*.137,-3.46+h*.66],6);or(i,o,1.56,-.13,.22,.51),Jh(i,o*1.62,1,-1.2,1.52,16720134),Jh(i,o*1.5,.73,-1.45,.75,16745480),Lt(s,oe,o*1.01,-.46,-1.22,.37,.48,1.67,-.17,o*-.22);for(let h=0;h<4;h++)Lt(s,Jt,o*(1.04+h*.046),-.45,-1.93+h*.22,.16,.3,.082,.27),n1(e,h%2?oe:Jt,.091,[[o*(1.35+h*.07),3.68,-3.52],[o*(1.72+h*.05),3.18,-2.98],[o*(1.83+h*.066),2.62,-2.41],[o*2.09,1.43,-1]]);for(let h=0;h<5;h++)Lt(e,h%2?Jt:oe,o*(1.66+.13*Math.sin(h*.8)),.37+h*.34,-.21,1.31,.54,2.79,-.29,o*.1,o*.18);on(i,Jt,o*1.22,.71,-1.33,.16,.36,.46),on(i,ze,o*1.354,.74,-1.37,.12,.17,.2),on(i,t1,o*1.45,.76,-1.42,.05,.09,.1),Lt(i,oe,o*1.22,1.18,-.66,.74,.46,2.19,-.24,o*-.16,o*-.36),Lt(i,Jt,o*1.53,.98,.09,.58,.87,1.86,-.12),Lt(i,xe,o*1.82,1.02,.16,.12,.58,1.13,-.12),jt(i,Jt,.32,.34,[o*1.6,1,-.76],[o*1.6,1,-1.02]),jt(i,H4,.22,.2,[o*1.6,1,-1.03],[o*1.6,1,-1.1]),on(i,t1,o*1.6,1,-1.11,.1,.1,.06);for(let h=0;h<4;h++)Lt(i,Jt,o*1.9,1,.5-h*.23,.05,.45,.1,-.3);for(let h=0;h<3;h++)Lt(i,h===0?xe:oe,o*1.41,-.04+h*.06,-.42+h*.55,.42,1,.67,.32,.04*o,-.12*o);for(let h=0;h<4;h++)Lt(e,oe,o*1.34,1.74+h*.54,-2.33-h*.46,.5,1.12,1.86,-.58,0,o*.31),jt(e,xe,.12,.12,[o*(1.55+h*.12),1.6,-2.16],[o*(1.25+h*.1),3.72,-3.08]);for(let h=0;h<4;h++)Lt(e,h%2?oe:xe,o*.72,1+h*.46,-4.03-h*.15,1.65,.54,.46,-.25,0,o*.47);for(let h=0;h<4;h++)Lt(e,h%2?oe:Jt,o*.77,.7-h*.48,-3.68+h*.37,1.71,.61,.85,-.49,o*-.19,o*.29),Lt(e,xe,o*1.23,.78-h*.48,-3.995+h*.37,.5,.077,.125,-.49,o*-.19,o*.29);or(e,o,2.1,.32,-2.32,.42),Lt(e,ze,o*.8,2,-4.66,.94,.12,.09,0,0,o*.47);let l=Yn(e,o*2.44,1.74,-1.42);Lt(l,Jt,0,0,0,1.9,1.87,2.62),Lt(l,xe,0,.02,.13,2.04,2.01,2.32),Lt(l,oe,o,0,.13,.16,1.66,1.81);for(let h=-1;h<=1;h++)for(let m=-1;m<=1;m++){let x=h*.55,g=m*.55;jt(l,oe,.27,.26,[x,g,-1.25],[x,g,-1.42]),jt(l,Jt,.228,.228,[x,g,-1.42],[x,g,-1.45]),jt(l,ze,.15,.09,[x,g,-1.455],[x,g,-1.51])}for(let h=-1;h<=1;h+=2){for(let m=-1;m<=1;m+=2)jt(l,Jt,.115,.115,[o*1.07,h*.72,.13+m*.76],[o*1.116,h*.72,.13+m*.76],10),jt(l,xe,.074,.074,[o*1.1,h*.72,.13+m*.76],[o*1.14,h*.72,.13+m*.76],6);Lt(l,Jt,o*1.081,h*.48,.11,.04,.15,1.78),Lt(l,ze,o*1.109,h*.48,.28,.028,.076,.78)}for(let h=0;h<8;h++)Lt(l,Jt,o*1.09,0,-.57+h*.19,.046,.64,.11,.35);or(l,o,.89,-.74,.58,.51),Lt(l,oe,0,0,1.39,1.6,1.68,.22);for(let h=0;h<6;h++)Lt(l,h===4?ze:Jt,0,.62-h*.23,1.51,1.35,.14,.09);for(let h=0;h<3;h++)n1(e,h===1?xe:Jt,.105,[[o*(2.1+h*.34),1.08,.11],[o*(2.01+h*.23),.98,1.23],[o*(1.72+h*.15),1.4,1.79],[o*1.44,1.4,1.52]]);let c=Yn(e,o*1.63,3.24,.1);c.rotation.x=.13,Lt(c,Jt,0,0,0,1.21,1.12,3),Lt(c,oe,0,.24,.24,1.34,.95,2.86);for(let h=0;h<6;h++)Lt(c,xe,0,.73,1.25-h*.32,1.07,.08,.13);for(let h=0;h<2;h++){let m=h*.78-.32;jt(c,xe,.35,.28,[0,m,-1],[0,m,-4.45]),jt(c,Jt,.38,.36,[0,m,-3.93],[0,m,-4.55]),jt(c,ze,.24,.24,[0,m,-4.51],[0,m,-4.57]),jt(c,Jt,.17,.17,[0,m,-4.55],[0,m,-4.59]);for(let x=0;x<6;x++){let g=-1.55-x*.14;jt(c,x===4?ze:Jt,.37,.37,[0,m,g],[0,m,g-.089],16)}jt(c,oe,.37,.37,[0,m,-3.68],[0,m,-3.81],16),Lt(c,ze,o*.305,m,-2.68,.06,.13,1.84)}for(let h=0;h<4;h++)Lt(c,ze,0,.43-h*.228,1.688,.86,.084,.06);or(c,o,.64,.12,.07,.51);for(let h=0;h<3;h++){let m=Yn(c,o*(.96+.53*(h===2)),h===1?-.3:.32,0);n.push({mount:m,i:h}),Lt(m,oe,0,0,.14,.61,.64,2.62),Lt(m,Jt,0,0,.84,.69,.68,.61),jt(m,xe,.24,.18,[0,0,-1],[0,0,-4]);for(let x=0;x<4;x++)jt(m,x===1?ze:Jt,.25,.25,[0,0,-1.3-x*.22],[0,0,-1.45-x*.22]);jt(m,Jt,.24,.24,[0,0,-3.48],[0,0,-4.04]),jt(m,ze,.16,.16,[0,0,-4.04],[0,0,-4.09]),Lt(m,ze,0,0,1.47,.44,.12,.05)}Jh(c,0,.13,1.78,1.54,16736777),jt(e,Si,.51,.33,[o*1.88,.82,-2.53],[o*2.37,-.73,-1.95]),jt(e,oe,.43,.28,[o*2.37,-.73,-1.95],[o*2.5,-1.34,-3.28]);for(let h=0;h<3;h++)jt(e,xe,.15,0,[o*(2.34+h*.2),-1.3,-3.23],[o*(2.4+h*.2),-1.94,-3.73]);let u=Yn(t,o*1.62,5.37,.63),f=Yn(u,0,-2.62,-1.09),d=Yn(f,0,-2.25,1.26);on(u,Si,0,-.68,-.24,1.17,1.87,1.52,.44),Lt(u,oe,o*.7,-.9,-.29,1.03,2.89,2.34,.44),Lt(u,xe,o*1.19,-.61,-.18,.22,1.96,1.95,.44);for(let h=0;h<3;h++)Lt(u,Jt,o*1.32,-.37-h*.28,-.24,.08,.12,1.11,.44);jt(f,Jt,.82,.82,[-.82,0,0],[.82,0,0]),jt(f,xe,.55,.55,[o*.8,0,0],[o*.92,0,0]),jt(f,ze,.3,.3,[o*.93,0,0],[o*.96,0,0]),jt(f,oe,.79,.52,[0,0,0],[0,-1.55,1.45]),jt(f,Jt,.56,.57,[0,-1.55,1.45],[0,-2.46,1.27]);for(let h=-1;h<=1;h+=2)jt(f,xe,.14,.15,[h*.47,-.45,-.33],[h*.47,-2.03,.98]);Lt(d,oe,0,.01,-.41,1.39,.89,2.23);for(let h=-1;h<=1;h++)Lt(d,xe,h*.62,-.1,-1.37,.61,.62,1.25,0,-.23*h),jt(d,Jt,.31,.01,[h*.69,-.07,-1.83],[h*.91,-.46,-2.65]);Lt(f,oe,0,.04,-.59,1.53,1.19,.78,-.16),Lt(f,Jt,0,.13,-.99,1.23,.52,.13,-.16),Lt(f,ze,0,.13,-1.064,.77,.076,.045,-.16),Lt(f,xe,0,-.97,.05,1.25,1.42,.43,-.78);for(let h=0;h<3;h++)Lt(f,Jt,0,-.66-h*.21,-.61+h*.205,.95,.109,.11,-.78);or(f,o,.92,0,0,.6),or(u,o,1.25,-.35,.57,.69);for(let h=-1;h<=1;h+=2)jt(f,oe,.21,.21,[h*.62,-.34,.78],[h*.62,-1.14,1.68]),jt(f,xe,.11,.11,[h*.62,-1.14,1.68],[h*.62,-2.32,1.23]),Lt(d,Jt,.62*h,.19,-.38,.33,.38,1.84);Lt(f,oe,0,-1.49,1.82,1.29,1.05,.48,.29);for(let h=0;h<4;h++)Lt(f,Jt,0,-1.24-h*.18,2.12-h*.055,1.07,.1,.08);r.push({leg:u,shin:f,foot:d,s:o})}let a=Yn(e,0,.1,2);for(let o=0;o<10;o++){let l=1.53-o*.14,c=-o*.34+o*o*.018;jt(a,o%2?oe:Jt,l,l-.15,[0,c,o],[0,c-.32+o*.036,o+1]),Lt(a,xe,0,c+l-.11,o+.37,1.14*l,.26,1.1,-.24+o*.03);for(let u of[-1,1])Lt(a,oe,u*l*.81,c+.18,o+.5,.31*l,l*1.13,1,-.12,0,u*-.26),o<7&&Lt(a,ze,u*l*.96,c+.21,o+.58,.044,.085,.48,-.12);o%2===0&&Lt(a,ze,0,c+l+.03,o+.37,.69*l,.04,.13,-.24+o*.03)}return s1(t),{root:t,equip(o){for(let{mount:l,i:c}of n)l.visible=c<o},animate(o,l,c,u,f){e.position.y=5.58+Math.sin(o*2.3)*.07+c*.19*Math.cos(2*l)-u*.65,e.rotation.z=Math.sin(l)*.046*c,a.rotation.y=.14*Math.sin(o*1.8)+c*.09*Math.cos(l),i.rotation.x=f*.6+.046*Math.cos(o*2)+u*.22,s.rotation.x=-.28-.095*Math.cos(o*2)-u*.35;for(let{leg:d,shin:h,foot:m,s:x}of r){let g=x*Math.sin(l)*c*.4,p=Math.max(0,x*Math.cos(l))*c;d.rotation.x=g+.15*p,h.rotation.x=-.56*p-g*.36,m.rotation.x=-d.rotation.x-h.rotation.x,d.position.y=5.37-.36*Math.abs(g)}}}}var i1,ar,oe,xe,Jt,Si,Ql,bo,ze,t1,H4,o1=Ee(()=>{jd();We();Qd();Yl();i1=Math.PI,ar=B;oe=Ms(4542302),xe=Ms(9608618),Jt=Ms(1514790),Si=Ms(5392708,12,3222824),Ql=Ms(5576481),bo=Ms(16769451),ze=new ye({color:16737307}),t1=new ye({color:16769955}),H4=new ye({color:16718346})});function h1(n){Hi.fillStyle=n.dead?"#b34a25":"#344550",Hi.beginPath();for(let[t,e]of n.p)Hi.lineTo(t,e);Hi.fill()}function W4(n){if(l1!==n){l1=n,Hi.clearRect(-640,-640,1280,1280),qh(Hi,!0);for(let t of n.city.blocks)h1(t)}else if(c1!==n.count)for(let t of n.city.blocks)t.dead&&h1(t);c1=n.count}function X4(n,t,e){let i=t/e>1.33&&t>=760,s=e*.921,r=i?Math.max(33,e*.081):Math.min(e*.115,100),a=i?t*.149:Math.min(t*.39,346),o=i?t*.091:Math.min(t*.157,155),l=i?t*.193:a/2+o*.5+6,c=t/2,u=s-r/2;Q.save(),Q.shadowBlur=0;let f=n.impact;Q.translate(t*(.5+f.x),e*(.5+f.y)),Q.scale(f.zoom,f.zoom),Q.translate(-t/2,-e/2);let d=Math.min(19,Math.max(10,Math.min(a/10.6,r*.245)));function h(y,_,R,A,b,w){Q.font=A+"px Raj,KR,sans-serif",Q.textAlign="center",Q.textBaseline="middle",Q.fillStyle=w,Q.fillText(y,_,R,b)}function m(y,_){let R=y-_*.5;i||(Q.fillStyle="#1d242c",Q.fillRect(R-3,u-4,_+6,r+8),Q.strokeStyle="#596269",Q.lineWidth=1,Q.strokeRect(R-1,u-1,_+2,r+2)),Q.fillStyle="#040a10",Q.fillRect(R,u,_,r),Q.fillStyle="#0e1e28",Q.fillRect(R,u,_,r*.43)}m(c-l,o),m(c+l,o),m(c,a);let x=Math.min(20,Math.max(d,Math.min(o*.18,r*.27))),g=Math.min(49,r*.53,o*.4);h("KM/H",c-l,u+r*.23,x,o-4,a1),h(Math.round(n.speed*3.6).toString().padStart(3,"0"),c-l,u+r*.712,g,o-5,Fn),h("\uD30C\uAD34 \uC810\uC218",c+l,u+r*.23,x,o-4,ii);let p=n.score.toLocaleString();h(p,c+l,u+r*.712,g*.92,o-5,Fn);let S=a/3;for(let y=0;y<3;y++){let _=c+S*(y-1),R=S-4,A=y===1?n.missile:y===2?n.stomp:0,b=y===1?A/n.missileTime:A/n.stompTime,w=y===0?"\uAE30\uAD00\uD3EC"+(n.ranks.barrels?"\xD7"+(1+n.ranks.barrels):""):y===1?"\uBBF8\uC0AC\uC77C\xD7"+(2+n.ranks.salvo*2):"\uC9C0\uC9C4\uD30C",M=A>0?ii:a1,v=y===0?"\u221E":"\uC900\uBE44";h(w,_,u+r*.22,d,R,Fn),h(A>0?Math.max(.1,A).toFixed(1):v,_,u+r*.615,Math.min(r*.39,d*(y===0?1.8:A>0?1.55:1.15)),R,M),Q.fillStyle="#253745",Q.fillRect(_-R/2,u+r*.86,R,Math.max(2,r*.058)),Q.fillStyle=M,Q.fillRect(_-R/2,u+r*.86,R*(1-b),Math.max(2,r*.058))}Q.restore()}function u1(n,t){let e=innerWidth,i=innerHeight,s=Math.min(1.65,devicePixelRatio,Math.sqrt(24e5/(e*i))),r=Math.min(e/1300,i/730),a=e<720;(To.width!==Math.floor(e*s)||To.height!==Math.floor(i*s))&&(To.width=e*s,To.height=i*s),Q.setTransform(s,0,0,s,0,0),Q.clearRect(0,0,e,i);let o=(b,w,M,v,C=Fn,L="Raj,KR",U="center")=>{Q.font=Math.max(v,9)+"px "+L,Q.fillStyle=C,Q.textAlign=U,Q.textBaseline="middle",Q.fillText(b,w,M)},l=(b,w,M,v,C,L=1)=>{Q.strokeStyle=C,Q.lineWidth=L,Q.beginPath(),Q.moveTo(b,w),Q.lineTo(M,v),Q.stroke()},c=(b,w,M,v,C)=>{Q.fillStyle=C,Q.fillRect(b,w,M,v)};Q.shadowColor="#000b",Q.shadowBlur=2;let u=e/2,f=i/2,d=Math.max(.67,r);for(let b of n.enemies){if(b.dead||!b.visible)continue;let w=b.mesh.position.clone();if(w.y+=b.air?4:3.9,w.project(t),Math.abs(w.x)>.93||w.z>1||w.z<0||Math.abs(w.y)>.92){b.reload<1.35&&(Q.save(),Q.translate(u,f),Q.rotate(n.yaw+Math.atan2(b.x-n.x,n.z-b.z)),Q.scale(d,d),Q.strokeStyle=b.reload<.5?"#ff5541":"#ffbc56",Q.lineWidth=3,Q.beginPath(),Q.moveTo(-8,-94),Q.lineTo(0,-101),Q.lineTo(8,-94),Q.stroke(),Q.restore());continue}let M=u*(1+w.x),v=Math.max(10,13*r),C=v*4.8,L=f*(1-w.y),U=Math.abs(M-u)<C&&Math.abs(L-f)<28*d?f-31*d:L,P=b.reload<.95?"#ffce59":"#ff5251";c(M-C/2-2,U-v*1.65,C+4,v*1.65+5,"#130f1acc"),o(b.reload<.95?"\uBC1C\uC0AC \uC784\uBC15":b.kind,M,U-v*.8,v,Fn),c(M-C/2,U,C,3,"#444853"),c(M-C/2,U,C*b.hp/b.max,3,P),l(M-4,U+6,M,U+10,P,2),l(M,U+10,M+4,U+6,P,2)}if(n.hurt>0){Q.save(),Q.globalAlpha=n.hurt*1.65;let b=Q.createRadialGradient(u,f,Math.min(u,f)*.31,u,f,Math.max(u,f));b.addColorStop(0,"#ff230000"),b.addColorStop(1,"#ff2400ba"),c(0,0,e,i,b),Q.translate(u,f),Q.rotate(n.hitFrom+n.yaw),Q.beginPath(),Q.arc(0,0,78*d,-1.94,-1.2),Q.strokeStyle="#ff4438",Q.lineWidth=6,Q.stroke(),Q.restore()}Q.save(),Q.translate(u,f),Q.scale(d,d);for(let b=0;b<4;b++)if(Q.rotate(Math.PI/2),l(12,0,32,0,Fn,2),Q.beginPath(),Q.arc(0,0,21,.21,1.36),Q.strokeStyle=ii,Q.lineWidth=2,Q.stroke(),n.hit>0||n.finish>0){let w=n.finish>0,M=w?n.finish/.21:n.hit/.15,v=8+(1-M)*(w?14:6),C=v+(w?12:8);Q.globalAlpha=Math.min(1,M*2),l(v,v,C,C,w?"#ff5d19":"#ffb235",w?4:3),l(v,v,v+4,v+4,"#fffbe5",2),Q.globalAlpha=1}if(c(-2,-2,4,4,ii),n.target?.p&&!n.target.dead){let b=n.target.hp/n.target.max,w=b<.3?"#ff6654":ii;c(-61,36,122,26,"#07111fd9"),o("\uAC74\uBB3C",-53,47,13,Fn,"KR","left"),o(Math.ceil(n.target.hp)+" / "+n.target.max+" HP",53,47,15,w,"Raj,KR","right"),c(-61,59,122,3,"#404550"),c(-61,59,122*b,3,w)}n.combo>1&&n.timer>0&&o("\xD7"+n.combo+"  COMBO",0,-53,21,ii),n.eventT>0&&(Q.globalAlpha=Math.min(1,n.eventT*3),o(n.event,0,73,17),Q.globalAlpha=1),Q.restore();let h=(360-n.yaw*180/Math.PI%360)%360;if(!a&&i>540){Q.save(),Q.translate(u,i*.071),Q.scale(d,d),c(-164,-18,328,36,"#07131e66");for(let b=-9;b<=9;b++){let w=Math.floor(h/5)*5+b*5,M=(w-h)*3.55;if(Math.abs(M)>156)continue;l(M,-14,M,w%15===0?-3:-9,Fn);let v=(w+360)%360;v%15===0&&o(["N","E","S","W"][v/90]||v,M,8,14,v%90===0?ii:Fn)}Q.beginPath(),Q.moveTo(-5,-20),Q.lineTo(5,-20),Q.lineTo(0,-11),Q.fillStyle=ii,Q.fill(),Q.restore()}let m=a||i<=540,x=Math.min(e*(a?.4:.34),400),g=u-x/2,p=i*(m?.058:.111),S=m?16:Math.max(19,21*r);Q.save(),Q.translate(g,p);let y=(b,w,M,v,C)=>{let L=b*S;c(0,L,x,S-1,"#07111fe6"),c(0,L,x*v,S-1,C+"39"),c(0,L+S-3,x*v,2,C),o(w,6,L+S*.5,S*.7,C,"Raj,KR","left"),o(M,x-6,L+S*.5,S*.68,Fn,"Raj,KR","right")};n.combat&&y(0,"HP  "+n.hp+" / "+n.maxHp,"WAVE "+n.wave,n.hp/n.maxHp,n.hp<=35?"#ff685a":"#65f9cf"),y(n.combat?1:0,"LV. "+n.level,n.xp+" / "+n.need+" XP",Math.min(1,n.xp/n.need),"#ffb14e"),Q.restore();let _=a?35:Math.max(42,67*r),R=_+e*.092,A=i*.075+_;Q.save(),Q.translate(R,A),Q.beginPath(),Q.arc(0,0,_,0,Math.PI*2),Q.clip(),Q.fillStyle="#06151b",Q.fillRect(-_,-_,2*_,2*_),Q.rotate(n.yaw),Q.globalAlpha=.84,Q.scale(_/150,_/150),W4(n),Q.shadowBlur=0,Q.drawImage(tc,-n.x-640,-n.z-640,1280,1280);for(let b of n.enemies)b.dead||(Q.beginPath(),Q.arc(b.x-n.x,b.z-n.z,Math.max(8,440/_),0,Math.PI*2),Q.fillStyle=b.air?"#ffe257":"#ff4131",Q.fill());if(Q.restore(),Q.strokeStyle="#deedf69c",Q.lineWidth=1.3,Q.beginPath(),Q.arc(R,A,_,0,Math.PI*2),Q.stroke(),Q.beginPath(),Q.moveTo(R,A-10),Q.lineTo(R+7,A+8),Q.lineTo(R,A+4),Q.lineTo(R-7,A+8),Q.fillStyle=ii,Q.fill(),o("N",R+Math.sin(n.yaw)*(_-10),A-Math.cos(n.yaw)*(_-10),12),o("\uAC15\uB0A8\uC5ED",R,A+_+14,Math.max(11,14*r)),!n.third)X4(n,e,i);else{let b=a?13:18*d,w=i*(a?.92:.91);c(u-b*10,w-b*1.3,b*20,b*2.6,"#061018d9"),o(Math.round(n.speed*3.6)+" KM/H    \u2022    "+n.score.toLocaleString()+" PTS",u,w-b*.52,b+1,ii),o("\uAE30\uAD00\uD3EC\xD7"+(1+n.ranks.barrels)+"   \uBBF8\uC0AC\uC77C\xD7"+(2+2*n.ranks.salvo)+" "+(n.missile?n.missile.toFixed(1):"\uC900\uBE44")+"   \uC9C0\uC9C4\uD30C "+(n.stomp?n.stomp.toFixed(1):"\uC900\uBE44"),u,w+b*.6,b*.88)}if(n.noticeT>0){let b=i*(m?.26:.226);c(u-117,b-16,234,32,"#0b111ac9"),o(n.notice,u,b,14,Fn)}if(!a&&!matchMedia("(pointer:coarse)").matches){let b=Math.max(11,14*r);o("V  \uC2DC\uC810 \uC804\uD658     P  \uC77C\uC2DC \uC815\uC9C0",e*.9,i*.075+49,b,Fn,"Raj, KR","right"),n.time<9&&!n.third&&o("WASD  \uC774\uB3D9     \uC88C\uD074\uB9AD  \uAE30\uAD00\uD3EC     \uC6B0\uD074\uB9AD  \uBBF8\uC0AC\uC77C     SPACE  \uC9C0\uC9C4\uD30C",u,i*.79,b+1)}}var ii,Fn,a1,To,Q,tc,Hi,l1,c1,f1=Ee(()=>{Yh();ii="#ff983f",Fn="#edfaff",a1="#88efff",To=document.querySelector("#hud"),Q=To.getContext("2d"),tc=document.createElement("canvas");tc.width=tc.height=1024;Hi=tc.getContext("2d");Hi.scale(.8,.8);Hi.translate(640,640)});var n5=I1(()=>{vd();bd();Bd();zd();Gd();kh();We();Yh();yo();o1();f1();var $t=n=>document.getElementById(n),bi=B,Xi=sn.clamp,Co=!0,ec=[],pe="menu",ri,an,pr,Sn,Ti,Bn,dn,Ie,k,Yi={},Ss={},wo=!0,mn=null,qi=[0,0],Eo=-.48,fr=1,dr=.14,sc=!0,d1=1,nc=performance.now(),$h=$t("world"),Ro=$t("hud"),q4=document.querySelector("nav"),ur=new Map,Y4=matchMedia("(pointer:coarse)"),mr=()=>Y4.matches||innerWidth<700;for(let n=0;n<56;n++){let t=document.createElement("i");t.style.cssText="left:"+Math.random()*97+"%;top:"+(81+Math.random()*29)+"%;animation-delay:"+-Math.random()*10+"s;animation-duration:"+(4+Math.random()*6)+"s",$t("fire").append(t)}function Qe(n){pe=n;for(let t of["menu","hangar","play","gameOver"])$t(t).hidden=n!==t&&!(t==="play"&&["pause","pauseHelp","level"].includes(n));$t("overlay").hidden=!["loading","help","pauseHelp","pause","modes","level"].includes(n),$t("pausePanel").hidden=n!=="pause",$t("help").hidden=!n.toLowerCase().includes("help"),$t("modes").hidden=n!=="modes",$t("level").hidden=n!=="level",$t("overlay").classList.toggle("choosing",n==="level"),$t("loading").hidden=n!=="loading",q4.hidden=["play","loading","level","modes"].includes(n);for(let t of ur.keys())t.classList.remove("held");ur.clear(),Yi={},Ss={},mn=null,qi=[0,0],$t("stick").firstChild.style.transform="",n!=="play"&&document.pointerLockElement&&document.exitPointerLock()}function Pe(n,t){$t(n).onclick=e=>{e.stopPropagation(),e.currentTarget.blur(),Bh(),ve("click"),t()}}Pe("how",()=>Qe("help"));Pe("close",()=>Qe(pe==="help"?"menu":"pause"));Pe("back",()=>Qe("menu"));Pe("pauseHow",()=>Qe("pauseHelp"));Pe("home",()=>Qe("menu"));function p1(n){Qe("gameOver"),ve("over"),$t("gameOver").classList.toggle("defeat",n),$t("battleReport").hidden=$t("again").hidden=!n,$t("ending").textContent=n?"\uAE30\uCCB4 \uD30C\uAD34  \xB7  HP 0":"\uAC8C\uC784 \uC624\uBC84",n&&($t("battleReport").textContent="\uC81C "+k.wave+"\uD30C  \xB7  "+Math.floor(k.time)+"\uCD08 \uC0DD\uC874  \xB7  Lv."+k.level+`
\uC801 `+k.kills+"\uB300 \uACA9\uD30C  \xB7  "+k.score.toLocaleString()+"\uC810"),$t(n?"again":"retry").focus()}Pe("date",()=>p1(!1));Pe("again",()=>Lo("play"));Pe("retry",()=>Qe("menu"));Pe("sound",()=>{wo=!wo,Bh(wo),Kh("sound",wo?"audio":"silent",wo?"\uC18C\uB9AC \uB044\uAE30":"\uC18C\uB9AC \uCF1C\uAE30")});function Kh(n,t,e){$t(n).querySelector("use").setAttribute("href","#"+t),$t(n).title=e,$t(n).setAttribute("aria-label",e)}function Z4(){document.fullscreenElement?Kh("full","shrink","\uC804\uCCB4 \uD654\uBA74 \uC885\uB8CC"):Kh("full","expand","\uC804\uCCB4 \uD654\uBA74")}document.addEventListener("fullscreenchange",Z4);document.fullscreenEnabled||($t("full").hidden=!0);Pe("full",()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{$t("full").hidden=!0})});var jh={x:1,y:1};function m1(n,t){let e=$t(n),i=$t(n+"Value");function s(){let o=e.valueAsNumber;jh[t]=o/100,i.value=o+"%",e.setAttribute("aria-valuetext",i.value)}let r="rexSensitivity"+t.toUpperCase();try{let o=Number(localStorage.getItem(r));o>=+e.min&&o<=+e.max&&(e.value=o)}catch{}function a(){try{localStorage.setItem(r,e.value)}catch{}}return e.oninput=s,e.onchange=a,s(),()=>{e.value=e.defaultValue,s(),a()}}var J4=m1("aimX","x"),$4=m1("aimY","y");Pe("resetAim",()=>{J4(),$4()});var Zn=$t("quality"),g1,rc=!1,si=1,cr=0,hr=0,Ao=0,ic=0;try{Zn.value=localStorage.getItem("rexQuality")||"auto"}catch{}function x1(){si=rc?.64:mr()?.9:1,cr=hr=Ao=ic=0}function tu(){return Zn.value==="fast"||Zn.value==="auto"&&(rc||mr()||si<.79)}Zn.onchange=()=>{try{localStorage.setItem("rexQuality",Zn.value)}catch{}x1(),oc()};function oc(){if(!ri)return;let n=innerWidth/innerHeight,t=pe==="hangar",e=Zn.value==="fast",i=t?155e4:e?35e4:Zn.value==="fine"?19e5:mr()?72e4:14e5;d1=t?1:e?rc?.52:.68:Zn.value==="fine"?1:si;let s=t||!tu();ri.shadowMap.enabled=s,dn&&s&&(dn.shadow.needsUpdate=!0,ic=0),Sn.aspect=n,Sn.fov=t?38:n<1?82:68,Sn.updateProjectionMatrix();let r=Math.min(e?1:1.5,devicePixelRatio,Math.sqrt(i/(innerWidth*innerHeight)))*d1;($h.width!==Math.floor(innerWidth*r)||$h.height!==Math.floor(innerHeight*r))&&ri.setDrawingBufferSize(innerWidth,innerHeight,r)}addEventListener("resize",oc);function K4(){if(ri)return;ri=new Wl({canvas:$h,antialias:!mr(),alpha:!1,powerPreference:"high-performance"}),g1=Sd(ri);let n=ri.getContext(),t=n.getExtension("WEBGL_debug_renderer_info");rc=!!t&&/swiftshader|llvmpipe/i.test(n.getParameter(t.UNMASKED_RENDERER_WEBGL)),x1(),ri.shadowMap.type=no,Sn=new Ze(65,1,.15,1050),an=r1(),Ti=new Ni,Ti.background=new Rt(594205),Ti.fog=new qs(660772,.013);let e=(a,o,l,c,u)=>{let f=new Ks(c,u);return f.position.set(a,o,l),Ti.add(f),f},i=e(10,22,-9,16772307,2.35);i.castShadow=!0,Object.assign(i.shadow.camera,{left:-16,right:16,top:16,bottom:-16}),i.shadow.mapSize.set(1024,1024),i.shadow.normalBias=.045,e(-10,6,8,16742969,3),e(-6,7,-10,13034751,1.05),e(0,10,12,7520255,2.8),Ti.add(new $s(14085119,10861528,1.55));let s=new Wt(new Ke(12,12.8,.6,72),new In({color:2634818,shininess:18}));s.position.y=-.34,s.receiveShadow=!0,Ti.add(s);for(let a of[8.4,11.5,11.75]){let o=new Wt(new hs(a,a+.09,110),new ye({color:a===11.5?16739618:6451843}));o.rotation.x=-Math.PI*.5,Ti.add(o)}let r=new eo(140,90,2703956,2703956);r.position.y=-.54,Ti.add(r)}function j4(){if(Bn)return;Bn=new Ni,Bn.background=new Rt(12767967),Bn.fog=new qs(11452366,.0047),Bn.add(new $s(16775404,11122130,1.75)),dn=new Ks(16769460,2.15),dn.castShadow=!0,Object.assign(dn.shadow.camera,{left:-113,right:113,top:113,bottom:-113,near:10,far:460}),dn.shadow.mapSize.setScalar(mr()?768:1024),dn.shadow.normalBias=.15,dn.shadow.bias=-2e-4,Bn.add(dn,dn.target);let n=new Wt(new Xn(760,40,24),new De({side:He,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;
 float hash(vec2 n){return fract(sin(dot(n,vec2(14.315,81.93)))*43758.55);}
 float noise(vec2 n){vec2 f=fract(n);n=floor(n);f=f*f*(3.-2.*f);return mix(mix(hash(n),hash(n+vec2(1,0)),f.x),mix(hash(n+vec2(0,1)),hash(n+vec2(1,1)),f.x),f.y);}
 void main(){
 vec3 d=normalize(dir);float h=max(d.y,0.);
 vec2 p=d.xz/(h+.08)*3.;float n=0.;float m=.54;
 for(int i=0;i<5;i++){n+=m*noise(p);p=p*2.12+3.2;m*=.51;}
 vec3 col=mix(vec3(.74,.80,.85),vec3(.18,.38,.62),sqrt(h));
 col=mix(col,vec3(.98,.94,.93),smoothstep(.45,.72,n)*smoothstep(0.,.22,h)*.83);
 gl_FragColor=vec4(col,1.);
 }`}));n.renderOrder=100,Bn.add(n),Bn.userData.sky=n}var pn,Io=0,Po=0;function Q4(){if(pn){pn.ground.restore();for(let t of pn.all){if(t.dead&&t.spans){for(let[e,i,s,r]of t.spans)if(r){let a=e.mesh.geometry.attributes.position;a.array.set(r,i*3),a.needsUpdate=!0}}t.dead=!1,t.hp=t.max}k.army?.clean(),Ie.dispose(),Bn.remove(Ie.root)}else pn=Jd(Bn);let n=new nn;Bn.add(n),Ie={...Cd(n),root:n},k={x:17,z:43,yaw:.373,pitch:-.109,phase:0,time:0,speed:0,score:0,count:0,combo:0,timer:0,hit:0,impact:Md(),finish:0,hitTone:0,recoil:0,gun:0,missile:0,stomp:0,bite:0,third:!1,noticeT:0,eventT:0,city:pn,shots:0,damaged:new Set,smokeAt:0},Io=Po=0,Id(k,Co),an.equip(0),Co&&(k.army=Vd(k,Ie,Wi)),k.rockets=Fd(k,Ie,Wi),k.missileFlash=0,$t("frame").hidden=!1,pr=Bn,pr.add(an.root),an.root.visible=!1}function Lo(n){Qe("loading"),setTimeout(()=>{try{K4(),n==="hangar"?(an.equip(0),pr=Ti,pr.add(an.root),an.root.visible=!0,an.root.position.set(0,0,0),an.root.rotation.y=0,Eo=-.48,sc=!0,fr=1,dr=.14):(j4(),Q4(),ve("roar")),Qe(n),oc(),nc=performance.now(),n==="play"&&eu()}catch(t){console.error(t),$t("loading").textContent="\uAC8C\uC784\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. WebGL 2 \uC9C0\uC6D0 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694."}},40)}Pe("start",()=>Qe("modes"));Pe("cancelMode",()=>Qe("menu"));Pe("survival",()=>{Co=!0,Lo("play")});Pe("free",()=>{Co=!1,Lo("play")});Pe("view",()=>Lo("hangar"));Pe("restart",()=>Lo("play"));function eu(){if(!mr()&&!document.pointerLockElement)try{Ro.requestPointerLock?.()?.catch(()=>{})}catch{}}function Do(){pe==="play"&&($t("stats").textContent="\uD30C\uAD34 "+k.count+"\uAC1C   \xB7   "+k.score.toLocaleString()+"\uC810",$t("equipment").textContent=(Co?"\uC0DD\uC874 \uBAA8\uB4DC  \xB7  \uC81C "+k.wave+"\uD30C  \xB7  HP "+k.hp+"/"+k.maxHp:"\uC790\uC720 \uD30C\uAD34")+"  \xB7  Lv."+k.level+`
`+Ud(k),Qe("pause"))}function nu(){Qe("play"),eu(),nc=performance.now()}Pe("stop",Do);Pe("resume",nu);function iu(n){k.notice=n,k.noticeT=1.45}function _1(){k.xp-=k.need,k.level++,k.need=100+45*(k.level-1),ec=Ld(k),$t("levelTitle").textContent="LEVEL "+String(k.level).padStart(2,"0"),$t("cards").replaceChildren(...ec.map((n,t)=>{let e=document.createElement("button"),i=n.label==="\uC790\uB3D9 \uBB34\uAE30 \uD574\uAE08"?"new":n.label==="\uBB34\uAE30 \uAC15\uD654"?"weapon":"support";return e.className="card "+i,e.dataset.key=n.key,e.innerHTML="<small>"+n.label+"<kbd>"+(t+1)+'</kbd></small><svg aria-hidden="true"><use href="#art-'+n.icon+'"/></svg><b>'+n.name+"</b><span>"+(n.key==="repair"?"HP +60":"LV. "+n.level)+"</span><p>"+n.text+"</p>",e.onclick=()=>y1(t),e})),Qe("level"),ve("level")}function y1(n){pe!=="level"||!ec[n]||(iu(Dd(k,ec[n].key)),an.equip(k.ranks.barrels),ve("click"),k.xp>=k.need?_1():nu())}function v1(){k.third=!k.third,k.pitch=Math.min(k.pitch,Ih(k.third)),$t("frame").hidden=k.third,iu(k.third?"3\uC778\uCE6D  \xB7  \uCD94\uC801 \uC2DC\uC810":"1\uC778\uCE6D  \xB7  \uC870\uC885\uC11D \uC2DC\uC810"),ve("click")}Pe("camera",v1);window.addEventListener("blur",Do);document.addEventListener("visibilitychange",()=>{document.hidden&&Do()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===Ro&&pe!=="play"?document.exitPointerLock():!document.pointerLockElement&&pe==="play"&&Do()});addEventListener("keydown",n=>{if(!n.repeat){if(pe==="level"){["1","2","3"].includes(n.key)&&y1(Number(n.key)-1);return}if(n.code==="Escape"||n.code==="KeyP"){pe==="pause"?nu():pe==="play"?Do():pe==="pauseHelp"?Qe("pause"):(pe==="help"||pe==="hangar"||pe==="gameOver"||pe==="modes")&&Qe("menu");return}pe==="play"&&(n.code==="KeyV"&&v1(),Yi[n.code]=Ss[n.code]=!0,(n.code==="Space"||n.code.startsWith("Arrow"))&&n.preventDefault())}});addEventListener("keyup",n=>Yi[n.code]=!1);function Qh(n,t){n*=jh.x,t*=jh.y,Io=Xi(Io+n*5,-1,1),Po=Xi(Po+t*5,-1,1),k.yaw-=n,k.pitch=Xi(k.pitch-t,-1.37,Ih(k.third))}function M1(n){mn={x:n.clientX,y:n.clientY,id:n.pointerId}}Ro.oncontextmenu=$t("touch").oncontextmenu=n=>n.preventDefault();Ro.onpointerdown=n=>{if(pe==="play"){if(n.pointerType==="mouse"){eu();let t=n.button===2?"missile":"gun";Yi[t]=Ss[t]=!0}(!mn||n.pointerType==="mouse")&&M1(n),document.pointerLockElement||Ro.setPointerCapture(n.pointerId)}};$t("hangar").onwheel=n=>{n.preventDefault(),fr=Xi(fr+n.deltaY*65e-5,.59,1.38),sc=!1};$t("hangar").onpointerdown=n=>{n.target.tagName!=="BUTTON"&&(mn={x:n.clientX,y:n.clientY,id:n.pointerId},sc=!1,$t("hangar").setPointerCapture(n.pointerId))};addEventListener("pointermove",n=>{if(pe==="play"&&document.pointerLockElement){Qh(n.movementX*.00235,n.movementY*.00235);return}if(!mn||mn.id!==n.pointerId)return;let t=n.clientX-mn.x,e=n.clientY-mn.y;if(pe==="play"){let i=n.pointerType==="mouse"?.00235:.005;Qh(t*i,e*i)}pe==="hangar"&&(Eo-=t*.009,dr=Xi(dr+e*.006,-.12,1.1)),mn.x=n.clientX,mn.y=n.clientY});function S1(n){mn?.id===n.pointerId&&(mn=null),n.pointerType==="mouse"&&(Yi[n.button===2?"missile":"gun"]=!1)}addEventListener("pointerup",S1);addEventListener("pointercancel",S1);for(let n of document.querySelectorAll("#touch button")){let t=n.dataset.key;n.onpointerdown=e=>{pe!=="play"||ur.has(n)||(n.setPointerCapture(e.pointerId),ur.set(n,e.pointerId),n.classList.add("held"),Yi[t]=Ss[t]=!0,t==="gun"&&M1(e))},n.onpointerup=n.onpointercancel=n.onlostpointercapture=e=>{ur.get(n)===e.pointerId&&(ur.delete(n),n.classList.remove("held"),Yi[t]=!1,e.type==="pointercancel"&&(Ss[t]=!1),mn?.id===e.pointerId&&(mn=null))}}var wi=$t("stick");wi.onpointerdown=n=>{wi.setPointerCapture(n.pointerId),wi.onpointermove(n)};wi.onpointermove=n=>{if(!wi.hasPointerCapture(n.pointerId))return;let t=wi.getBoundingClientRect(),e=n.clientX-t.x-t.width/2,i=n.clientY-t.y-t.height/2,s=Math.max(t.width*.42,Math.hypot(e,i));qi=[e/s,i/s],wi.firstChild.style.transform="translate("+qi[0]*t.width*.36+"px,"+qi[1]*t.width*.36+"px)"};wi.onlostpointercapture=()=>{qi=[0,0],wi.firstChild.style.transform=""};function Wi(n,t,e=1){if(!n||n.dead)return;if(n.hp=Math.max(0,n.hp-Od(n,t,k.ranks)*e),k.hit=.15,n.hp<1e-6&&(n.hp=0),(t==="gun"||t==="missile")&&!k.hitTone&&(k.hitTone=.08,(n.enemy||n.p)&&ve(n.enemy?"steel":"concrete")),n.hp>0){n.p&&n.hp<n.max*.32&&k.damaged.add(n);return}(n.enemy||n.p||n.kind==="\uCC28\uB7C9")&&(k.finish=.21);let i=Math.hypot(k.x-n.x,k.z-n.z),s=((n.x-k.x)*Math.cos(k.yaw)-(n.z-k.z)*Math.sin(k.yaw))/(i||1);if(n.enemy||n.p?k.impact.kick(n.p?"collapse":"blast",s,Math.max(.09,1-i/160)):i<9&&n.kind==="\uCC28\uB7C9"&&k.impact.kick("ram",s,.67),k.damaged.delete(n),n.dead=!0,n.spans){for(let l of n.spans){let[c,u,f]=l;f>u&&!l[3]&&(l[3]=c.mesh.geometry.attributes.position.array.slice(u*3,f*3))}pn.remove(n)}k.combo=Math.min(99,k.combo+1),k.timer=3.2,k.count++;let r=Pd(k,n),a=(n.enemy?750:n.p?500:n.kind==="\uCC28\uB7C9"?100:25)*Math.min(k.combo,10);if(k.score+=a,k.event=(n.human?"\uBCF4\uD589\uC790 \uCDA9\uB3CC":n.kind+" \uD30C\uAD34")+"   +"+a.toLocaleString()+"  \xB7  +"+r+" XP",k.eventT=1,n.enemy){n.mesh.visible=!1,k.kills++,Ie.blast(n.mesh.position,3.8,!0),ve("major");return}let o=new bi(n.x,1,n.z);n.p?(Ie.collapse(n,k),ve("major")):n.human?Ie.puff(o,2,.7,!1):Ie.blast(o,n.kind==="\uCC28\uB7C9"?2.8:1.3)}function t5(n){if(k.time+=n,Ie.tick(n),k.time>=k.smokeAt){k.smokeAt=k.time+.42;for(let p of k.damaged){if(Math.hypot(k.x-p.x,k.z-p.z)>165)continue;let[S,y]=p.p[0],[_,R]=p.p[1];Ie.puff(new bi((S+_)/2,p.h-.5,(y+R)/2),8,3.8,!1)}}for(let p of["grace","hurt","hit","finish","hitTone","timer","noticeT","eventT","gun","missile","missileFlash","stomp","bite"])k[p]=Math.max(0,k[p]-n);k.timer||(k.combo=0),k.recoil*=Math.exp(-10*n);let t=p=>Yi[p]||Ss[p]?1:0;Qh((t("ArrowRight")-t("ArrowLeft"))*n*1.7,(t("ArrowDown")-t("ArrowUp"))*n*1.3);let e=t("KeyD")-t("KeyA")+qi[0],i=t("KeyW")-t("KeyS")-qi[1],s=Math.hypot(e,i),r=Math.sin(k.yaw),a=Math.cos(k.yaw),o=t("ShiftLeft")||t("ShiftRight")||Math.hypot(...qi)>.92,l=(o?28:14)*(1+.1*k.ranks.boost)*Math.min(1,s);if(k.speed+=(l-k.speed)*(1-Math.exp(-9*n)),s>.01){let p=k.speed*n/s,S=(e*a-i*r)*p,y=(-i*a-e*r)*p,_=Xi(k.x+S,-490,490),R=Xi(k.z+y,-558,556);(_!==k.x+S||R!==k.z+y)&&iu("\uC791\uC804 \uAD6C\uC5ED \uACBD\uACC4");let A=pn.nearby(_,R,4.6);for(let w of A)w.p||Wi(w,1);if(!A.some(w=>w.p))k.x=_,k.z=R;else{pn.nearby(_,k.z,4.6).some(w=>w.p)||(k.x=_),pn.nearby(k.x,R,4.6).some(w=>w.p)||(k.z=R);for(let w of A)w.p&&Wi(w,n*(o?13:5))}let b=k.phase;k.phase+=n*k.speed*.42,Math.floor(b/Math.PI)!==Math.floor(k.phase/Math.PI)&&(ve("step"),k.impact.kick("step",Math.floor(k.phase/Math.PI)%2?1:-1,o?1:.61))}if(k.echo&&k.time>=k.echo.at){let{point:p,radius:S,share:y}=k.echo;k.echo=null,Ie.ring(p,S,16745030),ve("major"),k.impact.kick("stomp",0,.54);for(let _ of rr(k,p,S))Wi(_,"stomp",y)}if(t("Space")&&!k.stomp){let p=34+5*(k.ranks.stomp-1);k.ranks.echo&&(k.echo={point:new bi(k.x,0,k.z),at:k.time+.7,radius:p,share:.3+.1*k.ranks.echo}),pn.ground.crater(k.x,k.z,16),k.stomp=k.stompTime,k.impact.kick("stomp"),k.bite=.7,ve("roar"),ve("major"),Ie.ring(new bi(k.x,0,k.z),p);for(let S=0;S<12;S++)Ie.blast(new bi(k.x+9*Math.sin(S*.524),.2,k.z+9*Math.cos(S*.524)),2.6);for(let S of rr(k,new bi(k.x,0,k.z),p))Wi(S,"stomp")}let c=Math.min(1,k.speed/13),u=k.pitch,f=pn.ground.height(k.x,k.z),d=new bi(k.x,f+10.9+Math.sin(k.time*2)*.06+c*.22*Math.cos(k.phase*2),k.z),h=d.clone();if(h.y=f+7,k.army&&(k.army.tick(n,h),k.hp<=0)){p1(!0);return}k.rockets.tick(n,d),Nd(k,n,Ie,Wi,d);let{dir:m,hit:x,sight:g=x}=yd(k,Sn,d,u,n);if(k.target=x.obj?.p&&x.obj.hp===x.obj.max&&Ie.obscures(d,x.point)?null:x.obj,k.aimPoint=g.point,(t("gun")||t("KeyF"))&&!k.gun){k.gun=.104/(1+.15*(k.ranks.gun-1)),k.recoil=.013,k.shots++;let p=1+k.ranks.barrels;k.impact.kick("gun",k.shots%2?1:-1,1+k.ranks.barrels*.095),ve("shot");for(let S=0;S<p;S++){let y=(k.shots+S)%2?1:-1,_=y*(1.7+.68*S),R=d.clone().add(new bi(a*_-r*3,-1.45-.42*(S%2),-r*_-a*3)),A=x;if(S){let b=y*.012*Math.ceil(S/2),w=m.clone().add(new bi(a*b,.003*S,-r*b)).normalize();A=pn.trace(d,w),k.army&&(A=k.army.trace(d,w,A))}Ie.beam(R,A.point,.12),Ie.puff(R,1.8,.15,!0),A.dist<490&&(Ie.blast(A.point,S?.7:1.35),A.point.y<1&&pn.ground.crater(A.point.x,A.point.z,3.3),Wi(A.obj,"gun",A.obj?.enemy?(1+.38*(p-1))/p:1))}}(t("missile")||t("KeyE"))&&!k.missile&&(k.missile=k.missileTime,k.rockets.fire(x,d)),pn.move(n,k.time,k.x,k.z,tu(),k.yaw,k.third),Ss={},an.root.position.set(k.x,f,k.z),an.root.rotation.y=k.yaw,an.root.visible=k.third,k.third&&an.animate(k.time,k.phase,c,k.bite,u+k.recoil),k.impact.update(k,Sn,n,c,e,i,Io,Po),Io*=Math.exp(-6*n),Po*=Math.exp(-6*n),dn.position.set(k.x+42,220,k.z-92),dn.target.position.set(k.x,0,k.z),pr.userData.sky.position.copy(Sn.position),dn.shadow.autoUpdate=!1,ri.shadowMap.enabled&&k.time>=ic&&(dn.shadow.needsUpdate=!0,ic=k.time+(Zn.value==="fine"?.033:.095)),Ie.flush(),Sn.updateMatrixWorld(),u1(k,Sn),k.xp>=k.need&&_1()}function b1(n){requestAnimationFrame(b1);let t=(n-nc)/1e3,e=Xi(t,0,.09);if(nc=n,!(pe!=="hangar"&&pe!=="play")){if(pe==="play")t5(e);else{sc&&(Eo-=e*.135);let i=fr*Math.max(26,30/Math.max(.45,Sn.aspect));Sn.position.set(Math.sin(Eo)*i*Math.cos(dr),5+Math.sin(dr)*i,-Math.cos(Eo)*i*Math.cos(dr)),Sn.lookAt(0,5.4+(1-fr)*4,Math.min(0,(fr-1)*5)),an.animate(n*.001,0,0,.16,0)}if(pe==="play"&&Zn.value==="auto"&&t>0&&(hr+=Math.min(t,.12),cr++,cr>=24||hr>.85)){let i=hr/cr,s=si;Ao=i<.018?Ao+hr:0,i>.024&&cr>=6?si=Math.max(.54,si*.85):Ao>4&&si<1&&(si=Math.min(1,si+.06),Ao=0),s!==si&&oc(),cr=0,hr=0}e5()}}function e5(){return ri.render(pr,Sn),pe==="play"&&Zn.value!=="fast"?g1(k.impact,tu()):!1}requestAnimationFrame(b1)});n5();})();
