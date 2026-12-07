var se=globalThis,ae=se.ShadowRoot&&(se.ShadyCSS===void 0||se.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,de=Symbol(),Le=new WeakMap,q=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==de)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ae&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=Le.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&Le.set(t,e))}return e}toString(){return this.cssText}},Te=i=>new q(typeof i=="string"?i:i+"",void 0,de),pe=(i,...e)=>{let t=i.length===1?i[0]:e.reduce((n,r,o)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+i[o+1],i[0]);return new q(t,i,de)},He=(i,e)=>{if(ae)i.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let n=document.createElement("style"),r=se.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=t.cssText,i.appendChild(n)}},me=ae?i=>i:i=>i instanceof CSSStyleSheet?(e=>{let t="";for(let n of e.cssRules)t+=n.cssText;return Te(t)})(i):i;var{is:ut,defineProperty:dt,getOwnPropertyDescriptor:pt,getOwnPropertyNames:mt,getOwnPropertySymbols:ht,getPrototypeOf:ft}=Object,le=globalThis,Fe=le.trustedTypes,gt=Fe?Fe.emptyScript:"",bt=le.reactiveElementPolyfillSupport,Y=(i,e)=>i,he={toAttribute(i,e){switch(e){case Boolean:i=i?gt:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,e){let t=i;switch(e){case Boolean:t=i!==null;break;case Number:t=i===null?null:Number(i);break;case Object:case Array:try{t=JSON.parse(i)}catch{t=null}}return t}},ze=(i,e)=>!ut(i,e),Ne={attribute:!0,type:String,converter:he,reflect:!1,useDefault:!1,hasChanged:ze};Symbol.metadata??=Symbol("metadata"),le.litPropertyMetadata??=new WeakMap;var L=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Ne){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&dt(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:o}=pt(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:r,set(s){let u=r?.call(this);o?.call(this,s),this.requestUpdate(e,u,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ne}static _$Ei(){if(this.hasOwnProperty(Y("elementProperties")))return;let e=ft(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Y("properties"))){let t=this.properties,n=[...mt(t),...ht(t)];for(let r of n)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[n,r]of t)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[t,n]of this.elementProperties){let r=this._$Eu(t,n);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let r of n)t.unshift(me(r))}else e!==void 0&&t.push(me(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return He(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let o=(n.converter?.toAttribute!==void 0?n.converter:he).toAttribute(t,n.type);this._$Em=e,o==null?this.removeAttribute(r):this.setAttribute(r,o),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let o=n.getPropertyOptions(r),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:he;this._$Em=r;let u=s.fromAttribute(t,o.type);this[r]=u??this._$Ej?.get(r)??u,this._$Em=null}}requestUpdate(e,t,n,r=!1,o){if(e!==void 0){let s=this.constructor;if(r===!1&&(o=this[e]),n??=s.getPropertyOptions(e),!((n.hasChanged??ze)(o,t)||n.useDefault&&n.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:o},s){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),o!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,o]of this._$Ep)this[r]=o;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,o]of n){let{wrapped:s}=o,u=this[r];s!==!0||this._$AL.has(r)||u===void 0||this.C(r,void 0,o,u)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(t)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};L.elementStyles=[],L.shadowRootOptions={mode:"open"},L[Y("elementProperties")]=new Map,L[Y("finalized")]=new Map,bt?.({ReactiveElement:L}),(le.reactiveElementVersions??=[]).push("2.1.2");var we=globalThis,We=i=>i,ce=we.trustedTypes,De=ce?ce.createPolicy("lit-html",{createHTML:i=>i}):void 0,Ge="$lit$",F=`lit$${Math.random().toFixed(9).slice(2)}$`,Ke="?"+F,_t=`<${Ke}>`,V=document,J=()=>V.createComment(""),X=i=>i===null||typeof i!="object"&&typeof i!="function",xe=Array.isArray,yt=i=>xe(i)||typeof i?.[Symbol.iterator]=="function",fe=`[ 	
\f\r]`,Z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ie=/-->/g,Ve=/>/g,D=RegExp(`>|${fe}(?:([^\\s"'>=/]+)(${fe}*=${fe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Be=/'/g,Ue=/"/g,qe=/^(?:script|style|textarea|title)$/i,ke=i=>(e,...t)=>({_$litType$:i,strings:e,values:t}),f=ke(1),It=ke(2),Vt=ke(3),B=Symbol.for("lit-noChange"),y=Symbol.for("lit-nothing"),je=new WeakMap,I=V.createTreeWalker(V,129);function Ye(i,e){if(!xe(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return De!==void 0?De.createHTML(e):e}var vt=(i,e)=>{let t=i.length-1,n=[],r,o=e===2?"<svg>":e===3?"<math>":"",s=Z;for(let u=0;u<t;u++){let a=i[u],c,m,p=-1,v=0;for(;v<a.length&&(s.lastIndex=v,m=s.exec(a),m!==null);)v=s.lastIndex,s===Z?m[1]==="!--"?s=Ie:m[1]!==void 0?s=Ve:m[2]!==void 0?(qe.test(m[2])&&(r=RegExp("</"+m[2],"g")),s=D):m[3]!==void 0&&(s=D):s===D?m[0]===">"?(s=r??Z,p=-1):m[1]===void 0?p=-2:(p=s.lastIndex-m[2].length,c=m[1],s=m[3]===void 0?D:m[3]==='"'?Ue:Be):s===Ue||s===Be?s=D:s===Ie||s===Ve?s=Z:(s=D,r=void 0);let w=s===D&&i[u+1].startsWith("/>")?" ":"";o+=s===Z?a+_t:p>=0?(n.push(c),a.slice(0,p)+Ge+a.slice(p)+F+w):a+F+(p===-2?u:w)}return[Ye(i,o+(i[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},Q=class i{constructor({strings:e,_$litType$:t},n){let r;this.parts=[];let o=0,s=0,u=e.length-1,a=this.parts,[c,m]=vt(e,t);if(this.el=i.createElement(c,n),I.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(r=I.nextNode())!==null&&a.length<u;){if(r.nodeType===1){if(r.hasAttributes())for(let p of r.getAttributeNames())if(p.endsWith(Ge)){let v=m[s++],w=r.getAttribute(p).split(F),b=/([.?@])?(.*)/.exec(v);a.push({type:1,index:o,name:b[2],strings:w,ctor:b[1]==="."?be:b[1]==="?"?_e:b[1]==="@"?ye:K}),r.removeAttribute(p)}else p.startsWith(F)&&(a.push({type:6,index:o}),r.removeAttribute(p));if(qe.test(r.tagName)){let p=r.textContent.split(F),v=p.length-1;if(v>0){r.textContent=ce?ce.emptyScript:"";for(let w=0;w<v;w++)r.append(p[w],J()),I.nextNode(),a.push({type:2,index:++o});r.append(p[v],J())}}}else if(r.nodeType===8)if(r.data===Ke)a.push({type:2,index:o});else{let p=-1;for(;(p=r.data.indexOf(F,p+1))!==-1;)a.push({type:7,index:o}),p+=F.length-1}o++}}static createElement(e,t){let n=V.createElement("template");return n.innerHTML=e,n}};function G(i,e,t=i,n){if(e===B)return e;let r=n!==void 0?t._$Co?.[n]:t._$Cl,o=X(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),o===void 0?r=void 0:(r=new o(i),r._$AT(i,t,n)),n!==void 0?(t._$Co??=[])[n]=r:t._$Cl=r),r!==void 0&&(e=G(i,r._$AS(i,e.values),r,n)),e}var ge=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??V).importNode(t,!0);I.currentNode=r;let o=I.nextNode(),s=0,u=0,a=n[0];for(;a!==void 0;){if(s===a.index){let c;a.type===2?c=new ee(o,o.nextSibling,this,e):a.type===1?c=new a.ctor(o,a.name,a.strings,this,e):a.type===6&&(c=new ve(o,this,e)),this._$AV.push(c),a=n[++u]}s!==a?.index&&(o=I.nextNode(),s++)}return I.currentNode=V,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},ee=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=G(this,e,t),X(e)?e===y||e==null||e===""?(this._$AH!==y&&this._$AR(),this._$AH=y):e!==this._$AH&&e!==B&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):yt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==y&&X(this._$AH)?this._$AA.nextSibling.data=e:this.T(V.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=Q.createElement(Ye(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let o=new ge(r,this),s=o.u(this.options);o.p(t),this.T(s),this._$AH=o}}_$AC(e){let t=je.get(e.strings);return t===void 0&&je.set(e.strings,t=new Q(e)),t}k(e){xe(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,n,r=0;for(let o of e)r===t.length?t.push(n=new i(this.O(J()),this.O(J()),this,this.options)):n=t[r],n._$AI(o),r++;r<t.length&&(this._$AR(n&&n._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let n=We(e).nextSibling;We(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},K=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,o){this.type=1,this._$AH=y,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=y}_$AI(e,t=this,n,r){let o=this.strings,s=!1;if(o===void 0)e=G(this,e,t,0),s=!X(e)||e!==this._$AH&&e!==B,s&&(this._$AH=e);else{let u=e,a,c;for(e=o[0],a=0;a<o.length-1;a++)c=G(this,u[n+a],t,a),c===B&&(c=this._$AH[a]),s||=!X(c)||c!==this._$AH[a],c===y?e=y:e!==y&&(e+=(c??"")+o[a+1]),this._$AH[a]=c}s&&!r&&this.j(e)}j(e){e===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},be=class extends K{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===y?void 0:e}},_e=class extends K{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==y)}},ye=class extends K{constructor(e,t,n,r,o){super(e,t,n,r,o),this.type=5}_$AI(e,t=this){if((e=G(this,e,t,0)??y)===B)return;let n=this._$AH,r=e===y&&n!==y||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,o=e!==y&&(n===y||r);r&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ve=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){G(this,e)}};var wt=we.litHtmlPolyfillSupport;wt?.(Q,ee),(we.litHtmlVersions??=[]).push("3.3.3");var Ze=(i,e,t)=>{let n=t?.renderBefore??e,r=n._$litPart$;if(r===void 0){let o=t?.renderBefore??null;n._$litPart$=r=new ee(e.insertBefore(J(),o),o,void 0,t??{})}return r._$AI(i),r};var Se=globalThis,N=class extends L{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ze(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}};N._$litElement$=!0,N.finalized=!0,Se.litElementHydrateSupport?.({LitElement:N});var xt=Se.litElementPolyfillSupport;xt?.({LitElement:N});(Se.litElementVersions??=[]).push("4.2.2");function St(i){return i==="hedge"||i==="fence"||i==="pergola"}function Je(i){return(i.outdoor??[]).filter(e=>e.area_id&&e.points.length>=3&&!St(e.type)).map(e=>({id:e.id,name:(e.name??"").trim(),area_id:e.area_id??null,points:e.points,floor_material:"wood",outdoor:!0,panel:e.panel,hidden:e.hidden,no_state:e.no_state}))}function ue(i){return[...i.rooms,...Je(i)]}var $t={type:"none",pitch:35,overhang:.4},hn={wall_exterior:.24,wall_interior:.12,grid:.05,north:0,roof:{...$t}};var Et=new Set(["lamp_ceiling","lamp_fan","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","lamp_floor","lamp_uplight","lamp_table","lamp_wall","led_strip","lamp_bollard","lamp_garden"]);var kt=new Set([...Et,"radiator","ac_unit","awning","robot_vacuum","inverter","home_battery","wallbox","meter","pool_pump","pool_heat_pump","pool_dosing","tv_board","tv_wall","neon_sign","desk","fridge","fridge_smart","stove","kitchen_tall","dishwasher","washer","dryer","kitchen","island","sink"]);function $e(i){let e=0;for(let t=0;t<i.length;t++){let[n,r]=i[t],[o,s]=i[(t+1)%i.length];e+=n*s-o*r}return e/2}function U(i,e){let t=!1;for(let n=0,r=e.length-1;n<e.length;r=n++){let[o,s]=e[n],[u,a]=e[r];s>i[1]!=a>i[1]&&i[0]<(u-o)*(i[1]-s)/(a-s)+o&&(t=!t)}return t}function Xe(i,e){let t=new Set,n=e;for(;n&&!t.has(n);){t.add(n);let r=i.devices?.[n];if(!r)return null;if(r.area_id)return r.area_id;n=r.parent_device_id}return null}var E=(i,e)=>[i[0]-e[0],i[1]-e[1]],z=(i,e)=>[i[0]+e[0],i[1]+e[1]],T=(i,e)=>[i[0]*e,i[1]*e],ne=(i,e)=>i[0]*e[0]+i[1]*e[1],j=(i,e)=>i[0]*e[1]-i[1]*e[0],te=i=>Math.hypot(i[0],i[1]),O=i=>{let e=te(i)||1;return[i[0]/e,i[1]/e]},Qe=i=>[-i[1],i[0]],et=i=>[i[1],-i[0]];function tt(i,e,t=[]){let n=e.eps??.005,r=[],o=t.filter(l=>Math.hypot(l.b[0]-l.a[0],l.b[1]-l.a[1])>.05),s=[],u=l=>{for(let d=0;d<s.length;d++)if(Math.abs(s[d][0]-l[0])<=n&&Math.abs(s[d][1]-l[1])<=n)return d;return s.push([l[0],l[1]]),s.length-1},a=[];for(let l of i){let d=l.points;if(d.length<3||Math.abs($e(d))<1e-6)continue;let h=$e(d)>0,g=d.map(u);for(let _=0;_<d.length;_++){let k=g[_],x=g[(_+1)%d.length];k!==x&&a.push(h?{u:k,v:x,room:l.id,edge:_,forward:!0}:{u:x,v:k,room:l.id,edge:_,forward:!1})}}let c=o.map(l=>[u(l.a),u(l.b)]),m=new Set;for(let l of i){let d=l.points;d.length<3||(l.wall_splits??[]).forEach((h,g)=>{if(!h||g>=d.length)return;let _=d[g],k=E(d[(g+1)%d.length],_),x=te(k);for(let M of h)M>n&&M<x-n&&m.add(u(z(_,T(k,M/x))))})}let p=[];for(let l of a){let d=s[l.u],h=s[l.v],g=E(h,d),_=te(g),k=T(g,1/_),x=[];for(let S=0;S<s.length;S++){if(S===l.u||S===l.v)continue;let $=E(s[S],d),P=ne($,k);P<=n||P>=_-n||Math.abs(j(k,$))<=n&&x.push({t:P,id:S})}x.sort((S,$)=>S.t-$.t);let M=[{t:0,id:l.u},...x,{t:_,id:l.v}];for(let S=0;S+1<M.length;S++){let $=M[S],P=M[S+1],lt=l.forward?$.t:_-P.t,ct=l.forward?P.t:_-$.t;p.push({u:$.id,v:P.id,room:l.room,edge:l.edge,t0:lt,t1:ct})}}let v=new Map;for(let l of p){let d=l.u<l.v?`${l.u}-${l.v}`:`${l.v}-${l.u}`,h=v.get(d);h||v.set(d,h=[]),h.push(l)}let w=l=>({room_id:l.room,edge:l.edge,t0:l.t0,t1:l.t1}),b=new Map;for(let l of p){let d=`${l.room}:${l.edge}`;b.set(d,[...b.get(d)??[],l.t0].sort((h,g)=>h-g))}let A=l=>{let d=i.find(g=>g.id===l.room)?.wall_heights?.[l.edge];if(!Array.isArray(d))return d;let h=b.get(`${l.room}:${l.edge}`)??[];return d[h.indexOf(l.t0)]??null},C=l=>{let d=l.map(A).filter(g=>typeof g=="number"&&g>0);if(d.length)return Math.min(...d);let h=l.map(g=>i.find(_=>_.id===g.room)?.ceiling_height);return h.every(g=>typeof g=="number"&&g>0)?Math.max(...h):void 0},W=l=>{let d=l.map(h=>i.find(g=>g.id===h.room)?.wall_thickness?.[h.edge]).filter(h=>typeof h=="number"&&h>0);return d.length?Math.max(...d):void 0},re=l=>{for(let d of l){let h=i.find(x=>x.id===d.room),g=h?.wall_slopes?.[d.edge];if(!h||!g)continue;let _=h.points[d.edge],k=h.points[(d.edge+1)%h.points.length];return{p:[_[0],_[1]],q:[k[0],k[1]],h0:Math.max(.05,g[0]),h1:Math.max(.05,g[1])}}},oe=l=>l.some(d=>A(d)===0),Re=l=>{let d=re(l);return d?{height:Math.max(d.h0,d.h1),slope:d}:{height:C(l)}},Pe=[],Oe=[],R=[];for(let l of v.values()){let d=l[0],h=l.find(g=>g!==d&&g.u===d.v&&g.v===d.u&&g.room!==d.room);for(let g of l)g!==d&&g!==h&&g.room!==d.room&&r.push(`overlap:${d.room}:${g.room}`);if(oe(h?[d,h]:[d])){h&&Pe.push([d.room,h.room]),Oe.push(h?[w(d),w(h)]:[w(d)]);continue}if(h){let g=W([d,h])??e.interior;R.push({a:d.u,b:d.v,left:g/2,right:g/2,exterior:!1,roomLeft:d.room,roomRight:h.room,sources:[w(d),w(h)],...Re([d,h])})}else R.push({a:d.u,b:d.v,left:0,right:W([d])??e.exterior,exterior:!0,roomLeft:d.room,roomRight:null,sources:[w(d)],...Re([d])})}let H=l=>O(E(s[l.b],s[l.a]));for(let l of R){if(l.exterior||l.free)continue;let d=new Set;for(let g of[l.a,l.b])for(let _ of R)!_.exterior||_.free||_.a!==g&&_.b!==g||Math.abs(j(H(l),H(_)))>1e-6||(_.roomLeft===l.roomLeft?d.add("left"):_.roomLeft===l.roomRight&&d.add("right"));if(d.size!==1)continue;let h=l.left+l.right;d.has("left")?(l.left=0,l.right=h):(l.left=h,l.right=0)}let ie=new Map;for(let l of R)!l.exterior&&!l.free&&l.left+l.right>0&&(l.left===0||l.right===0)&&ie.set(l,l.left===0?-1:1);for(let l=!0;l;){l=!1;for(let d of R){if(d.exterior||d.free||ie.has(d)||d.left!==d.right||d.left<=0)continue;let h=new Set;for(let k of[d.a,d.b]){let x=R.filter($=>$!==d&&!$.free&&($.a===k||$.b===k)&&Math.abs(j(H(d),H($)))<=1e-6);if(x.length!==1||x[0].exterior)continue;let M=ie.get(x[0]);if(!M)continue;let S=H(d)[0]*H(x[0])[0]+H(d)[1]*H(x[0])[1];h.add(S>0?M:-M)}if(h.size!==1)continue;let g=d.left+d.right,_=[...h][0];d.left=_===1?g:0,d.right=_===1?0:g,ie.set(d,_),l=!0}}o.forEach((l,d)=>{let[h,g]=c[d];if(h===g)return;let _=[(l.a[0]+l.b[0])/2,(l.a[1]+l.b[1])/2],k=i.find(P=>P.points.length>=3&&U(_,P.points))?.id??null,x=(l.thickness??e.interior)/2,M=typeof l.height=="number"&&l.height>0?l.height:void 0,S=l.slope,$=S?{p:[l.a[0],l.a[1]],q:[l.b[0],l.b[1]],h0:Math.max(.05,S[0]),h1:Math.max(.05,S[1])}:void 0;R.push({free:l.id,a:h,b:g,left:x,right:x,exterior:!1,roomLeft:k,roomRight:k,sources:[],...$?{height:Math.max($.h0,$.h1),slope:$}:{height:M}})}),R=At(R,s,m);let Ce=Pt(R,s);return{walls:R.map((l,d)=>{let h=s[l.a],g=s[l.b],_=Ce.get(`${d}:a`),k=Ce.get(`${d}:b`),x=Ot([_.right,k.left,g,k.right,_.left,h],1e-6);return{id:Mt(h,g),a:[h[0],h[1]],b:[g[0],g[1]],left:l.left,right:l.right,exterior:l.exterior,roomLeft:l.roomLeft,roomRight:l.roomRight,sources:l.sources,footprint:x,...l.free?{free:l.free}:{},...l.height!==void 0?{height:l.height}:{},...l.slope?{slope:l.slope}:{}}}),warnings:[...new Set(r)],open:Pe,noWalls:Oe}}function Mt(i,e){let t=o=>Math.round(o*100),[n,r]=i[0]<e[0]||i[0]===e[0]&&i[1]<=e[1]?[i,e]:[e,i];return`w_${t(n[0])}_${t(n[1])}_${t(r[0])}_${t(r[1])}`}function Ee(i){return{...i,a:i.b,b:i.a,left:i.right,right:i.left,roomLeft:i.roomRight,roomRight:i.roomLeft}}function At(i,e,t=new Set){let n=i.slice(),r=!0;for(;r;){r=!1;let o=new Map;n.forEach((s,u)=>{for(let a of[s.a,s.b]){let c=o.get(a);c||o.set(a,c=[]),c.push(u)}});for(let[s,u]of o){if(u.length!==2||t.has(s))continue;let a=n[u[0]],c=n[u[1]],m=a.b!==s&&c.a!==s;if(a.b!==s&&(a=Ee(a)),c.a!==s&&(c=Ee(c)),a.a===c.b)continue;let p=O(E(e[a.b],e[a.a])),v=O(E(e[c.b],e[c.a]));if(Math.abs(j(p,v))>1e-6||ne(p,v)<=0||a.free||c.free||a.height!==c.height||a.slope||c.slope||a.exterior!==c.exterior||a.roomLeft!==c.roomLeft||a.roomRight!==c.roomRight||Math.abs(a.left-c.left)>1e-9||Math.abs(a.right-c.right)>1e-9)continue;let w={...a,b:c.b,sources:Rt(a.sources,c.sources)},b=m?Ee(w):w,A=n.filter((C,W)=>W!==u[0]&&W!==u[1]);A.push(b),n.length=0,n.push(...A),r=!0;break}}return n}function Rt(i,e){let t=i.map(n=>({...n}));for(let n of e){let r=t.find(o=>o.room_id===n.room_id&&o.edge===n.edge&&(Math.abs(o.t1-n.t0)<1e-6||Math.abs(n.t1-o.t0)<1e-6));r?(r.t0=Math.min(r.t0,n.t0),r.t1=Math.max(r.t1,n.t1)):t.push({...n})}return t}function Pt(i,e){let t=new Map;i.forEach((r,o)=>{let s=O(E(e[r.b],e[r.a])),u=[[r.a,{key:`${o}:a`,d:s,left:r.left,right:r.right,angle:Math.atan2(s[1],s[0])}],[r.b,{key:`${o}:b`,d:T(s,-1),left:r.right,right:r.left,angle:Math.atan2(-s[1],-s[0])}]];for(let[a,c]of u){let m=t.get(a);m||t.set(a,m=[]),m.push(c)}});let n=new Map;for(let[r,o]of t){let s=e[r];o.sort((c,m)=>c.angle-m.angle);let u=c=>({left:z(s,T(Qe(c.d),c.left)),right:z(s,T(et(c.d),c.right))});for(let c of o)n.set(c.key,u(c));if(o.length<2)continue;let a=4*Math.max(...o.map(c=>Math.max(c.left,c.right)))+1e-9;for(let c=0;c<o.length;c++){let m=o[c],p=o[(c+1)%o.length],v=z(s,T(Qe(m.d),m.left)),w=z(s,T(et(p.d),p.right)),b=j(m.d,p.d);if(Math.abs(b)<1e-4)continue;let A=j(E(w,v),p.d)/b,C=z(v,T(m.d,A));te(E(C,s))>a||(n.get(m.key).left=C,n.get(p.key).right=C)}}return n}function Ot(i,e){let t=i.filter((r,o)=>te(E(r,i[(o+1)%i.length]))>e),n=!0;for(;n&&t.length>3;){n=!1;for(let r=0;r<t.length;r++){let o=t[(r+t.length-1)%t.length],s=t[r],u=t[(r+1)%t.length],a=E(s,o),c=E(u,s);if(Math.abs(j(O(a),O(c)))<1e-7&&ne(a,c)>0){t=t.filter((m,p)=>p!==r),n=!0;break}}}return t}function nt(i,e,t){let n=i.points[e],r=i.points[(e+1)%i.points.length],o=O(E(r,n));return z(n,T(o,t))}function rt(i,e,t){if(i.wall){let r=t.find(u=>u.id===i.wall);if(!r||Math.hypot(r.b[0]-r.a[0],r.b[1]-r.a[1])<.05)return null;let o=O(E(r.b,r.a));return{room:{id:i.room_id,name:"",area_id:null,points:[r.a,r.b,z(r.a,[-o[1],o[0]])]},edge:0}}let n=e.find(r=>r.id===i.room_id);return n&&i.edge<n.points.length?{room:n,edge:i.edge}:null}function ot(i,e,t){if(!e.wall)return Ct(i,t.room,t.edge,e.offset);let n=i.find(o=>o.free===e.wall);if(!n)return null;let r=nt(t.room,0,e.offset);return{wall:n,s:ne(E(r,n.a),O(E(n.b,n.a)))}}function Ct(i,e,t,n){for(let r of i){if(!r.sources.find(u=>u.room_id===e.id&&u.edge===t&&n>=u.t0-1e-6&&n<=u.t1+1e-6))continue;let s=nt(e,t,n);return{wall:r,s:ne(E(s,r.a),O(E(r.b,r.a)))}}return null}function it(i){return i.floors.flatMap(e=>ue(e).map(t=>({id:t.id,name:t.name,floor:e.name,area_id:t.area_id??null})))}function st(i){let e=[],t=new Set;for(let n of i.floors){let r=tt(n.rooms,{exterior:i.settings.wall_exterior,interior:i.settings.wall_interior},n.walls??[]).walls;for(let o of n.openings){if(o.type==="window"&&!(o.sill<.1))continue;let s=rt(o,n.rooms,n.walls??[]),u=s&&ot(r,o,s),a=u?.wall.roomLeft,c=u?.wall.roomRight;if(u&&(!a||!c)){let p=u.wall,v=Math.hypot(p.b[0]-p.a[0],p.b[1]-p.a[1])||1,w=[(p.b[0]-p.a[0])/v,(p.b[1]-p.a[1])/v],b=a?-1:1,A=(b>0?p.left:p.right)+.5,C=u.s,W=[p.a[0]+w[0]*C-w[1]*b*A,p.a[1]+w[1]*C+w[0]*b*A],re=ue(n).find(oe=>oe.outdoor&&U(W,oe.points))?.id;a?c=re:a=re}if(!a||!c||a===c)continue;let m=[a,c].sort().join("|");t.has(m)||(t.add(m),e.push([a,c]))}}return e}function Me(i,e,t,n){let r=i.floors.find(o=>o.id===e);return r?ue(r).find(o=>U([t,n],o.points))?.id??null:null}var Lt={title:"Set up locating",lab:"Lab",close:"Close",s_scanners:"1 \xB7 Scanners",s_devices:"2 \xB7 Devices",s_walk:"3 \xB7 Learn",s_live:"4 \xB7 Live",no_bt:"Home Assistant has no Bluetooth set up. Shelly (Gen2/3: Bluetooth scanning passive), ESPHome Bluetooth proxies or a USB adapter will do.",scanners_intro:"These are all Bluetooth scanners Home Assistant knows. Tell NeonPlan which room each one is in.",not_placed:"\u2013 pick a room \u2013",hint_room:"Signals say: {room} \u2013 use it",coverage:"Rooms without a scanner of their own \u2013 learning makes them recognisable anyway:",devices_intro:"Which devices should be located? Best what you always carry \u2013 a watch on the wrist is ideal.",known_keys:'iPhone and Apple Watch with a key (from "Private BLE Device" in Home Assistant):',add:"Add",added:"\u2713 added",remove:"Remove",person:"Person",none:"none",voice_hint:'Ask by voice too: "Where is my iPhone?", "Where is Torsten?", "Who is home?", "Ring my iPhone".',look_hint:"In 3D people stand as a figure; in the view's \u2699 menu: People \u2192 figure, pin or off.",ring:"Ring",ring_hint:'The Home Assistant app on this phone \u2013 then "ring my iPhone" works.',near_title:"Find a device nearby",key_title:"Paste a key",key_name:"Name (e.g. Torsten's iPhone)",key_value:"Key (IRK, 32 characters)",key_bad:"That is not a valid key (32 hex characters or Base64).",helper_title:"\u{1F511} Key helper",helper_build:"Set up the key helper",helper_found:"Key helper found: {name}",helper_watch:"For an Apple Watch",helper_phone:"For an iPhone",helper_watch_steps:'On the watch: Settings \u2192 Bluetooth \u2192 under "Health devices" tap "NeonPlan Key" and pair.',helper_phone_steps:'On the phone: Settings \u2192 Bluetooth \u2192 pair "NeonPlan Key" (it shows as a keyboard).',helper_key:"Key read:",helper_wait:"Waiting for the pairing \u2026",helper_after:'Afterwards remove the device "NeonPlan Key" from the Bluetooth settings again.',helper_next:"\u{1F504} Next device",helper_next_hint:"Tap before every further device: the helper gets a new Bluetooth identity, so a device paired before no longer connects in between.",helper_name:"Name for this device",helper_irk:"Key (IRK) read from the device that just paired:",helper_belongs:"Belongs to: {name}",helper_add_as:"Add as \u201C{name}\u201D",helper_added:"\u2713 \u201C{name}\u201D is now in the list above.",pbd_rename:"Tip: rename it in Home Assistant (Devices & services \u2192 Private BLE Device) to see its name here.",carry:"I am carrying:",offline:"not reachable right now",pbd_summary:"Moving from Bermuda? Take over keys from Home Assistant",worn:"worn",worn_hint:"Worn on the body (watch, band): tells where the person is \u2013 a phone may lie somewhere.",look_title:"People in 3D",look_figure:"Figure",look_pin:"Pin",look_off:"Off",near_summary:"Add an Android phone or a key tag",android_label:"Android phone (HA app)",paste_summary:"Paste a key you already have",near_intro:'Hold the device right next to a scanner. Android: switch on "BLE Transmitter" in the Home Assistant app. Key tags: press once.',near_empty:"Nothing strong nearby yet \u2026",walk_intro:"Go into every room, tap it and walk around slowly for 90 seconds \u2013 into the corners too. Carry all devices.",learning:"Learning {room} \u2026 {left} s left",stop:"Cancel",samples:"{n} samples",quality:"Check accuracy",quality_result:"Accuracy: {p}",relearn_all:"Learn everything anew",live_intro:"This is where NeonPlan sees you now. Walk around and check.",enabled:"Locating on",admins_only:"Show people to admins only",not_heard:"not heard",next:"Next",need_device:"Add a device first.",app_title:"Android with the Home Assistant app",app_none:"Android phone? In the Home Assistant app: Settings \u2192 Companion app \u2192 Manage sensors \u2192 turn on \u201CBLE Transmitter\u201D. It then shows up here by itself.",app_off:"Transmitter is off \u2013 turn it on in the app",app_power:"Transmit power too low \u2013 set it to \u201CHigh\u201D in the app",app_mode:"Set the advertise mode to \u201CLow latency\u201D in the app",helper_android:"Don't pair Android phones or tablets here: they don't send this key in the background. For Android use the Home Assistant app's BLE Transmitter (below).",unheard:"\u26A0 not heard",unheard_hint:"No receiver hears this device right now. Is it on and sending? Android: the Home Assistant app's BLE Transmitter.",fly:"Fly into the rooms on \u201CWhere is \u2026?\u201D and \u201CWho is home?\u201D",fly_hint:"The open NeonPlan views fly into the room of the answer, on \u201CWho is home?\u201D into every room in turn. A tap stops it. Not for people while they are shown to admins only."};function at(i){let e=i.trim().replace(/^irk:/i,""),t=e.replace(/[\s:-]/g,"");if(/^[0-9a-f]{32}$/i.test(t))return t.toLowerCase();try{let n=atob(e.replace(/\s/g,""));if(n.length===16)return[...n].map(r=>r.charCodeAt(0).toString(16).padStart(2,"0")).join("")}catch{}return null}var Tt=/^([0-9a-f]{8})-?([0-9a-f]{4})-?([0-9a-f]{4})-?([0-9a-f]{4})-?([0-9a-f]{12})_(\d{1,5})_(\d{1,5})$/i;function Ht(i){let e=[],t=n=>n.toString(16).padStart(4,"0");for(let[n,r]of Object.entries(i.states)){if(!n.startsWith("sensor."))continue;let o=r.attributes??{};if(!("Transmitting power"in o))continue;let s=Tt.exec(String(o.id??""));if(!s)continue;let u=Number(s[6]),a=Number(s[7]);if(u>65535||a>65535)continue;let c=i.entities?.[n]?.device_id??null,m=c?i.devices?.[c]:void 0,p=String(o.friendly_name??n).replace(/\s*BLE[\s_-]*Transmitter\s*$/i,""),v=c&&Object.entries(i.states).find(([w,b])=>w.startsWith("person.")&&(b.attributes?.device_trackers??[]).some(A=>i.entities?.[A]?.device_id===c))?.[0]||null;e.push({entity:n,name:m?.name_by_user||m?.name||p,key:(s.slice(1,6).join("")+t(u)+t(a)).toLowerCase(),state:String(r.state),power:String(o["Transmitting power"]??""),mode:String(o["Advertise mode"]??""),person:v})}return e.sort((n,r)=>n.name.localeCompare(r.name))}var Ae=class extends N{static properties={hass:{attribute:!1},building:{attribute:!1},_step:{state:!0},_cfg:{state:!0},_near:{state:!0},_live:{state:!0},_quality:{state:!0},_error:{state:!0}};constructor(){super(),this._step="scanners",this._cfg=null,this._near=[],this._live=null,this._quality=null,this._error=""}timer=0;hassSource=null;setLook=null;unsub=null;get t(){return Lt}get voiceLanguage(){return/^en/.test(this.hass?.language??"en")}tr(e,t){return e.replace(/\{(\w+)\}/g,(n,r)=>String(t[r]??""))}get rooms(){return it(this.building).map(e=>e.name||!e.area_id?e:{...e,name:this.hass.areas?.[e.area_id]?.name??e.area_id})}connectedCallback(){super.connectedCallback(),this.load().catch(e=>this._error=`load: ${e?.stack??String(e)}`),this.timer=window.setInterval(()=>{this.tick()},1e3),this.hass.connection.subscribeMessage(e=>this._live=e,{type:"homeplan3d/locate/subscribe"}).then(e=>this.unsub=e).catch(()=>{})}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.timer),this.unsub?.()}async call(e){try{return this._error="",await this.hass.callWS(e)}catch(t){return this._error=t.message??String(t),null}}async load(){let e=await this.call({type:"homeplan3d/locate/config"});if(!e)return;let t={...e.scanner_rooms},n=!1;for(let r of e.scanners){if(t[r.source])continue;let o=this.guessRoom(r)??e.scanner_hints?.[r.source]??null;o&&(t[r.source]=o,n=!0)}this._cfg={...e,scanner_rooms:t},n&&await this.save({scanner_rooms:t})}guessRoom(e){let t=c=>typeof c=="string"&&!!e.device_id&&this.hass.entities?.[c]?.device_id===e.device_id;if(e.device_id)for(let c of this.building.floors){for(let m of c.placements){let p=t(m.entity_id)?Me(this.building,c.id,m.x,m.z):null;if(p)return p}for(let m of c.furniture){if(!Object.values(m).some(t))continue;let p=Me(this.building,c.id,m.x,m.z);if(p)return p}}let n=e.device_id??Object.values(this.hass.devices??{}).find(c=>[c.name_by_user,c.name].some(m=>m&&m.toLowerCase()===e.name.toLowerCase()))?.id??null,r=n?Object.values(this.hass.entities??{}).filter(c=>c.device_id===n&&c.area_id).map(c=>c.area_id):[],o=e.area_id??Xe(this.hass,n)??r[0]??null;if(o){let c=this.rooms.find(m=>m.area_id===o);if(c)return c.id}let s=c=>c.toLowerCase().replace(/[^a-z0-9]+/g," "),u=` ${s(e.name)} `,a=this.rooms.filter(c=>s(c.name).trim().length>=3&&u.includes(s(c.name).trim()));return a.sort((c,m)=>s(m.name).length-s(c.name).length),a.length&&a.filter(c=>s(c.name)===s(a[0].name)).length===1?a[0].id:null}async save(e){let t=[];try{t=st(this.building)}catch(r){console.warn("NeonPlan locate: no door graph",r)}let n=await this.call({type:"homeplan3d/locate/configure",rooms:this.rooms,doors:t,...e});n&&(this._cfg={...n,scanner_rooms:{...n.scanner_rooms}})}async tick(){let e=this.hassSource?.();if(e&&e!==this.hass&&(this.hass=e),this._step==="devices"&&this.nearOpen){let t=await this.call({type:"homeplan3d/locate/nearby"});t&&(this._near=t.devices)}if(this._step==="walk"){let t=await this.call({type:"homeplan3d/locate/calibrate",action:"status"});t&&this._cfg&&(this._cfg={...this._cfg,samples:t.samples},this._live={...this._live??{running:!0,devices:[]},calibration:t.calibration})}}render(){let e=this.t,t=this._cfg,n=[["scanners",e.s_scanners],["devices",e.s_devices],["walk",e.s_walk],["live",e.s_live]];return f`<div class="box" role="dialog" aria-label=${e.title}>
      <header>
        <b>📡 ${e.title}</b>
        <button class="x" @click=${()=>this.remove()} aria-label=${e.close}>✕</button>
      </header>
      <nav>${n.map(([r,o])=>f`<button class=${this._step===r?"on":""} @click=${()=>this._step=r}>${o}</button>`)}</nav>
      ${this._error?f`<pre class="err">${this._error}</pre>`:y}
      ${t?t.bluetooth?this.renderStep(t):f`<p>${e.no_bt}</p>`:f`<p>…</p>`}
    </div>`}renderStep(e){switch(this._step){case"scanners":return this.renderScanners(e);case"devices":return this.renderDevices(e);case"walk":return this.renderWalk(e);default:return this.renderLive(e)}}roomSelect(e,t){let n=[...new Set(this.rooms.map(r=>r.floor))];return f`<select @change=${r=>t(r.target.value||null)}>
      <option value="" ?selected=${!e}>${this.t.not_placed}</option>
      ${n.map(r=>f`<optgroup label=${r}>${this.rooms.filter(o=>o.floor===r).map(o=>f`<option value=${o.id} ?selected=${o.id===e}>${o.name}</option>`)}</optgroup>`)}
    </select>`}renderScanners(e){let t=this.t,n=new Set(Object.values(e.scanner_rooms)),r=this.rooms.filter(o=>!n.has(o.id));return f`<p>${t.scanners_intro}</p>
      <ul class="list">
        ${e.scanners.map(o=>f`<li>
            <span><b>${o.name}</b><small>${o.offline?`\u26A0 ${t.offline}`:o.kind==="shelly"?"Shelly":o.kind==="esphome"?"ESPHome":"Bluetooth"}</small></span>
            ${this.roomSelect(e.scanner_rooms[o.source]??null,s=>{let u={...e.scanner_rooms};s?u[o.source]=s:delete u[o.source],this.save({scanner_rooms:u})})}
            ${e.scanner_hints?.[o.source]&&e.scanner_hints[o.source]!==e.scanner_rooms[o.source]?f`<button class="ghost" @click=${()=>{this.save({scanner_rooms:{...e.scanner_rooms,[o.source]:e.scanner_hints[o.source]}})}}>
                  ${this.tr(t.hint_room,{room:this.rooms.find(s=>s.id===e.scanner_hints[o.source])?.name??""})}
                </button>`:y}
          </li>`)}
      </ul>
      ${r.length?f`<p class="hint">${t.coverage} ${r.map(o=>o.name).join(", ")}</p>`:y}
      <p class="end"><button class="primary" @click=${()=>this._step="devices"}>${t.next} →</button></p>`}personSelect(e,t){let n=Object.keys(this.hass.states).filter(r=>r.startsWith("person."));return f`<select @change=${r=>t(r.target.value||null)}>
      <option value="" ?selected=${!e}>${this.t.person}: ${this.t.none}</option>
      ${n.map(r=>f`<option value=${r} ?selected=${r===e}>${this.hass.states[r].attributes.friendly_name??r}</option>`)}
    </select>`}keyHelpers(){let e=[];for(let[t,n]of Object.entries(this.hass.states)){let r=n.attributes.options;if(!t.startsWith("select.")||!Array.isArray(r)||!r.includes("Heart Sensor")||!r.includes("Keyboard"))continue;let o=this.hass.entities?.[t]?.device_id,s=Object.values(this.hass.entities??{}).find(p=>p.device_id===o&&/_irk$/.test(p.entity_id))?.entity_id,u=s?this.hass.states[s]?.state:void 0,a=o?this.hass.devices?.[o]:void 0,c=a?.name_by_user||a?.name||String(n.attributes.friendly_name??t),m=Object.values(this.hass.entities??{}).find(p=>p.device_id===o&&/_refresh_ble_identity$/.test(p.entity_id))?.entity_id??null;e.push({name:c,select:t,option:n.state,irk:u?at(u):null,ours:a?.model==="neonplan_key"||/neonplan[ _]key/i.test(t),refresh:m})}return e.sort((t,n)=>Number(n.ours)-Number(t.ours))}notCarried=new Set;nearOpen=!1;helperId=null;helperName="";helperPerson=null;helperAdded=null;renderKeyHelper(e){let t=this.t,n=this.keyHelpers(),r=n.find(b=>b.select===this.helperId)??n[0],o=f`<div class="helper-head">
        <h4>${t.helper_title}</h4>
      </div>
      <p class="hint">${t.helper_android}</p>`;if(!r)return o;let s=r.option==="Heart Sensor",u=b=>{this.hass.callService("select","select_option",{entity_id:r.select,option:b})},a=b=>b.match(/../g).reverse().join(""),c=b=>!!r.irk&&!!b&&(b.toLowerCase()===r.irk||b.toLowerCase()===a(r.irk)),m=e.devices.find(b=>c(b.key))?.name??null,p=e.private_ble.find(b=>c(b.key))?.title??null,v=this.helperName||(s?"Apple Watch":"iPhone"),w=b=>`${b.slice(0,4)}\u2026${b.slice(-4)}`;return f`${o}
      ${n.length>1?f`<p class="hint">
            <select
              @change=${b=>{this.helperId=b.target.value,this.requestUpdate()}}
            >
              ${n.map(b=>f`<option value=${b.select} ?selected=${b.select===r.select}>${b.name}</option>`)}
            </select>
          </p>`:f`<p class="hint">${this.tr(t.helper_found,{name:r.name})}</p>`}
      <div class="row">
        <button class=${s?"on":""} @click=${()=>u("Heart Sensor")}>⌚ ${t.helper_watch}</button>
        <button class=${s?"":"on"} @click=${()=>u("Keyboard")}>📱 ${t.helper_phone}</button>
      </div>
      <div class="row">
        <input
          placeholder=${t.helper_name}
          title=${t.helper_name}
          .value=${this.helperName}
          @input=${b=>this.helperName=b.target.value}
        />
        ${this.personSelect(this.helperPerson,b=>{this.helperPerson=b,this.requestUpdate()})}
      </div>
      <p class="hint">${s?t.helper_watch_steps:t.helper_phone_steps}</p>
      <ul class="list">
        <li>
          <span>
            <b>${t.helper_irk}</b>
            <small>${r.irk?w(r.irk):t.helper_wait}</small>
            ${m||p?f`<small>${this.tr(t.helper_belongs,{name:m??p??""})}</small>`:y}
          </span>
          ${r.irk&&!m?f`<button
                class="primary"
                @click=${()=>{this.addDevice(e,{name:v,kind:"irk",key:r.irk},this.helperPerson),this.helperAdded=v,this.helperName=""}}
              >
                ${this.tr(t.helper_add_as,{name:v})}
              </button>`:y}
        </li>
      </ul>
      ${this.helperAdded?f`<p class="hint">${this.tr(t.helper_added,{name:this.helperAdded})}</p>`:y}
      <p class="hint">${t.helper_after}</p>
      ${r.refresh?f`<p class="end">
            <small>${t.helper_next_hint}</small>
            <button @click=${()=>{this.hass.callService("button","press",{entity_id:r.refresh})}}>${t.helper_next}</button>
          </p>`:y}`}notifySelect(e,t){let n=this.hass.services,r=Object.keys(n?.notify??{}).filter(o=>o.startsWith("mobile_app_"));return r.length?f`<select title=${this.t.ring_hint} @change=${o=>t(o.target.value||null)}>
      <option value="" ?selected=${!e}>🔔 ${this.t.ring}: ${this.t.none}</option>
      ${r.map(o=>f`<option value=${`notify.${o}`} ?selected=${e===`notify.${o}`}>🔔 ${o.replace(/^mobile_app_/,"").replace(/_/g," ")}</option>`)}
    </select>`:y}unheardBadge(e){let t=this._live;if(!t?.running)return y;let n=t.devices.find(r=>r.id===e);return!n||n.room||n.last_seen&&Date.now()/1e3-n.last_seen<120?y:f`<small class="warn" title=${this.t.unheard_hint}>${this.t.unheard}</small>`}addDevice(e,t,n=null){let r=`${t.kind}_${t.key.replace(/[^a-z0-9]/gi,"").slice(-10).toLowerCase()}`;e.devices.some(o=>o.id===r)||this.save({devices:[...e.devices,{...t,id:r,person:n,icon:null}]})}renderDevices(e){let t=this.t,n=s=>e.devices.some(u=>u.key.toLowerCase()===s.toLowerCase()),r=(s,u)=>{this.save({devices:e.devices.map(a=>a.id===s?{...a,...u}:a)})},o=Ht(this.hass);return f`<p>${t.devices_intro}</p>
      ${e.devices.length?f`<ul class="list">
            ${e.devices.map(s=>f`<li>
                <input .value=${s.name} @change=${u=>r(s.id,{name:u.target.value})} />
                ${this.personSelect(s.person,u=>r(s.id,{person:u}))}
                ${this.notifySelect(s.notify??null,u=>r(s.id,{notify:u}))}
                <label class="row" title=${t.worn_hint}
                  ><input type="checkbox" .checked=${!!s.wearable} @change=${u=>r(s.id,{wearable:u.target.checked})} />⌚
                  ${t.worn}</label
                >
                ${this.unheardBadge(s.id)}
                <button @click=${()=>{this.save({devices:e.devices.filter(u=>u.id!==s.id)})}}>${t.remove}</button>
              </li>`)}
          </ul>`:y}
      ${o.length?f`<h4>📱 ${t.app_title}</h4>
            <ul class="list">
              ${o.map(s=>{let u=[s.state!=="Transmitting"?t.app_off:null,s.power==="ultraLow"||s.power==="low"?t.app_power:null,s.mode==="lowPower"?t.app_mode:null].filter(a=>!!a);return f`<li>
                  <span
                    ><b>${s.name}</b>${u.map(a=>f`<small class="warn">⚠ ${a}</small>`)}</span
                  >
                  ${n(s.key)?f`<small>${t.added}</small>`:f`<button @click=${()=>this.addDevice(e,{name:s.name,kind:"ibeacon",key:s.key},s.person)}>${t.add}</button>`}
                </li>`})}
            </ul>`:y}
      ${this.renderKeyHelper(e)}
      <details
        class="pbd"
        @toggle=${s=>{this.nearOpen=s.target.open}}
      >
        <summary>📱 ${t.near_summary}</summary>
        <p class="hint">${t.near_intro}</p>
        ${o.length?y:f`<p class="hint">${t.app_none}</p>`}
        <ul class="list">
          ${(()=>{let s=new Set,u=this._near.filter(a=>a.ibeacon?a.rssi>=-90:!a.random&&a.rssi>=-68).sort((a,c)=>+!!c.ibeacon-+!!a.ibeacon||c.rssi-a.rssi).filter(a=>!a.ibeacon||!s.has(a.ibeacon)&&!!s.add(a.ibeacon)).slice(0,5);return u.length?u.map(a=>f`<li>
                    <span><b>${a.ibeacon?`\u{1F4F1} ${t.android_label}`:a.name??a.address}</b><small>${a.rssi} dBm</small></span>
                    ${n(a.ibeacon??a.address)?f`<small>${t.added}</small>`:f`<button @click=${()=>this.addDevice(e,a.ibeacon?{name:t.android_label,kind:"ibeacon",key:a.ibeacon}:{name:a.name??a.address,kind:"mac",key:a.address})}>${t.add}</button>`}
                  </li>`):f`<li><small>${t.near_empty}</small></li>`})()}
        </ul>
      </details>
      <details class="pbd">
        <summary>🔑 ${t.paste_summary}</summary>
      <div class="row">
        <input id="keyname" placeholder=${t.key_name} />
        <input id="keyvalue" placeholder=${t.key_value} spellcheck="false" autocomplete="off" />
        <button
          @click=${()=>{let s=this.renderRoot.querySelector("#keyname").value.trim(),u=at(this.renderRoot.querySelector("#keyvalue").value);if(!u){this._error=t.key_bad;return}this._error="",this.addDevice(e,{name:s||"iPhone",kind:"irk",key:u})}}
        >
          ${t.add}
        </button>
      </div>
      </details>
      <p class="end"><button class="primary" ?disabled=${!e.devices.length} @click=${()=>this._step="walk"}>${t.next} →</button></p>`}renderWalk(e){let t=this.t,n=this._live?.calibration??null;if(!e.devices.length)return f`<p>${t.need_device}</p>`;let r=u=>Math.max(0,...e.devices.map(a=>e.samples[a.id]?.[u]??0)),o=[...new Set(this.rooms.map(u=>u.floor))],s=this._quality;return f`<p>${t.walk_intro}</p>
      ${e.devices.length>1?f`<div class="row">
            <b>${t.carry}</b>
            ${e.devices.map(u=>f`<label class="row"
                ><input
                  type="checkbox"
                  .checked=${!this.notCarried.has(u.id)}
                  @change=${a=>{a.target.checked?this.notCarried.delete(u.id):this.notCarried.add(u.id),this.requestUpdate()}}
                />
                ${u.name} ${this.unheardBadge(u.id)}</label
              >`)}
          </div>`:y}
      ${n?f`<div class="learning">
            ${this.tr(t.learning,{room:this.rooms.find(u=>u.id===n.room)?.name??"",left:n.left})}
            <div class="bar"><i style="width:${Math.round((90-n.left)/90*100)}%"></i></div>
            <button @click=${()=>{this.call({type:"homeplan3d/locate/calibrate",action:"stop"})}}>${t.stop}</button>
          </div>`:y}
      ${o.map(u=>f`<h4>${u}</h4>
          <div class="rooms">
            ${this.rooms.filter(a=>a.floor===u).map(a=>{let c=r(a.id),m=s&&c>0?e.devices.map(v=>s[v.id]?.rooms[a.id]).filter(v=>typeof v=="number"):[],p=m.length?Math.min(...m):null;return f`<button
                  class=${n?.room===a.id?"on":c>=30?"done":""}
                  ?disabled=${!!n}
                  @click=${async()=>{let v=e.devices.filter(b=>!this.notCarried.has(b.id)).map(b=>b.id),w=await this.call({type:"homeplan3d/locate/calibrate",action:"start",room:a.id,seconds:90,devices:v});w&&(this._live={...this._live??{running:!0,devices:[]},calibration:w.calibration}),w&&!e.enabled&&await this.save({enabled:!0})}}
                >
                  ${c>=30?"\u2713 ":""}${a.name}<small>${this.tr(t.samples,{n:c})}${p!==null?` \xB7 ${Math.round(p*100)} %`:""}</small>
                </button>`})}
          </div>`)}
      <p class="end">
        <button @click=${async()=>this._quality=await this.call({type:"homeplan3d/locate/quality"})}>${t.quality}</button>
        ${s?f`<b>${this.tr(t.quality_result,{p:e.devices.map(u=>`${u.name} ${s[u.id]?.overall!=null?Math.round(s[u.id].overall*100):"\u2013"} %`).join(" \xB7 ")})}</b>`:y}
        <button class="primary" @click=${()=>this._step="live"}>${t.next} →</button>
      </p>
      <p class="end"><button class="ghost" @click=${()=>{this.call({type:"homeplan3d/locate/calibrate",action:"clear"}).then(()=>this.load())}}>${t.relearn_all}</button></p>`}renderLive(e){let t=this.t,n=this._live,r=o=>this.rooms.find(s=>s.id===o)?.name;return f`<p>${t.live_intro}</p>
      ${this.voiceLanguage?f`<p class="hint">${t.voice_hint}</p>`:y}
      <label class="row"><input type="checkbox" .checked=${e.enabled} @change=${o=>{this.save({enabled:o.target.checked})}} /> ${t.enabled}</label>
      <label class="row"><input type="checkbox" .checked=${e.admins_only} @change=${o=>{this.save({admins_only:o.target.checked})}} /> ${t.admins_only}</label>
      <label class="row" title=${t.fly_hint}
        ><input type="checkbox" .checked=${e.fly!==!1} @change=${o=>{this.save({fly:o.target.checked})}} /> ${t.fly}</label
      >
      ${this.setLook?f`<div class="row">
            <b>${t.look_title}</b>
            ${["figure","pin","off"].map(o=>f`<button
                class=${(this.building.settings.person_look??"figure")===o?"on":""}
                @click=${()=>{this.setLook?.(o),this.building={...this.building,settings:{...this.building.settings,person_look:o==="figure"?null:o}}}}
              >
                ${o==="figure"?t.look_figure:o==="pin"?t.look_pin:t.look_off}
              </button>`)}
          </div>`:y}
      <ul class="list big">
        ${(n?.devices??[]).map(o=>f`<li>
            <span><b>${o.name}</b></span>
            <span>${o.room?f`<b class="room">${r(o.room)}</b> <small>${Math.round((o.probability??0)*100)} %</small>`:f`<small>${t.not_heard}</small>`}</span>
          </li>`)}
      </ul>`}static styles=pe`
    :host {
      position: fixed;
      inset: 0;
      z-index: 10000;
      display: grid;
      place-items: center;
      background: #02060fcc;
      font: 14px/1.4 system-ui, sans-serif;
      color: #e6f7ff;
    }
    .box {
      width: min(640px, calc(100vw - 16px));
      max-height: calc(100vh - 16px);
      overflow: auto;
      background: #0b1120;
      border: 1px solid #37e0ff66;
      border-radius: 14px;
      padding: 14px;
      box-shadow: 0 10px 40px #000a;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    header small {
      font-weight: 400;
      color: #ffb86b;
      margin-left: 6px;
    }
    nav {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin: 10px 0;
    }
    button,
    select,
    input {
      font: inherit;
      color: #e6f7ff;
      background: #16233d;
      border: 1px solid #37e0ff44;
      border-radius: 8px;
      padding: 7px 10px;
    }
    button {
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    button.on,
    button.primary {
      background: #37e0ff;
      color: #04121c;
      font-weight: 700;
    }
    button.done {
      border-color: #5dd39e;
    }
    button.ghost {
      background: transparent;
    }
    .x {
      background: transparent;
      border: none;
      font-size: 18px;
    }
    .list {
      list-style: none;
      padding: 0;
      margin: 8px 0;
      display: grid;
      gap: 6px;
    }
    .list li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      background: #101a2e;
      border-radius: 10px;
      padding: 8px 10px;
    }
    .list li span {
      display: flex;
      flex-direction: column;
    }
    .list.big li {
      font-size: 16px;
    }
    small {
      opacity: 0.75;
      font-size: 12px;
    }
    .rooms {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .rooms button {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      min-width: 120px;
    }
    .learning {
      background: #13233f;
      border: 1px solid #37e0ff;
      border-radius: 10px;
      padding: 10px;
      margin: 8px 0;
      font-weight: 700;
    }
    .bar {
      height: 8px;
      background: #0b1120;
      border-radius: 4px;
      margin: 8px 0;
      overflow: hidden;
    }
    .bar i {
      display: block;
      height: 100%;
      background: #37e0ff;
    }
    .hint {
      opacity: 0.8;
      font-size: 13px;
    }
    .warn {
      display: block;
      color: #ffb74d;
      font-size: 12px;
    }
    .end {
      display: flex;
      gap: 8px;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      margin: 6px 0;
    }
    .room {
      color: #37e0ff;
    }
    a {
      color: #37e0ff;
    }
    .helper-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 12px;
    }
    .helper-head h4 {
      margin: 0;
    }
    a.install {
      background: #37e0ff;
      color: #04121c;
      font-weight: 700;
      text-decoration: none;
      border-radius: 10px;
      padding: 8px 14px;
    }
    details.pbd summary {
      cursor: pointer;
      opacity: 0.85;
      margin: 8px 0;
    }
    .err {
      color: #ff8fa3;
      white-space: pre-wrap;
      font-size: 12px;
    }
    h4 {
      margin: 12px 0 4px;
    }
  `};customElements.get("fp3d-locate-setup")||customElements.define("fp3d-locate-setup",Ae);function Hn(i,e,t,n){document.querySelector("fp3d-locate-setup")?.remove();let r=document.createElement("fp3d-locate-setup");r.hass=i,r.hassSource=t??null,r.setLook=n??null,r.building=e,document.body.append(r)}export{Hn as openLocateSetup};
