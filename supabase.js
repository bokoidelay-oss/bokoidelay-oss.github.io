From: <Saved by Blink>
Snapshot-Content-Location: https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js
Subject: 
Date: Sun, 20 Dec 2026 09:30:41 GMT
MIME-Version: 1.0
Content-Type: multipart/related;
	type="text/html";
	boundary="----MultipartBoundary--5uKdjDbH5DAwgNl52hjK2qa8CN8fVoIdszfdZN7Ntk----"


------MultipartBoundary--5uKdjDbH5DAwgNl52hjK2qa8CN8fVoIdszfdZN7Ntk----
Content-Type: text/html
Content-ID: <frame-1C4B85CDB048F8CB98106EFAD8132EDE@mhtml.blink>
Content-Transfer-Encoding: quoted-printable
Content-Location: https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js

<html><head><meta http-equiv=3D"Content-Type" content=3D"text/html; charset=
=3DUTF-8"><meta name=3D"color-scheme" content=3D"light dark"><link id=3D"vi=
a_inject_css_blocker" type=3D"text/css" rel=3D"stylesheet" href=3D"https://=
cdn.jsdelivr.net/via_inject_blocker.css"></head><body><pre style=3D"word-wr=
ap: break-word; white-space: pre-wrap;">!function(e,t){"object"=3D=3Dtypeof=
 exports&amp;&amp;"object"=3D=3Dtypeof module?module.exports=3Dt():"functio=
n"=3D=3Dtypeof define&amp;&amp;define.amd?define([],t):"object"=3D=3Dtypeof=
 exports?exports.supabase=3Dt():e.supabase=3Dt()}(self,(()=3D&gt;(()=3D&gt;=
{"use strict";var e,t,s,r,i=3D{235:(e,t,s)=3D&gt;{s.r(t),s.d(t,{AuthAdminAp=
i:()=3D&gt;ie,AuthApiError:()=3D&gt;T,AuthClient:()=3D&gt;ne,AuthError:()=
=3D&gt;w,AuthImplicitGrantRedirectError:()=3D&gt;x,AuthInvalidCredentialsEr=
ror:()=3D&gt;$,AuthInvalidTokenResponseError:()=3D&gt;A,AuthPKCEGrantCodeEx=
changeError:()=3D&gt;C,AuthRetryableFetchError:()=3D&gt;R,AuthSessionMissin=
gError:()=3D&gt;j,AuthUnknownError:()=3D&gt;E,AuthWeakPasswordError:()=3D&g=
t;L,CustomAuthError:()=3D&gt;O,GoTrueAdminApi:()=3D&gt;K,GoTrueClient:()=3D=
&gt;re,NavigatorLockAcquireTimeoutError:()=3D&gt;X,isAuthApiError:()=3D&gt;=
S,isAuthError:()=3D&gt;k,isAuthRetryableFetchError:()=3D&gt;I,isAuthSession=
MissingError:()=3D&gt;P,isAuthWeakPasswordError:()=3D&gt;U,lockInternals:()=
=3D&gt;Y,navigatorLock:()=3D&gt;Z});const r=3D"2.65.0",i=3D{"X-Client-Info"=
:`gotrue-js/${r}`},n=3D"X-Supabase-Api-Version",o=3D{"2024-01-01":{timestam=
p:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},a=3D()=3D&gt;"un=
defined"!=3Dtypeof document,c=3D{tested:!1,writable:!1},l=3D()=3D&gt;{if(!a=
())return!1;try{if("object"!=3Dtypeof globalThis.localStorage)return!1}catc=
h(e){return!1}if(c.tested)return c.writable;const e=3D`lswt-${Math.random()=
}${Math.random()}`;try{globalThis.localStorage.setItem(e,e),globalThis.loca=
lStorage.removeItem(e),c.tested=3D!0,c.writable=3D!0}catch(e){c.tested=3D!0=
,c.writable=3D!1}return c.writable};function h(e){const t=3D{},s=3Dnew URL(=
e);if(s.hash&amp;&amp;"#"=3D=3D=3Ds.hash[0])try{new URLSearchParams(s.hash.=
substring(1)).forEach(((e,s)=3D&gt;{t[s]=3De}))}catch(e){}return s.searchPa=
rams.forEach(((e,s)=3D&gt;{t[s]=3De})),t}const u=3De=3D&gt;{let t;return t=
=3De||("undefined"=3D=3Dtypeof fetch?(...e)=3D&gt;Promise.resolve().then(s.=
bind(s,907)).then((({default:t})=3D&gt;t(...e))):fetch),(...e)=3D&gt;t(...e=
)},d=3De=3D&gt;"object"=3D=3Dtypeof e&amp;&amp;null!=3D=3De&amp;&amp;"statu=
s"in e&amp;&amp;"ok"in e&amp;&amp;"json"in e&amp;&amp;"function"=3D=3Dtypeo=
f e.json,f=3Dasync(e,t,s)=3D&gt;{await e.setItem(t,JSON.stringify(s))},p=3D=
async(e,t)=3D&gt;{const s=3Dawait e.getItem(t);if(!s)return null;try{return=
 JSON.parse(s)}catch(e){return s}},g=3Dasync(e,t)=3D&gt;{await e.removeItem=
(t)};class y{constructor(){this.promise=3Dnew y.promiseConstructor(((e,t)=
=3D&gt;{this.resolve=3De,this.reject=3Dt}))}}function v(e){const t=3De.spli=
t(".");if(3!=3D=3Dt.length)throw new Error("JWT is not valid: not a JWT str=
ucture");if(!/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}=3D?$|[a-z0-9_-]{2}(=3D=3D)?=
$)$/i.test(t[1]))throw new Error("JWT is not valid: payload is not in base6=
4url format");const s=3Dt[1];return JSON.parse(function(e){const t=3D"ABCDE=
FGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=3D";let s,r,i,n=
,o,a,c,l=3D"",h=3D0;for(e=3De.replace("-","+").replace("_","/");h&lt;e.leng=
th;)n=3Dt.indexOf(e.charAt(h++)),o=3Dt.indexOf(e.charAt(h++)),a=3Dt.indexOf=
(e.charAt(h++)),c=3Dt.indexOf(e.charAt(h++)),s=3Dn&lt;&lt;2|o&gt;&gt;4,r=3D=
(15&amp;o)&lt;&lt;4|a&gt;&gt;2,i=3D(3&amp;a)&lt;&lt;6|c,l+=3DString.fromCha=
rCode(s),64!=3Da&amp;&amp;0!=3Dr&amp;&amp;(l+=3DString.fromCharCode(r)),64!=
=3Dc&amp;&amp;0!=3Di&amp;&amp;(l+=3DString.fromCharCode(i));return l}(s))}f=
unction m(e){return("0"+e.toString(16)).substr(-2)}async function _(e,t,s=
=3D!1){const r=3Dfunction(){const e=3Dnew Uint32Array(56);if("undefined"=3D=
=3Dtypeof crypto){const e=3D"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrst=
uvwxyz0123456789-._~",t=3De.length;let s=3D"";for(let r=3D0;r&lt;56;r++)s+=
=3De.charAt(Math.floor(Math.random()*t));return s}return crypto.getRandomVa=
lues(e),Array.from(e,m).join("")}();let i=3Dr;s&amp;&amp;(i+=3D"/PASSWORD_R=
ECOVERY"),await f(e,`${t}-code-verifier`,i);const n=3Dawait async function(=
e){if("undefined"=3D=3Dtypeof crypto||void 0=3D=3D=3Dcrypto.subtle||"undefi=
ned"=3D=3Dtypeof TextEncoder)return console.warn("WebCrypto API is not supp=
orted. Code challenge method will default to use plain instead of sha256.")=
,e;const t=3Dawait async function(e){const t=3D(new TextEncoder).encode(e),=
s=3Dawait crypto.subtle.digest("SHA-256",t),r=3Dnew Uint8Array(s);return Ar=
ray.from(r).map((e=3D&gt;String.fromCharCode(e))).join("")}(e);return btoa(=
t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=3D+$/,"")}(r);return[n,r=
=3D=3D=3Dn?"plain":"s256"]}y.promiseConstructor=3DPromise;const b=3D/^2[0-9=
]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;class w extends Error=
{constructor(e,t,s){super(e),this.__isAuthError=3D!0,this.name=3D"AuthError=
",this.status=3Dt,this.code=3Ds}}function k(e){return"object"=3D=3Dtypeof e=
&amp;&amp;null!=3D=3De&amp;&amp;"__isAuthError"in e}class T extends w{const=
ructor(e,t,s){super(e,t,s),this.name=3D"AuthApiError",this.status=3Dt,this.=
code=3Ds}}function S(e){return k(e)&amp;&amp;"AuthApiError"=3D=3D=3De.name}=
class E extends w{constructor(e,t){super(e),this.name=3D"AuthUnknownError",=
this.originalError=3Dt}}class O extends w{constructor(e,t,s,r){super(e,s,r)=
,this.name=3Dt,this.status=3Ds}}class j extends O{constructor(){super("Auth=
 session missing!","AuthSessionMissingError",400,void 0)}}function P(e){ret=
urn k(e)&amp;&amp;"AuthSessionMissingError"=3D=3D=3De.name}class A extends =
O{constructor(){super("Auth session or user missing","AuthInvalidTokenRespo=
nseError",500,void 0)}}class $ extends O{constructor(e){super(e,"AuthInvali=
dCredentialsError",400,void 0)}}class x extends O{constructor(e,t=3Dnull){s=
uper(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=3Dnull,thi=
s.details=3Dt}toJSON(){return{name:this.name,message:this.message,status:th=
is.status,details:this.details}}}class C extends O{constructor(e,t=3Dnull){=
super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=3Dnull,th=
is.details=3Dt}toJSON(){return{name:this.name,message:this.message,status:t=
his.status,details:this.details}}}class R extends O{constructor(e,t){super(=
e,"AuthRetryableFetchError",t,void 0)}}function I(e){return k(e)&amp;&amp;"=
AuthRetryableFetchError"=3D=3D=3De.name}class L extends O{constructor(e,t,s=
){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=3Ds}}func=
tion U(e){return k(e)&amp;&amp;"AuthWeakPasswordError"=3D=3D=3De.name}const=
 D=3De=3D&gt;e.msg||e.message||e.error_description||e.error||JSON.stringify=
(e),N=3D[502,503,504];async function F(e){var t;if(!d(e))throw new R(D(e),0=
);if(N.includes(e.status))throw new R(D(e),e.status);let s,r;try{s=3Dawait =
e.json()}catch(e){throw new E(D(e),e)}const i=3Dfunction(e){const t=3De.hea=
ders.get(n);if(!t)return null;if(!t.match(b))return null;try{return new Dat=
e(`${t}T00:00:00.0Z`)}catch(e){return null}}(e);if(i&amp;&amp;i.getTime()&g=
t;=3Do["2024-01-01"].timestamp&amp;&amp;"object"=3D=3Dtypeof s&amp;&amp;s&a=
mp;&amp;"string"=3D=3Dtypeof s.code?r=3Ds.code:"object"=3D=3Dtypeof s&amp;&=
amp;s&amp;&amp;"string"=3D=3Dtypeof s.error_code&amp;&amp;(r=3Ds.error_code=
),r){if("weak_password"=3D=3D=3Dr)throw new L(D(s),e.status,(null=3D=3D=3D(=
t=3Ds.weak_password)||void 0=3D=3D=3Dt?void 0:t.reasons)||[]);if("session_n=
ot_found"=3D=3D=3Dr)throw new j}else if("object"=3D=3Dtypeof s&amp;&amp;s&a=
mp;&amp;"object"=3D=3Dtypeof s.weak_password&amp;&amp;s.weak_password&amp;&=
amp;Array.isArray(s.weak_password.reasons)&amp;&amp;s.weak_password.reasons=
.length&amp;&amp;s.weak_password.reasons.reduce(((e,t)=3D&gt;e&amp;&amp;"st=
ring"=3D=3Dtypeof t),!0))throw new L(D(s),e.status,s.weak_password.reasons)=
;throw new T(D(s),e.status||500,r)}async function M(e,t,s,r){var i;const a=
=3DObject.assign({},null=3D=3Dr?void 0:r.headers);a[n]||(a[n]=3Do["2024-01-=
01"].name),(null=3D=3Dr?void 0:r.jwt)&amp;&amp;(a.Authorization=3D`Bearer $=
{r.jwt}`);const c=3Dnull!=3D=3D(i=3Dnull=3D=3Dr?void 0:r.query)&amp;&amp;vo=
id 0!=3D=3Di?i:{};(null=3D=3Dr?void 0:r.redirectTo)&amp;&amp;(c.redirect_to=
=3Dr.redirectTo);const l=3DObject.keys(c).length?"?"+new URLSearchParams(c)=
.toString():"",h=3Dawait async function(e,t,s,r,i,n){const o=3D((e,t,s,r)=
=3D&gt;{const i=3D{method:e,headers:(null=3D=3Dt?void 0:t.headers)||{}};ret=
urn"GET"=3D=3D=3De?i:(i.headers=3DObject.assign({"Content-Type":"applicatio=
n/json;charset=3DUTF-8"},null=3D=3Dt?void 0:t.headers),i.body=3DJSON.string=
ify(r),Object.assign(Object.assign({},i),s))})(t,r,{},n);let a;try{a=3Dawai=
t e(s,Object.assign({},o))}catch(e){throw console.error(e),new R(D(e),0)}if=
(a.ok||await F(a),null=3D=3Dr?void 0:r.noResolveJson)return a;try{return aw=
ait a.json()}catch(e){await F(e)}}(e,t,s+l,{headers:a,noResolveJson:null=3D=
=3Dr?void 0:r.noResolveJson},0,null=3D=3Dr?void 0:r.body);return(null=3D=3D=
r?void 0:r.xform)?null=3D=3Dr?void 0:r.xform(h):{data:Object.assign({},h),e=
rror:null}}function B(e){var t;let s=3Dnull;var r;return function(e){return=
 e.access_token&amp;&amp;e.refresh_token&amp;&amp;e.expires_in}(e)&amp;&amp=
;(s=3DObject.assign({},e),e.expires_at||(s.expires_at=3D(r=3De.expires_in,M=
ath.round(Date.now()/1e3)+r))),{data:{session:s,user:null!=3D=3D(t=3De.user=
)&amp;&amp;void 0!=3D=3Dt?t:e},error:null}}function q(e){const t=3DB(e);ret=
urn!t.error&amp;&amp;e.weak_password&amp;&amp;"object"=3D=3Dtypeof e.weak_p=
assword&amp;&amp;Array.isArray(e.weak_password.reasons)&amp;&amp;e.weak_pas=
sword.reasons.length&amp;&amp;e.weak_password.message&amp;&amp;"string"=3D=
=3Dtypeof e.weak_password.message&amp;&amp;e.weak_password.reasons.reduce((=
(e,t)=3D&gt;e&amp;&amp;"string"=3D=3Dtypeof t),!0)&amp;&amp;(t.data.weak_pa=
ssword=3De.weak_password),t}function z(e){var t;return{data:{user:null!=3D=
=3D(t=3De.user)&amp;&amp;void 0!=3D=3Dt?t:e},error:null}}function H(e){retu=
rn{data:e,error:null}}function J(e){const{action_link:t,email_otp:s,hashed_=
token:r,redirect_to:i,verification_type:n}=3De,o=3Dfunction(e,t){var s=3D{}=
;for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&amp;&amp;t.indexO=
f(r)&lt;0&amp;&amp;(s[r]=3De[r]);if(null!=3De&amp;&amp;"function"=3D=3Dtype=
of Object.getOwnPropertySymbols){var i=3D0;for(r=3DObject.getOwnPropertySym=
bols(e);i&lt;r.length;i++)t.indexOf(r[i])&lt;0&amp;&amp;Object.prototype.pr=
opertyIsEnumerable.call(e,r[i])&amp;&amp;(s[r[i]]=3De[r[i]])}return s}(e,["=
action_link","email_otp","hashed_token","redirect_to","verification_type"])=
;return{data:{properties:{action_link:t,email_otp:s,hashed_token:r,redirect=
_to:i,verification_type:n},user:Object.assign({},o)},error:null}}function G=
(e){return e}class K{constructor({url:e=3D"",headers:t=3D{},fetch:s}){this.=
url=3De,this.headers=3Dt,this.fetch=3Du(s),this.mfa=3D{listFactors:this._li=
stFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}}async sign=
Out(e,t=3D"global"){try{return await M(this.fetch,"POST",`${this.url}/logou=
t?scope=3D${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,e=
rror:null}}catch(e){if(k(e))return{data:null,error:e};throw e}}async invite=
UserByEmail(e,t=3D{}){try{return await M(this.fetch,"POST",`${this.url}/inv=
ite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirect=
To,xform:z})}catch(e){if(k(e))return{data:{user:null},error:e};throw e}}asy=
nc generateLink(e){try{const{options:t}=3De,s=3Dfunction(e,t){var s=3D{};fo=
r(var r in e)Object.prototype.hasOwnProperty.call(e,r)&amp;&amp;t.indexOf(r=
)&lt;0&amp;&amp;(s[r]=3De[r]);if(null!=3De&amp;&amp;"function"=3D=3Dtypeof =
Object.getOwnPropertySymbols){var i=3D0;for(r=3DObject.getOwnPropertySymbol=
s(e);i&lt;r.length;i++)t.indexOf(r[i])&lt;0&amp;&amp;Object.prototype.prope=
rtyIsEnumerable.call(e,r[i])&amp;&amp;(s[r[i]]=3De[r[i]])}return s}(e,["opt=
ions"]),r=3DObject.assign(Object.assign({},s),t);return"newEmail"in s&amp;&=
amp;(r.new_email=3Dnull=3D=3Ds?void 0:s.newEmail,delete r.newEmail),await M=
(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:r,headers:this.h=
eaders,xform:J,redirectTo:null=3D=3Dt?void 0:t.redirectTo})}catch(e){if(k(e=
))return{data:{properties:null,user:null},error:e};throw e}}async createUse=
r(e){try{return await M(this.fetch,"POST",`${this.url}/admin/users`,{body:e=
,headers:this.headers,xform:z})}catch(e){if(k(e))return{data:{user:null},er=
ror:e};throw e}}async listUsers(e){var t,s,r,i,n,o,a;try{const c=3D{nextPag=
e:null,lastPage:0,total:0},l=3Dawait M(this.fetch,"GET",`${this.url}/admin/=
users`,{headers:this.headers,noResolveJson:!0,query:{page:null!=3D=3D(s=3Dn=
ull=3D=3D=3D(t=3Dnull=3D=3De?void 0:e.page)||void 0=3D=3D=3Dt?void 0:t.toSt=
ring())&amp;&amp;void 0!=3D=3Ds?s:"",per_page:null!=3D=3D(i=3Dnull=3D=3D=3D=
(r=3Dnull=3D=3De?void 0:e.perPage)||void 0=3D=3D=3Dr?void 0:r.toString())&a=
mp;&amp;void 0!=3D=3Di?i:""},xform:G});if(l.error)throw l.error;const h=3Da=
wait l.json(),u=3Dnull!=3D=3D(n=3Dl.headers.get("x-total-count"))&amp;&amp;=
void 0!=3D=3Dn?n:0,d=3Dnull!=3D=3D(a=3Dnull=3D=3D=3D(o=3Dl.headers.get("lin=
k"))||void 0=3D=3D=3Do?void 0:o.split(","))&amp;&amp;void 0!=3D=3Da?a:[];re=
turn d.length&gt;0&amp;&amp;(d.forEach((e=3D&gt;{const t=3DparseInt(e.split=
(";")[0].split("=3D")[1].substring(0,1)),s=3DJSON.parse(e.split(";")[1].spl=
it("=3D")[1]);c[`${s}Page`]=3Dt})),c.total=3DparseInt(u)),{data:Object.assi=
gn(Object.assign({},h),c),error:null}}catch(e){if(k(e))return{data:{users:[=
]},error:e};throw e}}async getUserById(e){try{return await M(this.fetch,"GE=
T",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:z})}catch(e){=
if(k(e))return{data:{user:null},error:e};throw e}}async updateUserById(e,t)=
{try{return await M(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t=
,headers:this.headers,xform:z})}catch(e){if(k(e))return{data:{user:null},er=
ror:e};throw e}}async deleteUser(e,t=3D!1){try{return await M(this.fetch,"D=
ELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_so=
ft_delete:t},xform:z})}catch(e){if(k(e))return{data:{user:null},error:e};th=
row e}}async _listFactors(e){try{const{data:t,error:s}=3Dawait M(this.fetch=
,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,=
xform:e=3D&gt;({data:{factors:e},error:null})});return{data:t,error:s}}catc=
h(e){if(k(e))return{data:null,error:e};throw e}}async _deleteFactor(e){try{=
return{data:await M(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId=
}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(e){if(k(e))ret=
urn{data:null,error:e};throw e}}}const W=3D{getItem:e=3D&gt;l()?globalThis.=
localStorage.getItem(e):null,setItem:(e,t)=3D&gt;{l()&amp;&amp;globalThis.l=
ocalStorage.setItem(e,t)},removeItem:e=3D&gt;{l()&amp;&amp;globalThis.local=
Storage.removeItem(e)}};function V(e=3D{}){return{getItem:t=3D&gt;e[t]||nul=
l,setItem:(t,s)=3D&gt;{e[t]=3Ds},removeItem:t=3D&gt;{delete e[t]}}}const Y=
=3D{debug:!!(globalThis&amp;&amp;l()&amp;&amp;globalThis.localStorage&amp;&=
amp;"true"=3D=3D=3DglobalThis.localStorage.getItem("supabase.gotrue-js.lock=
s.debug"))};class Q extends Error{constructor(e){super(e),this.isAcquireTim=
eout=3D!0}}class X extends Q{}async function Z(e,t,s){Y.debug&amp;&amp;cons=
ole.log("@supabase/gotrue-js: navigatorLock: acquire lock",e,t);const r=3Dn=
ew globalThis.AbortController;return t&gt;0&amp;&amp;setTimeout((()=3D&gt;{=
r.abort(),Y.debug&amp;&amp;console.log("@supabase/gotrue-js: navigatorLock =
acquire timed out",e)}),t),await globalThis.navigator.locks.request(e,0=3D=
=3D=3Dt?{mode:"exclusive",ifAvailable:!0}:{mode:"exclusive",signal:r.signal=
},(async r=3D&gt;{if(!r){if(0=3D=3D=3Dt)throw Y.debug&amp;&amp;console.log(=
"@supabase/gotrue-js: navigatorLock: not immediately available",e),new X(`A=
cquiring an exclusive Navigator LockManager lock "${e}" immediately failed`=
);if(Y.debug)try{const e=3Dawait globalThis.navigator.locks.query();console=
.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(e,nu=
ll,"  "))}catch(e){console.warn("@supabase/gotrue-js: Error when querying N=
avigator LockManager state",e)}return console.warn("@supabase/gotrue-js: Na=
vigator LockManager returned a null lock when using #request without ifAvai=
lable set to true, it appears this browser is not following the LockManager=
 spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"=
),await s()}Y.debug&amp;&amp;console.log("@supabase/gotrue-js: navigatorLoc=
k: acquired",e,r.name);try{return await s()}finally{Y.debug&amp;&amp;consol=
e.log("@supabase/gotrue-js: navigatorLock: released",e,r.name)}}))}!functio=
n(){if("object"!=3Dtypeof globalThis)try{Object.defineProperty(Object.proto=
type,"__magic__",{get:function(){return this},configurable:!0}),__magic__.g=
lobalThis=3D__magic__,delete Object.prototype.__magic__}catch(e){"undefined=
"!=3Dtypeof self&amp;&amp;(self.globalThis=3Dself)}}();const ee=3D{url:"htt=
p://localhost:9999",storageKey:"supabase.auth.token",autoRefreshToken:!0,pe=
rsistSession:!0,detectSessionInUrl:!0,headers:i,flowType:"implicit",debug:!=
1,hasCustomAuthorizationHeader:!1},te=3D3e4;async function se(e,t,s){return=
 await s()}class re{constructor(e){var t,s;this.memoryStorage=3Dnull,this.s=
tateChangeEmitters=3Dnew Map,this.autoRefreshTicker=3Dnull,this.visibilityC=
hangedCallback=3Dnull,this.refreshingDeferred=3Dnull,this.initializePromise=
=3Dnull,this.detectSessionInUrl=3D!0,this.hasCustomAuthorizationHeader=3D!1=
,this.suppressGetSessionWarning=3D!1,this.lockAcquired=3D!1,this.pendingInL=
ock=3D[],this.broadcastChannel=3Dnull,this.logger=3Dconsole.log,this.instan=
ceID=3Dre.nextInstanceID,re.nextInstanceID+=3D1,this.instanceID&gt;0&amp;&a=
mp;a()&amp;&amp;console.warn("Multiple GoTrueClient instances detected in t=
he same browser context. It is not an error, but this should be avoided as =
it may produce undefined behavior when used concurrently under the same sto=
rage key.");const r=3DObject.assign(Object.assign({},ee),e);if(this.logDebu=
gMessages=3D!!r.debug,"function"=3D=3Dtypeof r.debug&amp;&amp;(this.logger=
=3Dr.debug),this.persistSession=3Dr.persistSession,this.storageKey=3Dr.stor=
ageKey,this.autoRefreshToken=3Dr.autoRefreshToken,this.admin=3Dnew K({url:r=
.url,headers:r.headers,fetch:r.fetch}),this.url=3Dr.url,this.headers=3Dr.he=
aders,this.fetch=3Du(r.fetch),this.lock=3Dr.lock||se,this.detectSessionInUr=
l=3Dr.detectSessionInUrl,this.flowType=3Dr.flowType,this.hasCustomAuthoriza=
tionHeader=3Dr.hasCustomAuthorizationHeader,r.lock?this.lock=3Dr.lock:a()&a=
mp;&amp;(null=3D=3D=3D(t=3Dnull=3D=3D=3DglobalThis||void 0=3D=3D=3DglobalTh=
is?void 0:globalThis.navigator)||void 0=3D=3D=3Dt?void 0:t.locks)?this.lock=
=3DZ:this.lock=3Dse,this.mfa=3D{verify:this._verify.bind(this),enroll:this.=
_enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._chall=
enge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify=
:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._g=
etAuthenticatorAssuranceLevel.bind(this)},this.persistSession?r.storage?thi=
s.storage=3Dr.storage:l()?this.storage=3DW:(this.memoryStorage=3D{},this.st=
orage=3DV(this.memoryStorage)):(this.memoryStorage=3D{},this.storage=3DV(th=
is.memoryStorage)),a()&amp;&amp;globalThis.BroadcastChannel&amp;&amp;this.p=
ersistSession&amp;&amp;this.storageKey){try{this.broadcastChannel=3Dnew glo=
balThis.BroadcastChannel(this.storageKey)}catch(e){console.error("Failed to=
 create a new BroadcastChannel, multi-tab state changes will not be availab=
le",e)}null=3D=3D=3D(s=3Dthis.broadcastChannel)||void 0=3D=3D=3Ds||s.addEve=
ntListener("message",(async e=3D&gt;{this._debug("received broadcast notifi=
cation from other tab or client",e),await this._notifyAllSubscribers(e.data=
.event,e.data.session,!1)}))}this.initialize()}_debug(...e){return this.log=
DebugMessages&amp;&amp;this.logger(`GoTrueClient@${this.instanceID} (${r}) =
${(new Date).toISOString()}`,...e),this}async initialize(){return this.init=
ializePromise||(this.initializePromise=3D(async()=3D&gt;await this._acquire=
Lock(-1,(async()=3D&gt;await this._initialize())))()),await this.initialize=
Promise}async _initialize(){try{const e=3D!!a()&amp;&amp;await this._isPKCE=
Flow();if(this._debug("#_initialize()","begin","is PKCE flow",e),e||this.de=
tectSessionInUrl&amp;&amp;this._isImplicitGrantFlow()){const{data:t,error:s=
}=3Dawait this._getSessionFromURL(e);if(s)return this._debug("#_initialize(=
)","error detecting session from URL",s),"Identity is already linked"=3D=3D=
=3D(null=3D=3Ds?void 0:s.message)||"Identity is already linked to another u=
ser"=3D=3D=3D(null=3D=3Ds?void 0:s.message)||await this._removeSession(),{e=
rror:s};const{session:r,redirectType:i}=3Dt;return this._debug("#_initializ=
e()","detected session in URL",r,"redirect type",i),await this._saveSession=
(r),setTimeout((async()=3D&gt;{"recovery"=3D=3D=3Di?await this._notifyAllSu=
bscribers("PASSWORD_RECOVERY",r):await this._notifyAllSubscribers("SIGNED_I=
N",r)}),0),{error:null}}return await this._recoverAndRefresh(),{error:null}=
}catch(e){return k(e)?{error:e}:{error:new E("Unexpected error during initi=
alization",e)}}finally{await this._handleVisibilityChange(),this._debug("#_=
initialize()","end")}}async signInAnonymously(e){var t,s,r;try{const i=3Daw=
ait M(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{da=
ta:null!=3D=3D(s=3Dnull=3D=3D=3D(t=3Dnull=3D=3De?void 0:e.options)||void 0=
=3D=3D=3Dt?void 0:t.data)&amp;&amp;void 0!=3D=3Ds?s:{},gotrue_meta_security=
:{captcha_token:null=3D=3D=3D(r=3Dnull=3D=3De?void 0:e.options)||void 0=3D=
=3D=3Dr?void 0:r.captchaToken}},xform:B}),{data:n,error:o}=3Di;if(o||!n)ret=
urn{data:{user:null,session:null},error:o};const a=3Dn.session,c=3Dn.user;r=
eturn n.session&amp;&amp;(await this._saveSession(n.session),await this._no=
tifyAllSubscribers("SIGNED_IN",a)),{data:{user:c,session:a},error:null}}cat=
ch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async =
signUp(e){var t,s,r;try{let i;if("email"in e){const{email:s,password:r,opti=
ons:n}=3De;let o=3Dnull,a=3Dnull;"pkce"=3D=3D=3Dthis.flowType&amp;&amp;([o,=
a]=3Dawait _(this.storage,this.storageKey)),i=3Dawait M(this.fetch,"POST",`=
${this.url}/signup`,{headers:this.headers,redirectTo:null=3D=3Dn?void 0:n.e=
mailRedirectTo,body:{email:s,password:r,data:null!=3D=3D(t=3Dnull=3D=3Dn?vo=
id 0:n.data)&amp;&amp;void 0!=3D=3Dt?t:{},gotrue_meta_security:{captcha_tok=
en:null=3D=3Dn?void 0:n.captchaToken},code_challenge:o,code_challenge_metho=
d:a},xform:B})}else{if(!("phone"in e))throw new $("You must provide either =
an email or phone number and a password");{const{phone:t,password:n,options=
:o}=3De;i=3Dawait M(this.fetch,"POST",`${this.url}/signup`,{headers:this.he=
aders,body:{phone:t,password:n,data:null!=3D=3D(s=3Dnull=3D=3Do?void 0:o.da=
ta)&amp;&amp;void 0!=3D=3Ds?s:{},channel:null!=3D=3D(r=3Dnull=3D=3Do?void 0=
:o.channel)&amp;&amp;void 0!=3D=3Dr?r:"sms",gotrue_meta_security:{captcha_t=
oken:null=3D=3Do?void 0:o.captchaToken}},xform:B})}}const{data:n,error:o}=
=3Di;if(o||!n)return{data:{user:null,session:null},error:o};const a=3Dn.ses=
sion,c=3Dn.user;return n.session&amp;&amp;(await this._saveSession(n.sessio=
n),await this._notifyAllSubscribers("SIGNED_IN",a)),{data:{user:c,session:a=
},error:null}}catch(e){if(k(e))return{data:{user:null,session:null},error:e=
};throw e}}async signInWithPassword(e){try{let t;if("email"in e){const{emai=
l:s,password:r,options:i}=3De;t=3Dawait M(this.fetch,"POST",`${this.url}/to=
ken?grant_type=3Dpassword`,{headers:this.headers,body:{email:s,password:r,g=
otrue_meta_security:{captcha_token:null=3D=3Di?void 0:i.captchaToken}},xfor=
m:q})}else{if(!("phone"in e))throw new $("You must provide either an email =
or phone number and a password");{const{phone:s,password:r,options:i}=3De;t=
=3Dawait M(this.fetch,"POST",`${this.url}/token?grant_type=3Dpassword`,{hea=
ders:this.headers,body:{phone:s,password:r,gotrue_meta_security:{captcha_to=
ken:null=3D=3Di?void 0:i.captchaToken}},xform:q})}}const{data:s,error:r}=3D=
t;return r?{data:{user:null,session:null},error:r}:s&amp;&amp;s.session&amp=
;&amp;s.user?(s.session&amp;&amp;(await this._saveSession(s.session),await =
this._notifyAllSubscribers("SIGNED_IN",s.session)),{data:Object.assign({use=
r:s.user,session:s.session},s.weak_password?{weakPassword:s.weak_password}:=
null),error:r}):{data:{user:null,session:null},error:new A}}catch(e){if(k(e=
))return{data:{user:null,session:null},error:e};throw e}}async signInWithOA=
uth(e){var t,s,r,i;return await this._handleProviderSignIn(e.provider,{redi=
rectTo:null=3D=3D=3D(t=3De.options)||void 0=3D=3D=3Dt?void 0:t.redirectTo,s=
copes:null=3D=3D=3D(s=3De.options)||void 0=3D=3D=3Ds?void 0:s.scopes,queryP=
arams:null=3D=3D=3D(r=3De.options)||void 0=3D=3D=3Dr?void 0:r.queryParams,s=
kipBrowserRedirect:null=3D=3D=3D(i=3De.options)||void 0=3D=3D=3Di?void 0:i.=
skipBrowserRedirect})}async exchangeCodeForSession(e){return await this.ini=
tializePromise,this._acquireLock(-1,(async()=3D&gt;this._exchangeCodeForSes=
sion(e)))}async _exchangeCodeForSession(e){const t=3Dawait p(this.storage,`=
${this.storageKey}-code-verifier`),[s,r]=3D(null!=3Dt?t:"").split("/");try{=
const{data:t,error:i}=3Dawait M(this.fetch,"POST",`${this.url}/token?grant_=
type=3Dpkce`,{headers:this.headers,body:{auth_code:e,code_verifier:s},xform=
:B});if(await g(this.storage,`${this.storageKey}-code-verifier`),i)throw i;=
return t&amp;&amp;t.session&amp;&amp;t.user?(t.session&amp;&amp;(await this=
._saveSession(t.session),await this._notifyAllSubscribers("SIGNED_IN",t.ses=
sion)),{data:Object.assign(Object.assign({},t),{redirectType:null!=3Dr?r:nu=
ll}),error:i}):{data:{user:null,session:null,redirectType:null},error:new A=
}}catch(e){if(k(e))return{data:{user:null,session:null,redirectType:null},e=
rror:e};throw e}}async signInWithIdToken(e){try{const{options:t,provider:s,=
token:r,access_token:i,nonce:n}=3De,o=3Dawait M(this.fetch,"POST",`${this.u=
rl}/token?grant_type=3Did_token`,{headers:this.headers,body:{provider:s,id_=
token:r,access_token:i,nonce:n,gotrue_meta_security:{captcha_token:null=3D=
=3Dt?void 0:t.captchaToken}},xform:B}),{data:a,error:c}=3Do;return c?{data:=
{user:null,session:null},error:c}:a&amp;&amp;a.session&amp;&amp;a.user?(a.s=
ession&amp;&amp;(await this._saveSession(a.session),await this._notifyAllSu=
bscribers("SIGNED_IN",a.session)),{data:a,error:c}):{data:{user:null,sessio=
n:null},error:new A}}catch(e){if(k(e))return{data:{user:null,session:null},=
error:e};throw e}}async signInWithOtp(e){var t,s,r,i,n;try{if("email"in e){=
const{email:r,options:i}=3De;let n=3Dnull,o=3Dnull;"pkce"=3D=3D=3Dthis.flow=
Type&amp;&amp;([n,o]=3Dawait _(this.storage,this.storageKey));const{error:a=
}=3Dawait M(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:=
{email:r,data:null!=3D=3D(t=3Dnull=3D=3Di?void 0:i.data)&amp;&amp;void 0!=
=3D=3Dt?t:{},create_user:null=3D=3D=3D(s=3Dnull=3D=3Di?void 0:i.shouldCreat=
eUser)||void 0=3D=3D=3Ds||s,gotrue_meta_security:{captcha_token:null=3D=3Di=
?void 0:i.captchaToken},code_challenge:n,code_challenge_method:o},redirectT=
o:null=3D=3Di?void 0:i.emailRedirectTo});return{data:{user:null,session:nul=
l},error:a}}if("phone"in e){const{phone:t,options:s}=3De,{data:o,error:a}=
=3Dawait M(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{=
phone:t,data:null!=3D=3D(r=3Dnull=3D=3Ds?void 0:s.data)&amp;&amp;void 0!=3D=
=3Dr?r:{},create_user:null=3D=3D=3D(i=3Dnull=3D=3Ds?void 0:s.shouldCreateUs=
er)||void 0=3D=3D=3Di||i,gotrue_meta_security:{captcha_token:null=3D=3Ds?vo=
id 0:s.captchaToken},channel:null!=3D=3D(n=3Dnull=3D=3Ds?void 0:s.channel)&=
amp;&amp;void 0!=3D=3Dn?n:"sms"}});return{data:{user:null,session:null,mess=
ageId:null=3D=3Do?void 0:o.message_id},error:a}}throw new $("You must provi=
de either an email or phone number.")}catch(e){if(k(e))return{data:{user:nu=
ll,session:null},error:e};throw e}}async verifyOtp(e){var t,s;try{let r,i;"=
options"in e&amp;&amp;(r=3Dnull=3D=3D=3D(t=3De.options)||void 0=3D=3D=3Dt?v=
oid 0:t.redirectTo,i=3Dnull=3D=3D=3D(s=3De.options)||void 0=3D=3D=3Ds?void =
0:s.captchaToken);const{data:n,error:o}=3Dawait M(this.fetch,"POST",`${this=
.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),=
{gotrue_meta_security:{captcha_token:i}}),redirectTo:r,xform:B});if(o)throw=
 o;if(!n)throw new Error("An error occurred on token verification.");const =
a=3Dn.session,c=3Dn.user;return(null=3D=3Da?void 0:a.access_token)&amp;&amp=
;(await this._saveSession(a),await this._notifyAllSubscribers("recovery"=3D=
=3De.type?"PASSWORD_RECOVERY":"SIGNED_IN",a)),{data:{user:c,session:a},erro=
r:null}}catch(e){if(k(e))return{data:{user:null,session:null},error:e};thro=
w e}}async signInWithSSO(e){var t,s,r;try{let i=3Dnull,n=3Dnull;return"pkce=
"=3D=3D=3Dthis.flowType&amp;&amp;([i,n]=3Dawait _(this.storage,this.storage=
Key)),await M(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Objec=
t.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{pro=
vider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect=
_to:null!=3D=3D(s=3Dnull=3D=3D=3D(t=3De.options)||void 0=3D=3D=3Dt?void 0:t=
.redirectTo)&amp;&amp;void 0!=3D=3Ds?s:void 0}),(null=3D=3D=3D(r=3Dnull=3D=
=3De?void 0:e.options)||void 0=3D=3D=3Dr?void 0:r.captchaToken)?{gotrue_met=
a_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirec=
t:!0,code_challenge:i,code_challenge_method:n}),headers:this.headers,xform:=
H})}catch(e){if(k(e))return{data:null,error:e};throw e}}async reauthenticat=
e(){return await this.initializePromise,await this._acquireLock(-1,(async()=
=3D&gt;await this._reauthenticate()))}async _reauthenticate(){try{return aw=
ait this._useSession((async e=3D&gt;{const{data:{session:t},error:s}=3De;if=
(s)throw s;if(!t)throw new j;const{error:r}=3Dawait M(this.fetch,"GET",`${t=
his.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return{=
data:{user:null,session:null},error:r}}))}catch(e){if(k(e))return{data:{use=
r:null,session:null},error:e};throw e}}async resend(e){try{const t=3D`${thi=
s.url}/resend`;if("email"in e){const{email:s,type:r,options:i}=3De,{error:n=
}=3Dawait M(this.fetch,"POST",t,{headers:this.headers,body:{email:s,type:r,=
gotrue_meta_security:{captcha_token:null=3D=3Di?void 0:i.captchaToken}},red=
irectTo:null=3D=3Di?void 0:i.emailRedirectTo});return{data:{user:null,sessi=
on:null},error:n}}if("phone"in e){const{phone:s,type:r,options:i}=3De,{data=
:n,error:o}=3Dawait M(this.fetch,"POST",t,{headers:this.headers,body:{phone=
:s,type:r,gotrue_meta_security:{captcha_token:null=3D=3Di?void 0:i.captchaT=
oken}}});return{data:{user:null,session:null,messageId:null=3D=3Dn?void 0:n=
.message_id},error:o}}throw new $("You must provide either an email or phon=
e number and a type")}catch(e){if(k(e))return{data:{user:null,session:null}=
,error:e};throw e}}async getSession(){return await this.initializePromise,a=
wait this._acquireLock(-1,(async()=3D&gt;this._useSession((async e=3D&gt;e)=
)))}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(t=
his.lockAcquired){const e=3Dthis.pendingInLock.length?this.pendingInLock[th=
is.pendingInLock.length-1]:Promise.resolve(),s=3D(async()=3D&gt;(await e,aw=
ait t()))();return this.pendingInLock.push((async()=3D&gt;{try{await s}catc=
h(e){}})()),s}return await this.lock(`lock:${this.storageKey}`,e,(async()=
=3D&gt;{this._debug("#_acquireLock","lock acquired for storage key",this.st=
orageKey);try{this.lockAcquired=3D!0;const e=3Dt();for(this.pendingInLock.p=
ush((async()=3D&gt;{try{await e}catch(e){}})()),await e;this.pendingInLock.=
length;){const e=3D[...this.pendingInLock];await Promise.all(e),this.pendin=
gInLock.splice(0,e.length)}return await e}finally{this._debug("#_acquireLoc=
k","lock released for storage key",this.storageKey),this.lockAcquired=3D!1}=
}))}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._=
debug("#_useSession","begin");try{const t=3Dawait this.__loadSession();retu=
rn await e(t)}finally{this._debug("#_useSession","end")}}async __loadSessio=
n(){this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug(=
"#__loadSession()","used outside of an acquired lock!",(new Error).stack);t=
ry{let e=3Dnull;const t=3Dawait p(this.storage,this.storageKey);if(this._de=
bug("#getSession()","session from storage",t),null!=3D=3Dt&amp;&amp;(this._=
isValidSession(t)?e=3Dt:(this._debug("#getSession()","session from storage =
is not valid"),await this._removeSession())),!e)return{data:{session:null},=
error:null};const s=3D!!e.expires_at&amp;&amp;e.expires_at&lt;=3DDate.now()=
/1e3;if(this._debug("#__loadSession()",`session has${s?"":" not"} expired`,=
"expires_at",e.expires_at),!s){if(this.storage.isServer){let t=3Dthis.suppr=
essGetSessionWarning;e=3Dnew Proxy(e,{get:(e,s,r)=3D&gt;(t||"user"!=3D=3Ds|=
|(console.warn("Using the user object as returned from supabase.auth.getSes=
sion() or from some supabase.auth.onAuthStateChange() events could be insec=
ure! This value comes directly from the storage medium (usually cookies on =
the server) and many not be authentic. Use supabase.auth.getUser() instead =
which authenticates the data by contacting the Supabase Auth server."),t=3D=
!0,this.suppressGetSessionWarning=3D!0),Reflect.get(e,s,r))})}return{data:{=
session:e},error:null}}const{session:r,error:i}=3Dawait this._callRefreshTo=
ken(e.refresh_token);return i?{data:{session:null},error:i}:{data:{session:=
r},error:null}}finally{this._debug("#__loadSession()","end")}}async getUser=
(e){return e?await this._getUser(e):(await this.initializePromise,await thi=
s._acquireLock(-1,(async()=3D&gt;await this._getUser())))}async _getUser(e)=
{try{return e?await M(this.fetch,"GET",`${this.url}/user`,{headers:this.hea=
ders,jwt:e,xform:z}):await this._useSession((async e=3D&gt;{var t,s,r;const=
{data:i,error:n}=3De;if(n)throw n;return(null=3D=3D=3D(t=3Di.session)||void=
 0=3D=3D=3Dt?void 0:t.access_token)||this.hasCustomAuthorizationHeader?awai=
t M(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:null!=3D=
=3D(r=3Dnull=3D=3D=3D(s=3Di.session)||void 0=3D=3D=3Ds?void 0:s.access_toke=
n)&amp;&amp;void 0!=3D=3Dr?r:void 0,xform:z}):{data:{user:null},error:new j=
}}))}catch(e){if(k(e))return P(e)&amp;&amp;(await this._removeSession(),awa=
it g(this.storage,`${this.storageKey}-code-verifier`),await this._notifyAll=
Subscribers("SIGNED_OUT",null)),{data:{user:null},error:e};throw e}}async u=
pdateUser(e,t=3D{}){return await this.initializePromise,await this._acquire=
Lock(-1,(async()=3D&gt;await this._updateUser(e,t)))}async _updateUser(e,t=
=3D{}){try{return await this._useSession((async s=3D&gt;{const{data:r,error=
:i}=3Ds;if(i)throw i;if(!r.session)throw new j;const n=3Dr.session;let o=3D=
null,a=3Dnull;"pkce"=3D=3D=3Dthis.flowType&amp;&amp;null!=3De.email&amp;&am=
p;([o,a]=3Dawait _(this.storage,this.storageKey));const{data:c,error:l}=3Da=
wait M(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo=
:null=3D=3Dt?void 0:t.emailRedirectTo,body:Object.assign(Object.assign({},e=
),{code_challenge:o,code_challenge_method:a}),jwt:n.access_token,xform:z});=
if(l)throw l;return n.user=3Dc.user,await this._saveSession(n),await this._=
notifyAllSubscribers("USER_UPDATED",n),{data:{user:n.user},error:null}}))}c=
atch(e){if(k(e))return{data:{user:null},error:e};throw e}}_decodeJWT(e){ret=
urn v(e)}async setSession(e){return await this.initializePromise,await this=
._acquireLock(-1,(async()=3D&gt;await this._setSession(e)))}async _setSessi=
on(e){try{if(!e.access_token||!e.refresh_token)throw new j;const t=3DDate.n=
ow()/1e3;let s=3Dt,r=3D!0,i=3Dnull;const n=3Dv(e.access_token);if(n.exp&amp=
;&amp;(s=3Dn.exp,r=3Ds&lt;=3Dt),r){const{session:t,error:s}=3Dawait this._c=
allRefreshToken(e.refresh_token);if(s)return{data:{user:null,session:null},=
error:s};if(!t)return{data:{user:null,session:null},error:null};i=3Dt}else{=
const{data:r,error:n}=3Dawait this._getUser(e.access_token);if(n)throw n;i=
=3D{access_token:e.access_token,refresh_token:e.refresh_token,user:r.user,t=
oken_type:"bearer",expires_in:s-t,expires_at:s},await this._saveSession(i),=
await this._notifyAllSubscribers("SIGNED_IN",i)}return{data:{user:i.user,se=
ssion:i},error:null}}catch(e){if(k(e))return{data:{session:null,user:null},=
error:e};throw e}}async refreshSession(e){return await this.initializePromi=
se,await this._acquireLock(-1,(async()=3D&gt;await this._refreshSession(e))=
)}async _refreshSession(e){try{return await this._useSession((async t=3D&gt=
;{var s;if(!e){const{data:r,error:i}=3Dt;if(i)throw i;e=3Dnull!=3D=3D(s=3Dr=
.session)&amp;&amp;void 0!=3D=3Ds?s:void 0}if(!(null=3D=3De?void 0:e.refres=
h_token))throw new j;const{session:r,error:i}=3Dawait this._callRefreshToke=
n(e.refresh_token);return i?{data:{user:null,session:null},error:i}:r?{data=
:{user:r.user,session:r},error:null}:{data:{user:null,session:null},error:n=
ull}}))}catch(e){if(k(e))return{data:{user:null,session:null},error:e};thro=
w e}}async _getSessionFromURL(e){try{if(!a())throw new x("No browser detect=
ed.");if("implicit"=3D=3D=3Dthis.flowType&amp;&amp;!this._isImplicitGrantFl=
ow())throw new x("Not a valid implicit grant flow url.");if("pkce"=3D=3Dthi=
s.flowType&amp;&amp;!e)throw new C("Not a valid PKCE flow url.");const t=3D=
h(window.location.href);if(e){if(!t.code)throw new C("No code detected.");c=
onst{data:e,error:s}=3Dawait this._exchangeCodeForSession(t.code);if(s)thro=
w s;const r=3Dnew URL(window.location.href);return r.searchParams.delete("c=
ode"),window.history.replaceState(window.history.state,"",r.toString()),{da=
ta:{session:e.session,redirectType:null},error:null}}if(t.error||t.error_de=
scription||t.error_code)throw new x(t.error_description||"Error in URL with=
 unspecified error_description",{error:t.error||"unspecified_error",code:t.=
error_code||"unspecified_code"});const{provider_token:s,provider_refresh_to=
ken:r,access_token:i,refresh_token:n,expires_in:o,expires_at:c,token_type:l=
}=3Dt;if(!(i&amp;&amp;o&amp;&amp;n&amp;&amp;l))throw new x("No session defi=
ned in URL");const u=3DMath.round(Date.now()/1e3),d=3DparseInt(o);let f=3Du=
+d;c&amp;&amp;(f=3DparseInt(c));const p=3Df-u;1e3*p&lt;=3Dte&amp;&amp;conso=
le.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${p}=
s, should have been closer to ${d}s`);const g=3Df-d;u-g&gt;=3D120?console.w=
arn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120=
s ago, URL could be stale",g,f,u):u-g&lt;0&amp;&amp;console.warn("@supabase=
/gotrue-js: Session as retrieved from URL was issued in the future? Check t=
he device clock for skew",g,f,u);const{data:y,error:v}=3Dawait this._getUse=
r(i);if(v)throw v;const m=3D{provider_token:s,provider_refresh_token:r,acce=
ss_token:i,expires_in:d,expires_at:f,refresh_token:n,token_type:l,user:y.us=
er};return window.location.hash=3D"",this._debug("#_getSessionFromURL()","c=
learing window.location.hash"),{data:{session:m,redirectType:t.type},error:=
null}}catch(e){if(k(e))return{data:{session:null,redirectType:null},error:e=
};throw e}}_isImplicitGrantFlow(){const e=3Dh(window.location.href);return!=
(!a()||!e.access_token&amp;&amp;!e.error_description)}async _isPKCEFlow(){c=
onst e=3Dh(window.location.href),t=3Dawait p(this.storage,`${this.storageKe=
y}-code-verifier`);return!(!e.code||!t)}async signOut(e=3D{scope:"global"})=
{return await this.initializePromise,await this._acquireLock(-1,(async()=3D=
&gt;await this._signOut(e)))}async _signOut({scope:e}=3D{scope:"global"}){r=
eturn await this._useSession((async t=3D&gt;{var s;const{data:r,error:i}=3D=
t;if(i)return{error:i};const n=3Dnull=3D=3D=3D(s=3Dr.session)||void 0=3D=3D=
=3Ds?void 0:s.access_token;if(n){const{error:t}=3Dawait this.admin.signOut(=
n,e);if(t&amp;&amp;(!S(t)||404!=3D=3Dt.status&amp;&amp;401!=3D=3Dt.status&a=
mp;&amp;403!=3D=3Dt.status))return{error:t}}return"others"!=3D=3De&amp;&amp=
;(await this._removeSession(),await g(this.storage,`${this.storageKey}-code=
-verifier`),await this._notifyAllSubscribers("SIGNED_OUT",null)),{error:nul=
l}}))}onAuthStateChange(e){const t=3D"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx"=
.replace(/[xy]/g,(function(e){const t=3D16*Math.random()|0;return("x"=3D=3D=
e?t:3&amp;t|8).toString(16)})),s=3D{id:t,callback:e,unsubscribe:()=3D&gt;{t=
his._debug("#unsubscribe()","state change callback with id removed",t),this=
.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()",=
"registered callback with id",t),this.stateChangeEmitters.set(t,s),(async()=
=3D&gt;{await this.initializePromise,await this._acquireLock(-1,(async()=3D=
&gt;{this._emitInitialSession(t)}))})(),{data:{subscription:s}}}async _emit=
InitialSession(e){return await this._useSession((async t=3D&gt;{var s,r;try=
{const{data:{session:r},error:i}=3Dt;if(i)throw i;await(null=3D=3D=3D(s=3Dt=
his.stateChangeEmitters.get(e))||void 0=3D=3D=3Ds?void 0:s.callback("INITIA=
L_SESSION",r)),this._debug("INITIAL_SESSION","callback id",e,"session",r)}c=
atch(t){await(null=3D=3D=3D(r=3Dthis.stateChangeEmitters.get(e))||void 0=3D=
=3D=3Dr?void 0:r.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SES=
SION","callback id",e,"error",t),console.error(t)}}))}async resetPasswordFo=
rEmail(e,t=3D{}){let s=3Dnull,r=3Dnull;"pkce"=3D=3D=3Dthis.flowType&amp;&am=
p;([s,r]=3Dawait _(this.storage,this.storageKey,!0));try{return await M(thi=
s.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:s,code_c=
hallenge_method:r,gotrue_meta_security:{captcha_token:t.captchaToken}},head=
ers:this.headers,redirectTo:t.redirectTo})}catch(e){if(k(e))return{data:nul=
l,error:e};throw e}}async getUserIdentities(){var e;try{const{data:t,error:=
s}=3Dawait this.getUser();if(s)throw s;return{data:{identities:null!=3D=3D(=
e=3Dt.user.identities)&amp;&amp;void 0!=3D=3De?e:[]},error:null}}catch(e){i=
f(k(e))return{data:null,error:e};throw e}}async linkIdentity(e){var t;try{c=
onst{data:s,error:r}=3Dawait this._useSession((async t=3D&gt;{var s,r,i,n,o=
;const{data:a,error:c}=3Dt;if(c)throw c;const l=3Dawait this._getUrlForProv=
ider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:null=3D=
=3D=3D(s=3De.options)||void 0=3D=3D=3Ds?void 0:s.redirectTo,scopes:null=3D=
=3D=3D(r=3De.options)||void 0=3D=3D=3Dr?void 0:r.scopes,queryParams:null=3D=
=3D=3D(i=3De.options)||void 0=3D=3D=3Di?void 0:i.queryParams,skipBrowserRed=
irect:!0});return await M(this.fetch,"GET",l,{headers:this.headers,jwt:null=
!=3D=3D(o=3Dnull=3D=3D=3D(n=3Da.session)||void 0=3D=3D=3Dn?void 0:n.access_=
token)&amp;&amp;void 0!=3D=3Do?o:void 0})}));if(r)throw r;return a()&amp;&a=
mp;!(null=3D=3D=3D(t=3De.options)||void 0=3D=3D=3Dt?void 0:t.skipBrowserRed=
irect)&amp;&amp;window.location.assign(null=3D=3Ds?void 0:s.url),{data:{pro=
vider:e.provider,url:null=3D=3Ds?void 0:s.url},error:null}}catch(t){if(k(t)=
)return{data:{provider:e.provider,url:null},error:t};throw t}}async unlinkI=
dentity(e){try{return await this._useSession((async t=3D&gt;{var s,r;const{=
data:i,error:n}=3Dt;if(n)throw n;return await M(this.fetch,"DELETE",`${this=
.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:null!=3D=
=3D(r=3Dnull=3D=3D=3D(s=3Di.session)||void 0=3D=3D=3Ds?void 0:s.access_toke=
n)&amp;&amp;void 0!=3D=3Dr?r:void 0})}))}catch(e){if(k(e))return{data:null,=
error:e};throw e}}async _refreshAccessToken(e){const t=3D`#_refreshAccessTo=
ken(${e.substring(0,5)}...)`;this._debug(t,"begin");try{const i=3DDate.now(=
);return await(s=3Dasync s=3D&gt;(s&gt;0&amp;&amp;await async function(e){r=
eturn await new Promise((t=3D&gt;{setTimeout((()=3D&gt;t(null)),e)}))}(200*=
Math.pow(2,s-1)),this._debug(t,"refreshing attempt",s),await M(this.fetch,"=
POST",`${this.url}/token?grant_type=3Drefresh_token`,{body:{refresh_token:e=
},headers:this.headers,xform:B})),r=3D(e,t)=3D&gt;{const s=3D200*Math.pow(2=
,e);return t&amp;&amp;I(t)&amp;&amp;Date.now()+s-i&lt;te},new Promise(((e,t=
)=3D&gt;{(async()=3D&gt;{for(let i=3D0;i&lt;1/0;i++)try{const t=3Dawait s(i=
);if(!r(i,null))return void e(t)}catch(e){if(!r(i,e))return void t(e)}})()}=
)))}catch(e){if(this._debug(t,"error",e),k(e))return{data:{session:null,use=
r:null},error:e};throw e}finally{this._debug(t,"end")}var s,r}_isValidSessi=
on(e){return"object"=3D=3Dtypeof e&amp;&amp;null!=3D=3De&amp;&amp;"access_t=
oken"in e&amp;&amp;"refresh_token"in e&amp;&amp;"expires_at"in e}async _han=
dleProviderSignIn(e,t){const s=3Dawait this._getUrlForProvider(`${this.url}=
/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryP=
arams});return this._debug("#_handleProviderSignIn()","provider",e,"options=
",t,"url",s),a()&amp;&amp;!t.skipBrowserRedirect&amp;&amp;window.location.a=
ssign(s),{data:{provider:e,url:s},error:null}}async _recoverAndRefresh(){va=
r e;const t=3D"#_recoverAndRefresh()";this._debug(t,"begin");try{const s=3D=
await p(this.storage,this.storageKey);if(this._debug(t,"session from storag=
e",s),!this._isValidSession(s))return this._debug(t,"session is not valid")=
,void(null!=3D=3Ds&amp;&amp;await this._removeSession());const r=3DMath.rou=
nd(Date.now()/1e3),i=3D(null!=3D=3D(e=3Ds.expires_at)&amp;&amp;void 0!=3D=
=3De?e:1/0)&lt;r+10;if(this._debug(t,`session has${i?"":" not"} expired wit=
h margin of 10s`),i){if(this.autoRefreshToken&amp;&amp;s.refresh_token){con=
st{error:e}=3Dawait this._callRefreshToken(s.refresh_token);e&amp;&amp;(con=
sole.error(e),I(e)||(this._debug(t,"refresh failed with a non-retryable err=
or, removing the session",e),await this._removeSession()))}}else await this=
._notifyAllSubscribers("SIGNED_IN",s)}catch(e){return this._debug(t,"error"=
,e),void console.error(e)}finally{this._debug(t,"end")}}async _callRefreshT=
oken(e){var t,s;if(!e)throw new j;if(this.refreshingDeferred)return this.re=
freshingDeferred.promise;const r=3D`#_callRefreshToken(${e.substring(0,5)}.=
..)`;this._debug(r,"begin");try{this.refreshingDeferred=3Dnew y;const{data:=
t,error:s}=3Dawait this._refreshAccessToken(e);if(s)throw s;if(!t.session)t=
hrow new j;await this._saveSession(t.session),await this._notifyAllSubscrib=
ers("TOKEN_REFRESHED",t.session);const r=3D{session:t.session,error:null};r=
eturn this.refreshingDeferred.resolve(r),r}catch(e){if(this._debug(r,"error=
",e),k(e)){const s=3D{session:null,error:e};return I(e)||(await this._remov=
eSession(),await this._notifyAllSubscribers("SIGNED_OUT",null)),null=3D=3D=
=3D(t=3Dthis.refreshingDeferred)||void 0=3D=3D=3Dt||t.resolve(s),s}throw nu=
ll=3D=3D=3D(s=3Dthis.refreshingDeferred)||void 0=3D=3D=3Ds||s.reject(e),e}f=
inally{this.refreshingDeferred=3Dnull,this._debug(r,"end")}}async _notifyAl=
lSubscribers(e,t,s=3D!0){const r=3D`#_notifyAllSubscribers(${e})`;this._deb=
ug(r,"begin",t,`broadcast =3D ${s}`);try{this.broadcastChannel&amp;&amp;s&a=
mp;&amp;this.broadcastChannel.postMessage({event:e,session:t});const r=3D[]=
,i=3DArray.from(this.stateChangeEmitters.values()).map((async s=3D&gt;{try{=
await s.callback(e,t)}catch(e){r.push(e)}}));if(await Promise.all(i),r.leng=
th&gt;0){for(let e=3D0;e&lt;r.length;e+=3D1)console.error(r[e]);throw r[0]}=
}finally{this._debug(r,"end")}}async _saveSession(e){this._debug("#_saveSes=
sion()",e),this.suppressGetSessionWarning=3D!0,await f(this.storage,this.st=
orageKey,e)}async _removeSession(){this._debug("#_removeSession()"),await g=
(this.storage,this.storageKey)}_removeVisibilityChangedCallback(){this._deb=
ug("#_removeVisibilityChangedCallback()");const e=3Dthis.visibilityChangedC=
allback;this.visibilityChangedCallback=3Dnull;try{e&amp;&amp;a()&amp;&amp;(=
null=3D=3D=3Dwindow||void 0=3D=3D=3Dwindow?void 0:window.removeEventListene=
r)&amp;&amp;window.removeEventListener("visibilitychange",e)}catch(e){conso=
le.error("removing visibilitychange callback failed",e)}}async _startAutoRe=
fresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");c=
onst e=3DsetInterval((()=3D&gt;this._autoRefreshTokenTick()),te);this.autoR=
efreshTicker=3De,e&amp;&amp;"object"=3D=3Dtypeof e&amp;&amp;"function"=3D=
=3Dtypeof e.unref?e.unref():"undefined"!=3Dtypeof Deno&amp;&amp;"function"=
=3D=3Dtypeof Deno.unrefTimer&amp;&amp;Deno.unrefTimer(e),setTimeout((async(=
)=3D&gt;{await this.initializePromise,await this._autoRefreshTokenTick()}),=
0)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=3Dth=
is.autoRefreshTicker;this.autoRefreshTicker=3Dnull,e&amp;&amp;clearInterval=
(e)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await =
this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChan=
gedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){t=
his._debug("#_autoRefreshTokenTick()","begin");try{await this._acquireLock(=
0,(async()=3D&gt;{try{const e=3DDate.now();try{return await this._useSessio=
n((async t=3D&gt;{const{data:{session:s}}=3Dt;if(!s||!s.refresh_token||!s.e=
xpires_at)return void this._debug("#_autoRefreshTokenTick()","no session");=
const r=3DMath.floor((1e3*s.expires_at-e)/te);this._debug("#_autoRefreshTok=
enTick()",`access token expires in ${r} ticks, a tick lasts 30000ms, refres=
h threshold is 3 ticks`),r&lt;=3D3&amp;&amp;await this._callRefreshToken(s.=
refresh_token)}))}catch(e){console.error("Auto refresh tick failed with err=
or. This is likely a transient error.",e)}}finally{this._debug("#_autoRefre=
shTokenTick()","end")}}))}catch(e){if(!(e.isAcquireTimeout||e instanceof Q)=
)throw e;this._debug("auto refresh token tick lock not available")}}async _=
handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!a()|=
|!(null=3D=3D=3Dwindow||void 0=3D=3D=3Dwindow?void 0:window.addEventListene=
r))return this.autoRefreshToken&amp;&amp;this.startAutoRefresh(),!1;try{thi=
s.visibilityChangedCallback=3Dasync()=3D&gt;await this._onVisibilityChanged=
(!1),null=3D=3D=3Dwindow||void 0=3D=3D=3Dwindow||window.addEventListener("v=
isibilitychange",this.visibilityChangedCallback),await this._onVisibilityCh=
anged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVis=
ibilityChanged(e){const t=3D`#_onVisibilityChanged(${e})`;this._debug(t,"vi=
sibilityState",document.visibilityState),"visible"=3D=3D=3Ddocument.visibil=
ityState?(this.autoRefreshToken&amp;&amp;this._startAutoRefresh(),e||(await=
 this.initializePromise,await this._acquireLock(-1,(async()=3D&gt;{"visible=
"=3D=3D=3Ddocument.visibilityState?await this._recoverAndRefresh():this._de=
bug(t,"acquired the lock to recover the session, but the browser visibility=
State is no longer visible, aborting")})))):"hidden"=3D=3D=3Ddocument.visib=
ilityState&amp;&amp;this.autoRefreshToken&amp;&amp;this._stopAutoRefresh()}=
async _getUrlForProvider(e,t,s){const r=3D[`provider=3D${encodeURIComponent=
(t)}`];if((null=3D=3Ds?void 0:s.redirectTo)&amp;&amp;r.push(`redirect_to=3D=
${encodeURIComponent(s.redirectTo)}`),(null=3D=3Ds?void 0:s.scopes)&amp;&am=
p;r.push(`scopes=3D${encodeURIComponent(s.scopes)}`),"pkce"=3D=3D=3Dthis.fl=
owType){const[e,t]=3Dawait _(this.storage,this.storageKey),s=3Dnew URLSearc=
hParams({code_challenge:`${encodeURIComponent(e)}`,code_challenge_method:`$=
{encodeURIComponent(t)}`});r.push(s.toString())}if(null=3D=3Ds?void 0:s.que=
ryParams){const e=3Dnew URLSearchParams(s.queryParams);r.push(e.toString())=
}return(null=3D=3Ds?void 0:s.skipBrowserRedirect)&amp;&amp;r.push(`skip_htt=
p_redirect=3D${s.skipBrowserRedirect}`),`${e}?${r.join("&amp;")}`}async _un=
enroll(e){try{return await this._useSession((async t=3D&gt;{var s;const{dat=
a:r,error:i}=3Dt;return i?{data:null,error:i}:await M(this.fetch,"DELETE",`=
${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:null=3D=3D=3D(=
s=3Dnull=3D=3Dr?void 0:r.session)||void 0=3D=3D=3Ds?void 0:s.access_token})=
}))}catch(e){if(k(e))return{data:null,error:e};throw e}}async _enroll(e){tr=
y{return await this._useSession((async t=3D&gt;{var s,r;const{data:i,error:=
n}=3Dt;if(n)return{data:null,error:n};const o=3DObject.assign({friendly_nam=
e:e.friendlyName,factor_type:e.factorType},"phone"=3D=3D=3De.factorType?{ph=
one:e.phone}:{issuer:e.issuer}),{data:a,error:c}=3Dawait M(this.fetch,"POST=
",`${this.url}/factors`,{body:o,headers:this.headers,jwt:null=3D=3D=3D(s=3D=
null=3D=3Di?void 0:i.session)||void 0=3D=3D=3Ds?void 0:s.access_token});ret=
urn c?{data:null,error:c}:("phone"=3D=3D=3De.factorType&amp;&amp;delete a.t=
otp,"totp"=3D=3D=3De.factorType&amp;&amp;(null=3D=3D=3D(r=3Dnull=3D=3Da?voi=
d 0:a.totp)||void 0=3D=3D=3Dr?void 0:r.qr_code)&amp;&amp;(a.totp.qr_code=3D=
`data:image/svg+xml;utf-8,${a.totp.qr_code}`),{data:a,error:null})}))}catch=
(e){if(k(e))return{data:null,error:e};throw e}}async _verify(e){return this=
._acquireLock(-1,(async()=3D&gt;{try{return await this._useSession((async t=
=3D&gt;{var s;const{data:r,error:i}=3Dt;if(i)return{data:null,error:i};cons=
t{data:n,error:o}=3Dawait M(this.fetch,"POST",`${this.url}/factors/${e.fact=
orId}/verify`,{body:{code:e.code,challenge_id:e.challengeId},headers:this.h=
eaders,jwt:null=3D=3D=3D(s=3Dnull=3D=3Dr?void 0:r.session)||void 0=3D=3D=3D=
s?void 0:s.access_token});return o?{data:null,error:o}:(await this._saveSes=
sion(Object.assign({expires_at:Math.round(Date.now()/1e3)+n.expires_in},n))=
,await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",n),{data:n,error=
:o})}))}catch(e){if(k(e))return{data:null,error:e};throw e}}))}async _chall=
enge(e){return this._acquireLock(-1,(async()=3D&gt;{try{return await this._=
useSession((async t=3D&gt;{var s;const{data:r,error:i}=3Dt;return i?{data:n=
ull,error:i}:await M(this.fetch,"POST",`${this.url}/factors/${e.factorId}/c=
hallenge`,{body:{channel:e.channel},headers:this.headers,jwt:null=3D=3D=3D(=
s=3Dnull=3D=3Dr?void 0:r.session)||void 0=3D=3D=3Ds?void 0:s.access_token})=
}))}catch(e){if(k(e))return{data:null,error:e};throw e}}))}async _challenge=
AndVerify(e){const{data:t,error:s}=3Dawait this._challenge({factorId:e.fact=
orId});return s?{data:null,error:s}:await this._verify({factorId:e.factorId=
,challengeId:t.id,code:e.code})}async _listFactors(){const{data:{user:e},er=
ror:t}=3Dawait this.getUser();if(t)return{data:null,error:t};const s=3D(nul=
l=3D=3De?void 0:e.factors)||[],r=3Ds.filter((e=3D&gt;"totp"=3D=3D=3De.facto=
r_type&amp;&amp;"verified"=3D=3D=3De.status)),i=3Ds.filter((e=3D&gt;"phone"=
=3D=3D=3De.factor_type&amp;&amp;"verified"=3D=3D=3De.status));return{data:{=
all:s,totp:r,phone:i},error:null}}async _getAuthenticatorAssuranceLevel(){r=
eturn this._acquireLock(-1,(async()=3D&gt;await this._useSession((async e=
=3D&gt;{var t,s;const{data:{session:r},error:i}=3De;if(i)return{data:null,e=
rror:i};if(!r)return{data:{currentLevel:null,nextLevel:null,currentAuthenti=
cationMethods:[]},error:null};const n=3Dthis._decodeJWT(r.access_token);let=
 o=3Dnull;n.aal&amp;&amp;(o=3Dn.aal);let a=3Do;return(null!=3D=3D(s=3Dnull=
=3D=3D=3D(t=3Dr.user.factors)||void 0=3D=3D=3Dt?void 0:t.filter((e=3D&gt;"v=
erified"=3D=3D=3De.status)))&amp;&amp;void 0!=3D=3Ds?s:[]).length&gt;0&amp;=
&amp;(a=3D"aal2"),{data:{currentLevel:o,nextLevel:a,currentAuthenticationMe=
thods:n.amr||[]},error:null}}))))}}re.nextInstanceID=3D0;const ie=3DK,ne=3D=
re},227:(e,t,s)=3D&gt;{s.r(t),s.d(t,{FunctionRegion:()=3D&gt;a,FunctionsCli=
ent:()=3D&gt;c,FunctionsError:()=3D&gt;r,FunctionsFetchError:()=3D&gt;i,Fun=
ctionsHttpError:()=3D&gt;o,FunctionsRelayError:()=3D&gt;n});class r extends=
 Error{constructor(e,t=3D"FunctionsError",s){super(e),this.name=3Dt,this.co=
ntext=3Ds}}class i extends r{constructor(e){super("Failed to send a request=
 to the Edge Function","FunctionsFetchError",e)}}class n extends r{construc=
tor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError"=
,e)}}class o extends r{constructor(e){super("Edge Function returned a non-2=
xx status code","FunctionsHttpError",e)}}var a;!function(e){e.Any=3D"any",e=
.ApNortheast1=3D"ap-northeast-1",e.ApNortheast2=3D"ap-northeast-2",e.ApSout=
h1=3D"ap-south-1",e.ApSoutheast1=3D"ap-southeast-1",e.ApSoutheast2=3D"ap-so=
utheast-2",e.CaCentral1=3D"ca-central-1",e.EuCentral1=3D"eu-central-1",e.Eu=
West1=3D"eu-west-1",e.EuWest2=3D"eu-west-2",e.EuWest3=3D"eu-west-3",e.SaEas=
t1=3D"sa-east-1",e.UsEast1=3D"us-east-1",e.UsWest1=3D"us-west-1",e.UsWest2=
=3D"us-west-2"}(a||(a=3D{}));class c{constructor(e,{headers:t=3D{},customFe=
tch:r,region:i=3Da.Any}=3D{}){this.url=3De,this.headers=3Dt,this.region=3Di=
,this.fetch=3D(e=3D&gt;{let t;return t=3De||("undefined"=3D=3Dtypeof fetch?=
(...e)=3D&gt;Promise.resolve().then(s.bind(s,907)).then((({default:t})=3D&g=
t;t(...e))):fetch),(...e)=3D&gt;t(...e)})(r)}setAuth(e){this.headers.Author=
ization=3D`Bearer ${e}`}invoke(e,t=3D{}){var s,r,a,c,l;return r=3Dthis,a=3D=
void 0,l=3Dfunction*(){try{const{headers:r,method:a,body:c}=3Dt;let l,h=3D{=
},{region:u}=3Dt;u||(u=3Dthis.region),u&amp;&amp;"any"!=3D=3Du&amp;&amp;(h[=
"x-region"]=3Du),c&amp;&amp;(r&amp;&amp;!Object.prototype.hasOwnProperty.ca=
ll(r,"Content-Type")||!r)&amp;&amp;("undefined"!=3Dtypeof Blob&amp;&amp;c i=
nstanceof Blob||c instanceof ArrayBuffer?(h["Content-Type"]=3D"application/=
octet-stream",l=3Dc):"string"=3D=3Dtypeof c?(h["Content-Type"]=3D"text/plai=
n",l=3Dc):"undefined"!=3Dtypeof FormData&amp;&amp;c instanceof FormData?l=
=3Dc:(h["Content-Type"]=3D"application/json",l=3DJSON.stringify(c)));const =
d=3Dyield this.fetch(`${this.url}/${e}`,{method:a||"POST",headers:Object.as=
sign(Object.assign(Object.assign({},h),this.headers),r),body:l}).catch((e=
=3D&gt;{throw new i(e)})),f=3Dd.headers.get("x-relay-error");if(f&amp;&amp;=
"true"=3D=3D=3Df)throw new n(d);if(!d.ok)throw new o(d);let p,g=3D(null!=3D=
=3D(s=3Dd.headers.get("Content-Type"))&amp;&amp;void 0!=3D=3Ds?s:"text/plai=
n").split(";")[0].trim();return p=3D"application/json"=3D=3D=3Dg?yield d.js=
on():"application/octet-stream"=3D=3D=3Dg?yield d.blob():"text/event-stream=
"=3D=3D=3Dg?d:"multipart/form-data"=3D=3D=3Dg?yield d.formData():yield d.te=
xt(),{data:p,error:null}}catch(e){return{data:null,error:e}}},new((c=3Dvoid=
 0)||(c=3DPromise))((function(e,t){function s(e){try{n(l.next(e))}catch(e){=
t(e)}}function i(e){try{n(l.throw(e))}catch(e){t(e)}}function n(t){var r;t.=
done?e(t.value):(r=3Dt.value,r instanceof c?r:new c((function(e){e(r)}))).t=
hen(s,i)}n((l=3Dl.apply(r,a||[])).next())}))}}},907:(e,t,s)=3D&gt;{s.r(t),s=
.d(t,{Headers:()=3D&gt;o,Request:()=3D&gt;a,Response:()=3D&gt;c,default:()=
=3D&gt;n,fetch:()=3D&gt;i});var r=3Dfunction(){if("undefined"!=3Dtypeof sel=
f)return self;if("undefined"!=3Dtypeof window)return window;if(void 0!=3D=
=3Ds.g)return s.g;throw new Error("unable to locate global object")}();cons=
t i=3Dr.fetch,n=3Dr.fetch.bind(r),o=3Dr.Headers,a=3Dr.Request,c=3Dr.Respons=
e},660:function(e,t,s){var r=3Dthis&amp;&amp;this.__importDefault||function=
(e){return e&amp;&amp;e.__esModule?e:{default:e}};Object.defineProperty(t,"=
__esModule",{value:!0});const i=3Dr(s(907)),n=3Dr(s(818));t.default=3Dclass=
{constructor(e){this.shouldThrowOnError=3D!1,this.method=3De.method,this.ur=
l=3De.url,this.headers=3De.headers,this.schema=3De.schema,this.body=3De.bod=
y,this.shouldThrowOnError=3De.shouldThrowOnError,this.signal=3De.signal,thi=
s.isMaybeSingle=3De.isMaybeSingle,e.fetch?this.fetch=3De.fetch:"undefined"=
=3D=3Dtypeof fetch?this.fetch=3Di.default:this.fetch=3Dfetch}throwOnError()=
{return this.shouldThrowOnError=3D!0,this}setHeader(e,t){return this.header=
s=3DObject.assign({},this.headers),this.headers[e]=3Dt,this}then(e,t){void =
0=3D=3D=3Dthis.schema||(["GET","HEAD"].includes(this.method)?this.headers["=
Accept-Profile"]=3Dthis.schema:this.headers["Content-Profile"]=3Dthis.schem=
a),"GET"!=3D=3Dthis.method&amp;&amp;"HEAD"!=3D=3Dthis.method&amp;&amp;(this=
.headers["Content-Type"]=3D"application/json");let s=3D(0,this.fetch)(this.=
url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify=
(this.body),signal:this.signal}).then((async e=3D&gt;{var t,s,r;let i=3Dnul=
l,o=3Dnull,a=3Dnull,c=3De.status,l=3De.statusText;if(e.ok){if("HEAD"!=3D=3D=
this.method){const t=3Dawait e.text();""=3D=3D=3Dt||(o=3D"text/csv"=3D=3D=
=3Dthis.headers.Accept||this.headers.Accept&amp;&amp;this.headers.Accept.in=
cludes("application/vnd.pgrst.plan+text")?t:JSON.parse(t))}const r=3Dnull=
=3D=3D=3D(t=3Dthis.headers.Prefer)||void 0=3D=3D=3Dt?void 0:t.match(/count=
=3D(exact|planned|estimated)/),n=3Dnull=3D=3D=3D(s=3De.headers.get("content=
-range"))||void 0=3D=3D=3Ds?void 0:s.split("/");r&amp;&amp;n&amp;&amp;n.len=
gth&gt;1&amp;&amp;(a=3DparseInt(n[1])),this.isMaybeSingle&amp;&amp;"GET"=3D=
=3D=3Dthis.method&amp;&amp;Array.isArray(o)&amp;&amp;(o.length&gt;1?(i=3D{c=
ode:"PGRST116",details:`Results contain ${o.length} rows, application/vnd.p=
grst.object+json requires 1 row`,hint:null,message:"JSON object requested, =
multiple (or no) rows returned"},o=3Dnull,a=3Dnull,c=3D406,l=3D"Not Accepta=
ble"):o=3D1=3D=3D=3Do.length?o[0]:null)}else{const t=3Dawait e.text();try{i=
=3DJSON.parse(t),Array.isArray(i)&amp;&amp;404=3D=3D=3De.status&amp;&amp;(o=
=3D[],i=3Dnull,c=3D200,l=3D"OK")}catch(s){404=3D=3D=3De.status&amp;&amp;""=
=3D=3D=3Dt?(c=3D204,l=3D"No Content"):i=3D{message:t}}if(i&amp;&amp;this.is=
MaybeSingle&amp;&amp;(null=3D=3D=3D(r=3Dnull=3D=3Di?void 0:i.details)||void=
 0=3D=3D=3Dr?void 0:r.includes("0 rows"))&amp;&amp;(i=3Dnull,c=3D200,l=3D"O=
K"),i&amp;&amp;this.shouldThrowOnError)throw new n.default(i)}return{error:=
i,data:o,count:a,status:c,statusText:l}}));return this.shouldThrowOnError||=
(s=3Ds.catch((e=3D&gt;{var t,s,r;return{error:{message:`${null!=3D=3D(t=3Dn=
ull=3D=3De?void 0:e.name)&amp;&amp;void 0!=3D=3Dt?t:"FetchError"}: ${null=
=3D=3De?void 0:e.message}`,details:`${null!=3D=3D(s=3Dnull=3D=3De?void 0:e.=
stack)&amp;&amp;void 0!=3D=3Ds?s:""}`,hint:"",code:`${null!=3D=3D(r=3Dnull=
=3D=3De?void 0:e.code)&amp;&amp;void 0!=3D=3Dr?r:""}`},data:null,count:null=
,status:0,statusText:""}}))),s.then(e,t)}}},961:function(e,t,s){var r=3Dthi=
s&amp;&amp;this.__importDefault||function(e){return e&amp;&amp;e.__esModule=
?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const i=3D=
r(s(45)),n=3Dr(s(825)),o=3Ds(530);class a{constructor(e,{headers:t=3D{},sch=
ema:s,fetch:r}=3D{}){this.url=3De,this.headers=3DObject.assign(Object.assig=
n({},o.DEFAULT_HEADERS),t),this.schemaName=3Ds,this.fetch=3Dr}from(e){const=
 t=3Dnew URL(`${this.url}/${e}`);return new i.default(t,{headers:Object.ass=
ign({},this.headers),schema:this.schemaName,fetch:this.fetch})}schema(e){re=
turn new a(this.url,{headers:this.headers,schema:e,fetch:this.fetch})}rpc(e=
,t=3D{},{head:s=3D!1,get:r=3D!1,count:i}=3D{}){let o;const a=3Dnew URL(`${t=
his.url}/rpc/${e}`);let c;s||r?(o=3Ds?"HEAD":"GET",Object.entries(t).filter=
((([e,t])=3D&gt;void 0!=3D=3Dt)).map((([e,t])=3D&gt;[e,Array.isArray(t)?`{$=
{t.join(",")}}`:`${t}`])).forEach((([e,t])=3D&gt;{a.searchParams.append(e,t=
)}))):(o=3D"POST",c=3Dt);const l=3DObject.assign({},this.headers);return i&=
amp;&amp;(l.Prefer=3D`count=3D${i}`),new n.default({method:o,url:a,headers:=
l,schema:this.schemaName,body:c,fetch:this.fetch,allowEmpty:!1})}}t.default=
=3Da},818:(e,t)=3D&gt;{Object.defineProperty(t,"__esModule",{value:!0});cla=
ss s extends Error{constructor(e){super(e.message),this.name=3D"PostgrestEr=
ror",this.details=3De.details,this.hint=3De.hint,this.code=3De.code}}t.defa=
ult=3Ds},825:function(e,t,s){var r=3Dthis&amp;&amp;this.__importDefault||fu=
nction(e){return e&amp;&amp;e.__esModule?e:{default:e}};Object.defineProper=
ty(t,"__esModule",{value:!0});const i=3Dr(s(261));class n extends i.default=
{eq(e,t){return this.url.searchParams.append(e,`eq.${t}`),this}neq(e,t){ret=
urn this.url.searchParams.append(e,`neq.${t}`),this}gt(e,t){return this.url=
.searchParams.append(e,`gt.${t}`),this}gte(e,t){return this.url.searchParam=
s.append(e,`gte.${t}`),this}lt(e,t){return this.url.searchParams.append(e,`=
lt.${t}`),this}lte(e,t){return this.url.searchParams.append(e,`lte.${t}`),t=
his}like(e,t){return this.url.searchParams.append(e,`like.${t}`),this}likeA=
llOf(e,t){return this.url.searchParams.append(e,`like(all).{${t.join(",")}}=
`),this}likeAnyOf(e,t){return this.url.searchParams.append(e,`like(any).{${=
t.join(",")}}`),this}ilike(e,t){return this.url.searchParams.append(e,`ilik=
e.${t}`),this}ilikeAllOf(e,t){return this.url.searchParams.append(e,`ilike(=
all).{${t.join(",")}}`),this}ilikeAnyOf(e,t){return this.url.searchParams.a=
ppend(e,`ilike(any).{${t.join(",")}}`),this}is(e,t){return this.url.searchP=
arams.append(e,`is.${t}`),this}in(e,t){const s=3DArray.from(new Set(t)).map=
((e=3D&gt;"string"=3D=3Dtypeof e&amp;&amp;new RegExp("[,()]").test(e)?`"${e=
}"`:`${e}`)).join(",");return this.url.searchParams.append(e,`in.(${s})`),t=
his}contains(e,t){return"string"=3D=3Dtypeof t?this.url.searchParams.append=
(e,`cs.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cs.{${t.join=
(",")}}`):this.url.searchParams.append(e,`cs.${JSON.stringify(t)}`),this}co=
ntainedBy(e,t){return"string"=3D=3Dtypeof t?this.url.searchParams.append(e,=
`cd.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cd.{${t.join(",=
")}}`):this.url.searchParams.append(e,`cd.${JSON.stringify(t)}`),this}range=
Gt(e,t){return this.url.searchParams.append(e,`sr.${t}`),this}rangeGte(e,t)=
{return this.url.searchParams.append(e,`nxl.${t}`),this}rangeLt(e,t){return=
 this.url.searchParams.append(e,`sl.${t}`),this}rangeLte(e,t){return this.u=
rl.searchParams.append(e,`nxr.${t}`),this}rangeAdjacent(e,t){return this.ur=
l.searchParams.append(e,`adj.${t}`),this}overlaps(e,t){return"string"=3D=3D=
typeof t?this.url.searchParams.append(e,`ov.${t}`):this.url.searchParams.ap=
pend(e,`ov.{${t.join(",")}}`),this}textSearch(e,t,{config:s,type:r}=3D{}){l=
et i=3D"";"plain"=3D=3D=3Dr?i=3D"pl":"phrase"=3D=3D=3Dr?i=3D"ph":"websearch=
"=3D=3D=3Dr&amp;&amp;(i=3D"w");const n=3Dvoid 0=3D=3D=3Ds?"":`(${s})`;retur=
n this.url.searchParams.append(e,`${i}fts${n}.${t}`),this}match(e){return O=
bject.entries(e).forEach((([e,t])=3D&gt;{this.url.searchParams.append(e,`eq=
.${t}`)})),this}not(e,t,s){return this.url.searchParams.append(e,`not.${t}.=
${s}`),this}or(e,{foreignTable:t,referencedTable:s=3Dt}=3D{}){const r=3Ds?`=
${s}.or`:"or";return this.url.searchParams.append(r,`(${e})`),this}filter(e=
,t,s){return this.url.searchParams.append(e,`${t}.${s}`),this}}t.default=3D=
n},45:function(e,t,s){var r=3Dthis&amp;&amp;this.__importDefault||function(=
e){return e&amp;&amp;e.__esModule?e:{default:e}};Object.defineProperty(t,"_=
_esModule",{value:!0});const i=3Dr(s(825));t.default=3Dclass{constructor(e,=
{headers:t=3D{},schema:s,fetch:r}){this.url=3De,this.headers=3Dt,this.schem=
a=3Ds,this.fetch=3Dr}select(e,{head:t=3D!1,count:s}=3D{}){const r=3Dt?"HEAD=
":"GET";let n=3D!1;const o=3D(null!=3De?e:"*").split("").map((e=3D&gt;/\s/.=
test(e)&amp;&amp;!n?"":('"'=3D=3D=3De&amp;&amp;(n=3D!n),e))).join("");retur=
n this.url.searchParams.set("select",o),s&amp;&amp;(this.headers.Prefer=3D`=
count=3D${s}`),new i.default({method:r,url:this.url,headers:this.headers,sc=
hema:this.schema,fetch:this.fetch,allowEmpty:!1})}insert(e,{count:t,default=
ToNull:s=3D!0}=3D{}){const r=3D[];if(this.headers.Prefer&amp;&amp;r.push(th=
is.headers.Prefer),t&amp;&amp;r.push(`count=3D${t}`),s||r.push("missing=3Dd=
efault"),this.headers.Prefer=3Dr.join(","),Array.isArray(e)){const t=3De.re=
duce(((e,t)=3D&gt;e.concat(Object.keys(t))),[]);if(t.length&gt;0){const e=
=3D[...new Set(t)].map((e=3D&gt;`"${e}"`));this.url.searchParams.set("colum=
ns",e.join(","))}}return new i.default({method:"POST",url:this.url,headers:=
this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}ups=
ert(e,{onConflict:t,ignoreDuplicates:s=3D!1,count:r,defaultToNull:n=3D!0}=
=3D{}){const o=3D[`resolution=3D${s?"ignore":"merge"}-duplicates`];if(void =
0!=3D=3Dt&amp;&amp;this.url.searchParams.set("on_conflict",t),this.headers.=
Prefer&amp;&amp;o.push(this.headers.Prefer),r&amp;&amp;o.push(`count=3D${r}=
`),n||o.push("missing=3Ddefault"),this.headers.Prefer=3Do.join(","),Array.i=
sArray(e)){const t=3De.reduce(((e,t)=3D&gt;e.concat(Object.keys(t))),[]);if=
(t.length&gt;0){const e=3D[...new Set(t)].map((e=3D&gt;`"${e}"`));this.url.=
searchParams.set("columns",e.join(","))}}return new i.default({method:"POST=
",url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fe=
tch,allowEmpty:!1})}update(e,{count:t}=3D{}){const s=3D[];return this.heade=
rs.Prefer&amp;&amp;s.push(this.headers.Prefer),t&amp;&amp;s.push(`count=3D$=
{t}`),this.headers.Prefer=3Ds.join(","),new i.default({method:"PATCH",url:t=
his.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,all=
owEmpty:!1})}delete({count:e}=3D{}){const t=3D[];return e&amp;&amp;t.push(`=
count=3D${e}`),this.headers.Prefer&amp;&amp;t.unshift(this.headers.Prefer),=
this.headers.Prefer=3Dt.join(","),new i.default({method:"DELETE",url:this.u=
rl,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})=
}}},261:function(e,t,s){var r=3Dthis&amp;&amp;this.__importDefault||functio=
n(e){return e&amp;&amp;e.__esModule?e:{default:e}};Object.defineProperty(t,=
"__esModule",{value:!0});const i=3Dr(s(660));class n extends i.default{sele=
ct(e){let t=3D!1;const s=3D(null!=3De?e:"*").split("").map((e=3D&gt;/\s/.te=
st(e)&amp;&amp;!t?"":('"'=3D=3D=3De&amp;&amp;(t=3D!t),e))).join("");return =
this.url.searchParams.set("select",s),this.headers.Prefer&amp;&amp;(this.he=
aders.Prefer+=3D","),this.headers.Prefer+=3D"return=3Drepresentation",this}=
order(e,{ascending:t=3D!0,nullsFirst:s,foreignTable:r,referencedTable:i=3Dr=
}=3D{}){const n=3Di?`${i}.order`:"order",o=3Dthis.url.searchParams.get(n);r=
eturn this.url.searchParams.set(n,`${o?`${o},`:""}${e}.${t?"asc":"desc"}${v=
oid 0=3D=3D=3Ds?"":s?".nullsfirst":".nullslast"}`),this}limit(e,{foreignTab=
le:t,referencedTable:s=3Dt}=3D{}){const r=3Dvoid 0=3D=3D=3Ds?"limit":`${s}.=
limit`;return this.url.searchParams.set(r,`${e}`),this}range(e,t,{foreignTa=
ble:s,referencedTable:r=3Ds}=3D{}){const i=3Dvoid 0=3D=3D=3Dr?"offset":`${r=
}.offset`,n=3Dvoid 0=3D=3D=3Dr?"limit":`${r}.limit`;return this.url.searchP=
arams.set(i,`${e}`),this.url.searchParams.set(n,""+(t-e+1)),this}abortSigna=
l(e){return this.signal=3De,this}single(){return this.headers.Accept=3D"app=
lication/vnd.pgrst.object+json",this}maybeSingle(){return"GET"=3D=3D=3Dthis=
.method?this.headers.Accept=3D"application/json":this.headers.Accept=3D"app=
lication/vnd.pgrst.object+json",this.isMaybeSingle=3D!0,this}csv(){return t=
his.headers.Accept=3D"text/csv",this}geojson(){return this.headers.Accept=
=3D"application/geo+json",this}explain({analyze:e=3D!1,verbose:t=3D!1,setti=
ngs:s=3D!1,buffers:r=3D!1,wal:i=3D!1,format:n=3D"text"}=3D{}){var o;const a=
=3D[e?"analyze":null,t?"verbose":null,s?"settings":null,r?"buffers":null,i?=
"wal":null].filter(Boolean).join("|"),c=3Dnull!=3D=3D(o=3Dthis.headers.Acce=
pt)&amp;&amp;void 0!=3D=3Do?o:"application/json";return this.headers.Accept=
=3D`application/vnd.pgrst.plan+${n}; for=3D"${c}"; options=3D${a};`,this}ro=
llback(){var e;return(null!=3D=3D(e=3Dthis.headers.Prefer)&amp;&amp;void 0!=
=3D=3De?e:"").trim().length&gt;0?this.headers.Prefer+=3D",tx=3Drollback":th=
is.headers.Prefer=3D"tx=3Drollback",this}returns(){return this}}t.default=
=3Dn},530:(e,t,s)=3D&gt;{Object.defineProperty(t,"__esModule",{value:!0}),t=
.DEFAULT_HEADERS=3Dvoid 0;const r=3Ds(519);t.DEFAULT_HEADERS=3D{"X-Client-I=
nfo":`postgrest-js/${r.version}`}},279:function(e,t,s){var r=3Dthis&amp;&am=
p;this.__importDefault||function(e){return e&amp;&amp;e.__esModule?e:{defau=
lt:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.PostgrestBuilder=
=3Dt.PostgrestTransformBuilder=3Dt.PostgrestFilterBuilder=3Dt.PostgrestQuer=
yBuilder=3Dt.PostgrestClient=3Dvoid 0;const i=3Dr(s(961));t.PostgrestClient=
=3Di.default;const n=3Dr(s(45));t.PostgrestQueryBuilder=3Dn.default;const o=
=3Dr(s(825));t.PostgrestFilterBuilder=3Do.default;const a=3Dr(s(261));t.Pos=
tgrestTransformBuilder=3Da.default;const c=3Dr(s(660));t.PostgrestBuilder=
=3Dc.default,t.default=3D{PostgrestClient:i.default,PostgrestQueryBuilder:n=
.default,PostgrestFilterBuilder:o.default,PostgrestTransformBuilder:a.defau=
lt,PostgrestBuilder:c.default}},519:(e,t)=3D&gt;{Object.defineProperty(t,"_=
_esModule",{value:!0}),t.version=3Dvoid 0,t.version=3D"2.45.4"},932:(e,t,s)=
=3D&gt;{s.r(t),s.d(t,{REALTIME_CHANNEL_STATES:()=3D&gt;P,REALTIME_LISTEN_TY=
PES:()=3D&gt;E,REALTIME_POSTGRES_CHANGES_LISTEN_EVENT:()=3D&gt;S,REALTIME_P=
RESENCE_LISTEN_EVENTS:()=3D&gt;T,REALTIME_SUBSCRIBE_STATES:()=3D&gt;O,Realt=
imeChannel:()=3D&gt;A,RealtimeClient:()=3D&gt;C,RealtimePresence:()=3D&gt;j=
});const r=3D{"X-Client-Info":"realtime-js/2.10.2"};var i,n,o,a,c,l;!functi=
on(e){e[e.connecting=3D0]=3D"connecting",e[e.open=3D1]=3D"open",e[e.closing=
=3D2]=3D"closing",e[e.closed=3D3]=3D"closed"}(i||(i=3D{})),function(e){e.cl=
osed=3D"closed",e.errored=3D"errored",e.joined=3D"joined",e.joining=3D"join=
ing",e.leaving=3D"leaving"}(n||(n=3D{})),function(e){e.close=3D"phx_close",=
e.error=3D"phx_error",e.join=3D"phx_join",e.reply=3D"phx_reply",e.leave=3D"=
phx_leave",e.access_token=3D"access_token"}(o||(o=3D{})),function(e){e.webs=
ocket=3D"websocket"}(a||(a=3D{})),function(e){e.Connecting=3D"connecting",e=
.Open=3D"open",e.Closing=3D"closing",e.Closed=3D"closed"}(c||(c=3D{}));clas=
s h{constructor(){this.HEADER_LENGTH=3D1}decode(e,t){return e.constructor=
=3D=3D=3DArrayBuffer?t(this._binaryDecode(e)):t("string"=3D=3Dtypeof e?JSON=
.parse(e):{})}_binaryDecode(e){const t=3Dnew DataView(e),s=3Dnew TextDecode=
r;return this._decodeBroadcast(e,t,s)}_decodeBroadcast(e,t,s){const r=3Dt.g=
etUint8(1),i=3Dt.getUint8(2);let n=3Dthis.HEADER_LENGTH+2;const o=3Ds.decod=
e(e.slice(n,n+r));n+=3Dr;const a=3Ds.decode(e.slice(n,n+i));return n+=3Di,{=
ref:null,topic:o,event:a,payload:JSON.parse(s.decode(e.slice(n,e.byteLength=
)))}}}class u{constructor(e,t){this.callback=3De,this.timerCalc=3Dt,this.ti=
mer=3Dvoid 0,this.tries=3D0,this.callback=3De,this.timerCalc=3Dt}reset(){th=
is.tries=3D0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.t=
imer),this.timer=3DsetTimeout((()=3D&gt;{this.tries=3Dthis.tries+1,this.cal=
lback()}),this.timerCalc(this.tries+1))}}!function(e){e.abstime=3D"abstime"=
,e.bool=3D"bool",e.date=3D"date",e.daterange=3D"daterange",e.float4=3D"floa=
t4",e.float8=3D"float8",e.int2=3D"int2",e.int4=3D"int4",e.int4range=3D"int4=
range",e.int8=3D"int8",e.int8range=3D"int8range",e.json=3D"json",e.jsonb=3D=
"jsonb",e.money=3D"money",e.numeric=3D"numeric",e.oid=3D"oid",e.reltime=3D"=
reltime",e.text=3D"text",e.time=3D"time",e.timestamp=3D"timestamp",e.timest=
amptz=3D"timestamptz",e.timetz=3D"timetz",e.tsrange=3D"tsrange",e.tstzrange=
=3D"tstzrange"}(l||(l=3D{}));const d=3D(e,t,s=3D{})=3D&gt;{var r;const i=3D=
null!=3D=3D(r=3Ds.skipTypes)&amp;&amp;void 0!=3D=3Dr?r:[];return Object.key=
s(t).reduce(((s,r)=3D&gt;(s[r]=3Df(r,e,t,i),s)),{})},f=3D(e,t,s,r)=3D&gt;{c=
onst i=3Dt.find((t=3D&gt;t.name=3D=3D=3De)),n=3Dnull=3D=3Di?void 0:i.type,o=
=3Ds[e];return n&amp;&amp;!r.includes(n)?p(n,o):g(o)},p=3D(e,t)=3D&gt;{if("=
_"=3D=3D=3De.charAt(0)){const s=3De.slice(1,e.length);return _(t,s)}switch(=
e){case l.bool:return y(t);case l.float4:case l.float8:case l.int2:case l.i=
nt4:case l.int8:case l.numeric:case l.oid:return v(t);case l.json:case l.js=
onb:return m(t);case l.timestamp:return b(t);case l.abstime:case l.date:cas=
e l.daterange:case l.int4range:case l.int8range:case l.money:case l.reltime=
:case l.text:case l.time:case l.timestamptz:case l.timetz:case l.tsrange:ca=
se l.tstzrange:default:return g(t)}},g=3De=3D&gt;e,y=3De=3D&gt;{switch(e){c=
ase"t":return!0;case"f":return!1;default:return e}},v=3De=3D&gt;{if("string=
"=3D=3Dtypeof e){const t=3DparseFloat(e);if(!Number.isNaN(t))return t}retur=
n e},m=3De=3D&gt;{if("string"=3D=3Dtypeof e)try{return JSON.parse(e)}catch(=
t){return console.log(`JSON parse error: ${t}`),e}return e},_=3D(e,t)=3D&gt=
;{if("string"!=3Dtypeof e)return e;const s=3De.length-1,r=3De[s];if("{"=3D=
=3D=3De[0]&amp;&amp;"}"=3D=3D=3Dr){let r;const i=3De.slice(1,s);try{r=3DJSO=
N.parse("["+i+"]")}catch(e){r=3Di?i.split(","):[]}return r.map((e=3D&gt;p(t=
,e)))}return e},b=3De=3D&gt;"string"=3D=3Dtypeof e?e.replace(" ","T"):e,w=
=3De=3D&gt;{let t=3De;return t=3Dt.replace(/^ws/i,"http"),t=3Dt.replace(/(\=
/socket\/websocket|\/socket|\/websocket)\/?$/i,""),t.replace(/\/+$/,"")};cl=
ass k{constructor(e,t,s=3D{},r=3D1e4){this.channel=3De,this.event=3Dt,this.=
payload=3Ds,this.timeout=3Dr,this.sent=3D!1,this.timeoutTimer=3Dvoid 0,this=
.ref=3D"",this.receivedResp=3Dnull,this.recHooks=3D[],this.refEvent=3Dnull}=
resend(e){this.timeout=3De,this._cancelRefEvent(),this.ref=3D"",this.refEve=
nt=3Dnull,this.receivedResp=3Dnull,this.sent=3D!1,this.send()}send(){this._=
hasReceived("timeout")||(this.startTimeout(),this.sent=3D!0,this.channel.so=
cket.push({topic:this.channel.topic,event:this.event,payload:this.payload,r=
ef:this.ref,join_ref:this.channel._joinRef()}))}updatePayload(e){this.paylo=
ad=3DObject.assign(Object.assign({},this.payload),e)}receive(e,t){var s;ret=
urn this._hasReceived(e)&amp;&amp;t(null=3D=3D=3D(s=3Dthis.receivedResp)||v=
oid 0=3D=3D=3Ds?void 0:s.response),this.recHooks.push({status:e,callback:t}=
),this}startTimeout(){this.timeoutTimer||(this.ref=3Dthis.channel.socket._m=
akeRef(),this.refEvent=3Dthis.channel._replyEventName(this.ref),this.channe=
l._on(this.refEvent,{},(e=3D&gt;{this._cancelRefEvent(),this._cancelTimeout=
(),this.receivedResp=3De,this._matchReceive(e)})),this.timeoutTimer=3DsetTi=
meout((()=3D&gt;{this.trigger("timeout",{})}),this.timeout))}trigger(e,t){t=
his.refEvent&amp;&amp;this.channel._trigger(this.refEvent,{status:e,respons=
e:t})}destroy(){this._cancelRefEvent(),this._cancelTimeout()}_cancelRefEven=
t(){this.refEvent&amp;&amp;this.channel._off(this.refEvent,{})}_cancelTimeo=
ut(){clearTimeout(this.timeoutTimer),this.timeoutTimer=3Dvoid 0}_matchRecei=
ve({status:e,response:t}){this.recHooks.filter((t=3D&gt;t.status=3D=3D=3De)=
).forEach((e=3D&gt;e.callback(t)))}_hasReceived(e){return this.receivedResp=
&amp;&amp;this.receivedResp.status=3D=3D=3De}}var T,S,E,O;!function(e){e.SY=
NC=3D"sync",e.JOIN=3D"join",e.LEAVE=3D"leave"}(T||(T=3D{}));class j{constru=
ctor(e,t){this.channel=3De,this.state=3D{},this.pendingDiffs=3D[],this.join=
Ref=3Dnull,this.caller=3D{onJoin:()=3D&gt;{},onLeave:()=3D&gt;{},onSync:()=
=3D&gt;{}};const s=3D(null=3D=3Dt?void 0:t.events)||{state:"presence_state"=
,diff:"presence_diff"};this.channel._on(s.state,{},(e=3D&gt;{const{onJoin:t=
,onLeave:s,onSync:r}=3Dthis.caller;this.joinRef=3Dthis.channel._joinRef(),t=
his.state=3Dj.syncState(this.state,e,t,s),this.pendingDiffs.forEach((e=3D&g=
t;{this.state=3Dj.syncDiff(this.state,e,t,s)})),this.pendingDiffs=3D[],r()}=
)),this.channel._on(s.diff,{},(e=3D&gt;{const{onJoin:t,onLeave:s,onSync:r}=
=3Dthis.caller;this.inPendingSyncState()?this.pendingDiffs.push(e):(this.st=
ate=3Dj.syncDiff(this.state,e,t,s),r())})),this.onJoin(((e,t,s)=3D&gt;{this=
.channel._trigger("presence",{event:"join",key:e,currentPresences:t,newPres=
ences:s})})),this.onLeave(((e,t,s)=3D&gt;{this.channel._trigger("presence",=
{event:"leave",key:e,currentPresences:t,leftPresences:s})})),this.onSync(((=
)=3D&gt;{this.channel._trigger("presence",{event:"sync"})}))}static syncSta=
te(e,t,s,r){const i=3Dthis.cloneDeep(e),n=3Dthis.transformState(t),o=3D{},a=
=3D{};return this.map(i,((e,t)=3D&gt;{n[e]||(a[e]=3Dt)})),this.map(n,((e,t)=
=3D&gt;{const s=3Di[e];if(s){const r=3Dt.map((e=3D&gt;e.presence_ref)),i=3D=
s.map((e=3D&gt;e.presence_ref)),n=3Dt.filter((e=3D&gt;i.indexOf(e.presence_=
ref)&lt;0)),c=3Ds.filter((e=3D&gt;r.indexOf(e.presence_ref)&lt;0));n.length=
&gt;0&amp;&amp;(o[e]=3Dn),c.length&gt;0&amp;&amp;(a[e]=3Dc)}else o[e]=3Dt})=
),this.syncDiff(i,{joins:o,leaves:a},s,r)}static syncDiff(e,t,s,r){const{jo=
ins:i,leaves:n}=3D{joins:this.transformState(t.joins),leaves:this.transform=
State(t.leaves)};return s||(s=3D()=3D&gt;{}),r||(r=3D()=3D&gt;{}),this.map(=
i,((t,r)=3D&gt;{var i;const n=3Dnull!=3D=3D(i=3De[t])&amp;&amp;void 0!=3D=
=3Di?i:[];if(e[t]=3Dthis.cloneDeep(r),n.length&gt;0){const s=3De[t].map((e=
=3D&gt;e.presence_ref)),r=3Dn.filter((e=3D&gt;s.indexOf(e.presence_ref)&lt;=
0));e[t].unshift(...r)}s(t,n,r)})),this.map(n,((t,s)=3D&gt;{let i=3De[t];if=
(!i)return;const n=3Ds.map((e=3D&gt;e.presence_ref));i=3Di.filter((e=3D&gt;=
n.indexOf(e.presence_ref)&lt;0)),e[t]=3Di,r(t,i,s),0=3D=3D=3Di.length&amp;&=
amp;delete e[t]})),e}static map(e,t){return Object.getOwnPropertyNames(e).m=
ap((s=3D&gt;t(s,e[s])))}static transformState(e){return e=3Dthis.cloneDeep(=
e),Object.getOwnPropertyNames(e).reduce(((t,s)=3D&gt;{const r=3De[s];return=
 t[s]=3D"metas"in r?r.metas.map((e=3D&gt;(e.presence_ref=3De.phx_ref,delete=
 e.phx_ref,delete e.phx_ref_prev,e))):r,t}),{})}static cloneDeep(e){return =
JSON.parse(JSON.stringify(e))}onJoin(e){this.caller.onJoin=3De}onLeave(e){t=
his.caller.onLeave=3De}onSync(e){this.caller.onSync=3De}inPendingSyncState(=
){return!this.joinRef||this.joinRef!=3D=3Dthis.channel._joinRef()}}!functio=
n(e){e.ALL=3D"*",e.INSERT=3D"INSERT",e.UPDATE=3D"UPDATE",e.DELETE=3D"DELETE=
"}(S||(S=3D{})),function(e){e.BROADCAST=3D"broadcast",e.PRESENCE=3D"presenc=
e",e.POSTGRES_CHANGES=3D"postgres_changes"}(E||(E=3D{})),function(e){e.SUBS=
CRIBED=3D"SUBSCRIBED",e.TIMED_OUT=3D"TIMED_OUT",e.CLOSED=3D"CLOSED",e.CHANN=
EL_ERROR=3D"CHANNEL_ERROR"}(O||(O=3D{}));const P=3Dn;class A{constructor(e,=
t=3D{config:{}},s){this.topic=3De,this.params=3Dt,this.socket=3Ds,this.bind=
ings=3D{},this.state=3Dn.closed,this.joinedOnce=3D!1,this.pushBuffer=3D[],t=
his.subTopic=3De.replace(/^realtime:/i,""),this.params.config=3DObject.assi=
gn({broadcast:{ack:!1,self:!1},presence:{key:""},private:!1},t.config),this=
.timeout=3Dthis.socket.timeout,this.joinPush=3Dnew k(this,o.join,this.param=
s,this.timeout),this.rejoinTimer=3Dnew u((()=3D&gt;this._rejoinUntilConnect=
ed()),this.socket.reconnectAfterMs),this.joinPush.receive("ok",(()=3D&gt;{t=
his.state=3Dn.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach((e=3D=
&gt;e.send())),this.pushBuffer=3D[]})),this._onClose((()=3D&gt;{this.rejoin=
Timer.reset(),this.socket.log("channel",`close ${this.topic} ${this._joinRe=
f()}`),this.state=3Dn.closed,this.socket._remove(this)})),this._onError((e=
=3D&gt;{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`er=
ror ${this.topic}`,e),this.state=3Dn.errored,this.rejoinTimer.scheduleTimeo=
ut())})),this.joinPush.receive("timeout",(()=3D&gt;{this._isJoining()&amp;&=
amp;(this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeou=
t),this.state=3Dn.errored,this.rejoinTimer.scheduleTimeout())})),this._on(o=
.reply,{},((e,t)=3D&gt;{this._trigger(this._replyEventName(t),e)})),this.pr=
esence=3Dnew j(this),this.broadcastEndpointURL=3Dw(this.socket.endPoint)+"/=
api/broadcast"}subscribe(e,t=3Dthis.timeout){var s,r;if(this.socket.isConne=
cted()||this.socket.connect(),this.joinedOnce)throw"tried to subscribe mult=
iple times. 'subscribe' can only be called a single time per channel instan=
ce";{const{config:{broadcast:i,presence:n,private:o}}=3Dthis.params;this._o=
nError((t=3D&gt;e&amp;&amp;e("CHANNEL_ERROR",t))),this._onClose((()=3D&gt;e=
&amp;&amp;e("CLOSED")));const a=3D{},c=3D{broadcast:i,presence:n,postgres_c=
hanges:null!=3D=3D(r=3Dnull=3D=3D=3D(s=3Dthis.bindings.postgres_changes)||v=
oid 0=3D=3D=3Ds?void 0:s.map((e=3D&gt;e.filter)))&amp;&amp;void 0!=3D=3Dr?r=
:[],private:o};this.socket.accessToken&amp;&amp;(a.access_token=3Dthis.sock=
et.accessToken),this.updateJoinPayload(Object.assign({config:c},a)),this.jo=
inedOnce=3D!0,this._rejoin(t),this.joinPush.receive("ok",(({postgres_change=
s:t})=3D&gt;{var s;if(this.socket.accessToken&amp;&amp;this.socket.setAuth(=
this.socket.accessToken),void 0!=3D=3Dt){const r=3Dthis.bindings.postgres_c=
hanges,i=3Dnull!=3D=3D(s=3Dnull=3D=3Dr?void 0:r.length)&amp;&amp;void 0!=3D=
=3Ds?s:0,n=3D[];for(let s=3D0;s&lt;i;s++){const i=3Dr[s],{filter:{event:o,s=
chema:a,table:c,filter:l}}=3Di,h=3Dt&amp;&amp;t[s];if(!h||h.event!=3D=3Do||=
h.schema!=3D=3Da||h.table!=3D=3Dc||h.filter!=3D=3Dl)return this.unsubscribe=
(),void(e&amp;&amp;e("CHANNEL_ERROR",new Error("mismatch between server and=
 client bindings for postgres changes")));n.push(Object.assign(Object.assig=
n({},i),{id:h.id}))}return this.bindings.postgres_changes=3Dn,void(e&amp;&a=
mp;e("SUBSCRIBED"))}e&amp;&amp;e("SUBSCRIBED")})).receive("error",(t=3D&gt;=
{e&amp;&amp;e("CHANNEL_ERROR",new Error(JSON.stringify(Object.values(t).joi=
n(", ")||"error")))})).receive("timeout",(()=3D&gt;{e&amp;&amp;e("TIMED_OUT=
")}))}return this}presenceState(){return this.presence.state}async track(e,=
t=3D{}){return await this.send({type:"presence",event:"track",payload:e},t.=
timeout||this.timeout)}async untrack(e=3D{}){return await this.send({type:"=
presence",event:"untrack"},e)}on(e,t,s){return this._on(e,t,s)}async send(e=
,t=3D{}){var s,r;if(this._canPush()||"broadcast"!=3D=3De.type)return new Pr=
omise((s=3D&gt;{var r,i,n;const o=3Dthis._push(e.type,e,t.timeout||this.tim=
eout);"broadcast"!=3D=3De.type||(null=3D=3D=3D(n=3Dnull=3D=3D=3D(i=3Dnull=
=3D=3D=3D(r=3Dthis.params)||void 0=3D=3D=3Dr?void 0:r.config)||void 0=3D=3D=
=3Di?void 0:i.broadcast)||void 0=3D=3D=3Dn?void 0:n.ack)||s("ok"),o.receive=
("ok",(()=3D&gt;s("ok"))),o.receive("error",(()=3D&gt;s("error"))),o.receiv=
e("timeout",(()=3D&gt;s("timed out")))}));{const{event:i,payload:n}=3De,o=
=3D{method:"POST",headers:{Authorization:this.socket.accessToken?`Bearer ${=
this.socket.accessToken}`:"",apikey:this.socket.apiKey?this.socket.apiKey:"=
","Content-Type":"application/json"},body:JSON.stringify({messages:[{topic:=
this.subTopic,event:i,payload:n}]})};try{const e=3Dawait this._fetchWithTim=
eout(this.broadcastEndpointURL,o,null!=3D=3D(s=3Dt.timeout)&amp;&amp;void 0=
!=3D=3Ds?s:this.timeout);return await(null=3D=3D=3D(r=3De.body)||void 0=3D=
=3D=3Dr?void 0:r.cancel()),e.ok?"ok":"error"}catch(e){return"AbortError"=3D=
=3D=3De.name?"timed out":"error"}}}updateJoinPayload(e){this.joinPush.updat=
ePayload(e)}unsubscribe(e=3Dthis.timeout){this.state=3Dn.leaving;const t=3D=
()=3D&gt;{this.socket.log("channel",`leave ${this.topic}`),this._trigger(o.=
close,"leave",this._joinRef())};return this.rejoinTimer.reset(),this.joinPu=
sh.destroy(),new Promise((s=3D&gt;{const r=3Dnew k(this,o.leave,{},e);r.rec=
eive("ok",(()=3D&gt;{t(),s("ok")})).receive("timeout",(()=3D&gt;{t(),s("tim=
ed out")})).receive("error",(()=3D&gt;{s("error")})),r.send(),this._canPush=
()||r.trigger("ok",{})}))}async _fetchWithTimeout(e,t,s){const r=3Dnew Abor=
tController,i=3DsetTimeout((()=3D&gt;r.abort()),s),n=3Dawait this.socket.fe=
tch(e,Object.assign(Object.assign({},t),{signal:r.signal}));return clearTim=
eout(i),n}_push(e,t,s=3Dthis.timeout){if(!this.joinedOnce)throw`tried to pu=
sh '${e}' to '${this.topic}' before joining. Use channel.subscribe() before=
 pushing events`;let r=3Dnew k(this,e,t,s);return this._canPush()?r.send():=
(r.startTimeout(),this.pushBuffer.push(r)),r}_onMessage(e,t,s){return t}_is=
Member(e){return this.topic=3D=3D=3De}_joinRef(){return this.joinPush.ref}_=
trigger(e,t,s){var r,i;const n=3De.toLocaleLowerCase(),{close:a,error:c,lea=
ve:l,join:h}=3Do;if(s&amp;&amp;[a,c,l,h].indexOf(n)&gt;=3D0&amp;&amp;s!=3D=
=3Dthis._joinRef())return;let u=3Dthis._onMessage(n,t,s);if(t&amp;&amp;!u)t=
hrow"channel onMessage callbacks must return the payload, modified or unmod=
ified";["insert","update","delete"].includes(n)?null=3D=3D=3D(r=3Dthis.bind=
ings.postgres_changes)||void 0=3D=3D=3Dr||r.filter((e=3D&gt;{var t,s,r;retu=
rn"*"=3D=3D=3D(null=3D=3D=3D(t=3De.filter)||void 0=3D=3D=3Dt?void 0:t.event=
)||(null=3D=3D=3D(r=3Dnull=3D=3D=3D(s=3De.filter)||void 0=3D=3D=3Ds?void 0:=
s.event)||void 0=3D=3D=3Dr?void 0:r.toLocaleLowerCase())=3D=3D=3Dn})).map((=
e=3D&gt;e.callback(u,s))):null=3D=3D=3D(i=3Dthis.bindings[n])||void 0=3D=3D=
=3Di||i.filter((e=3D&gt;{var s,r,i,o,a,c;if(["broadcast","presence","postgr=
es_changes"].includes(n)){if("id"in e){const n=3De.id,o=3Dnull=3D=3D=3D(s=
=3De.filter)||void 0=3D=3D=3Ds?void 0:s.event;return n&amp;&amp;(null=3D=3D=
=3D(r=3Dt.ids)||void 0=3D=3D=3Dr?void 0:r.includes(n))&amp;&amp;("*"=3D=3D=
=3Do||(null=3D=3Do?void 0:o.toLocaleLowerCase())=3D=3D=3D(null=3D=3D=3D(i=
=3Dt.data)||void 0=3D=3D=3Di?void 0:i.type.toLocaleLowerCase()))}{const s=
=3Dnull=3D=3D=3D(a=3Dnull=3D=3D=3D(o=3Dnull=3D=3De?void 0:e.filter)||void 0=
=3D=3D=3Do?void 0:o.event)||void 0=3D=3D=3Da?void 0:a.toLocaleLowerCase();r=
eturn"*"=3D=3D=3Ds||s=3D=3D=3D(null=3D=3D=3D(c=3Dnull=3D=3Dt?void 0:t.event=
)||void 0=3D=3D=3Dc?void 0:c.toLocaleLowerCase())}}return e.type.toLocaleLo=
werCase()=3D=3D=3Dn})).map((e=3D&gt;{if("object"=3D=3Dtypeof u&amp;&amp;"id=
s"in u){const e=3Du.data,{schema:t,table:s,commit_timestamp:r,type:i,errors=
:n}=3De,o=3D{schema:t,table:s,commit_timestamp:r,eventType:i,new:{},old:{},=
errors:n};u=3DObject.assign(Object.assign({},o),this._getPayloadRecords(e))=
}e.callback(u,s)}))}_isClosed(){return this.state=3D=3D=3Dn.closed}_isJoine=
d(){return this.state=3D=3D=3Dn.joined}_isJoining(){return this.state=3D=3D=
=3Dn.joining}_isLeaving(){return this.state=3D=3D=3Dn.leaving}_replyEventNa=
me(e){return`chan_reply_${e}`}_on(e,t,s){const r=3De.toLocaleLowerCase(),i=
=3D{type:r,filter:t,callback:s};return this.bindings[r]?this.bindings[r].pu=
sh(i):this.bindings[r]=3D[i],this}_off(e,t){const s=3De.toLocaleLowerCase()=
;return this.bindings[s]=3Dthis.bindings[s].filter((e=3D&gt;{var r;return!(=
(null=3D=3D=3D(r=3De.type)||void 0=3D=3D=3Dr?void 0:r.toLocaleLowerCase())=
=3D=3D=3Ds&amp;&amp;A.isEqual(e.filter,t))})),this}static isEqual(e,t){if(O=
bject.keys(e).length!=3D=3DObject.keys(t).length)return!1;for(const s in e)=
if(e[s]!=3D=3Dt[s])return!1;return!0}_rejoinUntilConnected(){this.rejoinTim=
er.scheduleTimeout(),this.socket.isConnected()&amp;&amp;this._rejoin()}_onC=
lose(e){this._on(o.close,{},e)}_onError(e){this._on(o.error,{},(t=3D&gt;e(t=
)))}_canPush(){return this.socket.isConnected()&amp;&amp;this._isJoined()}_=
rejoin(e=3Dthis.timeout){this._isLeaving()||(this.socket._leaveOpenTopic(th=
is.topic),this.state=3Dn.joining,this.joinPush.resend(e))}_getPayloadRecord=
s(e){const t=3D{new:{},old:{}};return"INSERT"!=3D=3De.type&amp;&amp;"UPDATE=
"!=3D=3De.type||(t.new=3Dd(e.columns,e.record)),"UPDATE"!=3D=3De.type&amp;&=
amp;"DELETE"!=3D=3De.type||(t.old=3Dd(e.columns,e.old_record)),t}}const $=
=3D()=3D&gt;{},x=3D"undefined"!=3Dtypeof WebSocket;class C{constructor(e,t)=
{var i;this.accessToken=3Dnull,this.apiKey=3Dnull,this.channels=3D[],this.e=
ndPoint=3D"",this.httpEndpoint=3D"",this.headers=3Dr,this.params=3D{},this.=
timeout=3D1e4,this.heartbeatIntervalMs=3D3e4,this.heartbeatTimer=3Dvoid 0,t=
his.pendingHeartbeatRef=3Dnull,this.ref=3D0,this.logger=3D$,this.conn=3Dnul=
l,this.sendBuffer=3D[],this.serializer=3Dnew h,this.stateChangeCallbacks=3D=
{open:[],close:[],error:[],message:[]},this._resolveFetch=3De=3D&gt;{let t;=
return t=3De||("undefined"=3D=3Dtypeof fetch?(...e)=3D&gt;Promise.resolve()=
.then(s.bind(s,907)).then((({default:t})=3D&gt;t(...e))):fetch),(...e)=3D&g=
t;t(...e)},this.endPoint=3D`${e}/${a.websocket}`,this.httpEndpoint=3Dw(e),(=
null=3D=3Dt?void 0:t.transport)?this.transport=3Dt.transport:this.transport=
=3Dnull,(null=3D=3Dt?void 0:t.params)&amp;&amp;(this.params=3Dt.params),(nu=
ll=3D=3Dt?void 0:t.headers)&amp;&amp;(this.headers=3DObject.assign(Object.a=
ssign({},this.headers),t.headers)),(null=3D=3Dt?void 0:t.timeout)&amp;&amp;=
(this.timeout=3Dt.timeout),(null=3D=3Dt?void 0:t.logger)&amp;&amp;(this.log=
ger=3Dt.logger),(null=3D=3Dt?void 0:t.heartbeatIntervalMs)&amp;&amp;(this.h=
eartbeatIntervalMs=3Dt.heartbeatIntervalMs);const n=3Dnull=3D=3D=3D(i=3Dnul=
l=3D=3Dt?void 0:t.params)||void 0=3D=3D=3Di?void 0:i.apikey;n&amp;&amp;(thi=
s.accessToken=3Dn,this.apiKey=3Dn),this.reconnectAfterMs=3D(null=3D=3Dt?voi=
d 0:t.reconnectAfterMs)?t.reconnectAfterMs:e=3D&gt;[1e3,2e3,5e3,1e4][e-1]||=
1e4,this.encode=3D(null=3D=3Dt?void 0:t.encode)?t.encode:(e,t)=3D&gt;t(JSON=
.stringify(e)),this.decode=3D(null=3D=3Dt?void 0:t.decode)?t.decode:this.se=
rializer.decode.bind(this.serializer),this.reconnectTimer=3Dnew u((async()=
=3D&gt;{this.disconnect(),this.connect()}),this.reconnectAfterMs),this.fetc=
h=3Dthis._resolveFetch(null=3D=3Dt?void 0:t.fetch)}connect(){if(!this.conn)=
if(this.transport)this.conn=3Dnew this.transport(this._endPointURL(),void 0=
,{headers:this.headers});else{if(x)return this.conn=3Dnew WebSocket(this._e=
ndPointURL()),void this.setupConnection();this.conn=3Dnew R(this._endPointU=
RL(),void 0,{close:()=3D&gt;{this.conn=3Dnull}}),s.e(591).then(s.t.bind(s,5=
91,23)).then((({default:e})=3D&gt;{this.conn=3Dnew e(this._endPointURL(),vo=
id 0,{headers:this.headers}),this.setupConnection()}))}}disconnect(e,t){thi=
s.conn&amp;&amp;(this.conn.onclose=3Dfunction(){},e?this.conn.close(e,null!=
=3Dt?t:""):this.conn.close(),this.conn=3Dnull,this.heartbeatTimer&amp;&amp;=
clearInterval(this.heartbeatTimer),this.reconnectTimer.reset())}getChannels=
(){return this.channels}async removeChannel(e){const t=3Dawait e.unsubscrib=
e();return 0=3D=3D=3Dthis.channels.length&amp;&amp;this.disconnect(),t}asyn=
c removeAllChannels(){const e=3Dawait Promise.all(this.channels.map((e=3D&g=
t;e.unsubscribe())));return this.disconnect(),e}log(e,t,s){this.logger(e,t,=
s)}connectionState(){switch(this.conn&amp;&amp;this.conn.readyState){case i=
.connecting:return c.Connecting;case i.open:return c.Open;case i.closing:re=
turn c.Closing;default:return c.Closed}}isConnected(){return this.connectio=
nState()=3D=3D=3Dc.Open}channel(e,t=3D{config:{}}){const s=3Dnew A(`realtim=
e:${e}`,t,this);return this.channels.push(s),s}push(e){const{topic:t,event:=
s,payload:r,ref:i}=3De,n=3D()=3D&gt;{this.encode(e,(e=3D&gt;{var t;null=3D=
=3D=3D(t=3Dthis.conn)||void 0=3D=3D=3Dt||t.send(e)}))};this.log("push",`${t=
} ${s} (${i})`,r),this.isConnected()?n():this.sendBuffer.push(n)}setAuth(e)=
{this.accessToken=3De,this.channels.forEach((t=3D&gt;{e&amp;&amp;t.updateJo=
inPayload({access_token:e}),t.joinedOnce&amp;&amp;t._isJoined()&amp;&amp;t.=
_push(o.access_token,{access_token:e})}))}_makeRef(){let e=3Dthis.ref+1;ret=
urn e=3D=3D=3Dthis.ref?this.ref=3D0:this.ref=3De,this.ref.toString()}_leave=
OpenTopic(e){let t=3Dthis.channels.find((t=3D&gt;t.topic=3D=3D=3De&amp;&amp=
;(t._isJoined()||t._isJoining())));t&amp;&amp;(this.log("transport",`leavin=
g duplicate topic "${e}"`),t.unsubscribe())}_remove(e){this.channels=3Dthis=
.channels.filter((t=3D&gt;t._joinRef()!=3D=3De._joinRef()))}setupConnection=
(){this.conn&amp;&amp;(this.conn.binaryType=3D"arraybuffer",this.conn.onope=
n=3D()=3D&gt;this._onConnOpen(),this.conn.onerror=3De=3D&gt;this._onConnErr=
or(e),this.conn.onmessage=3De=3D&gt;this._onConnMessage(e),this.conn.onclos=
e=3De=3D&gt;this._onConnClose(e))}_endPointURL(){return this._appendParams(=
this.endPoint,Object.assign({},this.params,{vsn:"1.0.0"}))}_onConnMessage(e=
){this.decode(e.data,(e=3D&gt;{let{topic:t,event:s,payload:r,ref:i}=3De;(i&=
amp;&amp;i=3D=3D=3Dthis.pendingHeartbeatRef||s=3D=3D=3D(null=3D=3Dr?void 0:=
r.type))&amp;&amp;(this.pendingHeartbeatRef=3Dnull),this.log("receive",`${r=
.status||""} ${t} ${s} ${i&amp;&amp;"("+i+")"||""}`,r),this.channels.filter=
((e=3D&gt;e._isMember(t))).forEach((e=3D&gt;e._trigger(s,r,i))),this.stateC=
hangeCallbacks.message.forEach((t=3D&gt;t(e)))}))}_onConnOpen(){this.log("t=
ransport",`connected to ${this._endPointURL()}`),this._flushSendBuffer(),th=
is.reconnectTimer.reset(),this.heartbeatTimer&amp;&amp;clearInterval(this.h=
eartbeatTimer),this.heartbeatTimer=3DsetInterval((()=3D&gt;this._sendHeartb=
eat()),this.heartbeatIntervalMs),this.stateChangeCallbacks.open.forEach((e=
=3D&gt;e()))}_onConnClose(e){this.log("transport","close",e),this._triggerC=
hanError(),this.heartbeatTimer&amp;&amp;clearInterval(this.heartbeatTimer),=
this.reconnectTimer.scheduleTimeout(),this.stateChangeCallbacks.close.forEa=
ch((t=3D&gt;t(e)))}_onConnError(e){this.log("transport",e.message),this._tr=
iggerChanError(),this.stateChangeCallbacks.error.forEach((t=3D&gt;t(e)))}_t=
riggerChanError(){this.channels.forEach((e=3D&gt;e._trigger(o.error)))}_app=
endParams(e,t){if(0=3D=3D=3DObject.keys(t).length)return e;const s=3De.matc=
h(/\?/)?"&amp;":"?";return`${e}${s}${new URLSearchParams(t)}`}_flushSendBuf=
fer(){this.isConnected()&amp;&amp;this.sendBuffer.length&gt;0&amp;&amp;(thi=
s.sendBuffer.forEach((e=3D&gt;e())),this.sendBuffer=3D[])}_sendHeartbeat(){=
var e;if(this.isConnected()){if(this.pendingHeartbeatRef)return this.pendin=
gHeartbeatRef=3Dnull,this.log("transport","heartbeat timeout. Attempting to=
 re-establish connection"),void(null=3D=3D=3D(e=3Dthis.conn)||void 0=3D=3D=
=3De||e.close(1e3,"hearbeat timeout"));this.pendingHeartbeatRef=3Dthis._mak=
eRef(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pen=
dingHeartbeatRef}),this.setAuth(this.accessToken)}}}class R{constructor(e,t=
,s){this.binaryType=3D"arraybuffer",this.onclose=3D()=3D&gt;{},this.onerror=
=3D()=3D&gt;{},this.onmessage=3D()=3D&gt;{},this.onopen=3D()=3D&gt;{},this.=
readyState=3Di.connecting,this.send=3D()=3D&gt;{},this.url=3Dnull,this.url=
=3De,this.close=3Ds.close}}},623:(e,t,s)=3D&gt;{s.r(t),s.d(t,{StorageApiErr=
or:()=3D&gt;n,StorageClient:()=3D&gt;S,StorageError:()=3D&gt;r,StorageUnkno=
wnError:()=3D&gt;o,isStorageError:()=3D&gt;i});class r extends Error{constr=
uctor(e){super(e),this.__isStorageError=3D!0,this.name=3D"StorageError"}}fu=
nction i(e){return"object"=3D=3Dtypeof e&amp;&amp;null!=3D=3De&amp;&amp;"__=
isStorageError"in e}class n extends r{constructor(e,t){super(e),this.name=
=3D"StorageApiError",this.status=3Dt}toJSON(){return{name:this.name,message=
:this.message,status:this.status}}}class o extends r{constructor(e,t){super=
(e),this.name=3D"StorageUnknownError",this.originalError=3Dt}}const a=3De=
=3D&gt;{let t;return t=3De||("undefined"=3D=3Dtypeof fetch?(...e)=3D&gt;Pro=
mise.resolve().then(s.bind(s,907)).then((({default:t})=3D&gt;t(...e))):fetc=
h),(...e)=3D&gt;t(...e)},c=3De=3D&gt;{if(Array.isArray(e))return e.map((e=
=3D&gt;c(e)));if("function"=3D=3Dtypeof e||e!=3D=3DObject(e))return e;const=
 t=3D{};return Object.entries(e).forEach((([e,s])=3D&gt;{const r=3De.replac=
e(/([-_][a-z])/gi,(e=3D&gt;e.toUpperCase().replace(/[-_]/g,"")));t[r]=3Dc(s=
)})),t};var l=3Dfunction(e,t,s,r){return new(s||(s=3DPromise))((function(i,=
n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.thro=
w(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=3De.value,t i=
nstanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=3Dr.apply(e,t||[])=
).next())}))};const h=3De=3D&gt;e.msg||e.message||e.error_description||e.er=
ror||JSON.stringify(e),u=3D(e,t,r)=3D&gt;l(void 0,void 0,void 0,(function*(=
){const i=3Dyield(a=3Dvoid 0,c=3Dvoid 0,l=3Dvoid 0,u=3Dfunction*(){return"u=
ndefined"=3D=3Dtypeof Response?(yield Promise.resolve().then(s.bind(s,907))=
).Response:Response},new(l||(l=3DPromise))((function(e,t){function s(e){try=
{i(u.next(e))}catch(e){t(e)}}function r(e){try{i(u.throw(e))}catch(e){t(e)}=
}function i(t){var i;t.done?e(t.value):(i=3Dt.value,i instanceof l?i:new l(=
(function(e){e(i)}))).then(s,r)}i((u=3Du.apply(a,c||[])).next())})));var a,=
c,l,u;e instanceof i&amp;&amp;!(null=3D=3Dr?void 0:r.noResolveJson)?e.json(=
).then((s=3D&gt;{t(new n(h(s),e.status||500))})).catch((e=3D&gt;{t(new o(h(=
e),e))})):t(new o(h(e),e))})),d=3D(e,t,s,r)=3D&gt;{const i=3D{method:e,head=
ers:(null=3D=3Dt?void 0:t.headers)||{}};return"GET"=3D=3D=3De?i:(i.headers=
=3DObject.assign({"Content-Type":"application/json"},null=3D=3Dt?void 0:t.h=
eaders),r&amp;&amp;(i.body=3DJSON.stringify(r)),Object.assign(Object.assign=
({},i),s))};function f(e,t,s,r,i,n){return l(this,void 0,void 0,(function*(=
){return new Promise(((o,a)=3D&gt;{e(s,d(t,r,i,n)).then((e=3D&gt;{if(!e.ok)=
throw e;return(null=3D=3Dr?void 0:r.noResolveJson)?e:e.json()})).then((e=3D=
&gt;o(e))).catch((e=3D&gt;u(e,a,r)))}))}))}function p(e,t,s,r){return l(thi=
s,void 0,void 0,(function*(){return f(e,"GET",t,s,r)}))}function g(e,t,s,r,=
i){return l(this,void 0,void 0,(function*(){return f(e,"POST",t,r,i,s)}))}f=
unction y(e,t,s,r,i){return l(this,void 0,void 0,(function*(){return f(e,"D=
ELETE",t,r,i,s)}))}var v=3Dfunction(e,t,s,r){return new(s||(s=3DPromise))((=
function(i,n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){t=
ry{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=3D=
e.value,t instanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=3Dr.app=
ly(e,t||[])).next())}))};const m=3D{limit:100,offset:0,sortBy:{column:"name=
",order:"asc"}},_=3D{cacheControl:"3600",contentType:"text/plain;charset=3D=
UTF-8",upsert:!1};class b{constructor(e,t=3D{},s,r){this.url=3De,this.heade=
rs=3Dt,this.bucketId=3Ds,this.fetch=3Da(r)}uploadOrUpdate(e,t,s,r){return v=
(this,void 0,void 0,(function*(){try{let i;const n=3DObject.assign(Object.a=
ssign({},_),r);let o=3DObject.assign(Object.assign({},this.headers),"POST"=
=3D=3D=3De&amp;&amp;{"x-upsert":String(n.upsert)});const a=3Dn.metadata;"un=
defined"!=3Dtypeof Blob&amp;&amp;s instanceof Blob?(i=3Dnew FormData,i.appe=
nd("cacheControl",n.cacheControl),i.append("",s),a&amp;&amp;i.append("metad=
ata",this.encodeMetadata(a))):"undefined"!=3Dtypeof FormData&amp;&amp;s ins=
tanceof FormData?(i=3Ds,i.append("cacheControl",n.cacheControl),a&amp;&amp;=
i.append("metadata",this.encodeMetadata(a))):(i=3Ds,o["cache-control"]=3D`m=
ax-age=3D${n.cacheControl}`,o["content-type"]=3Dn.contentType,a&amp;&amp;(o=
["x-metadata"]=3Dthis.toBase64(this.encodeMetadata(a)))),(null=3D=3Dr?void =
0:r.headers)&amp;&amp;(o=3DObject.assign(Object.assign({},o),r.headers));co=
nst c=3Dthis._removeEmptyFolders(t),l=3Dthis._getFinalPath(c),h=3Dyield thi=
s.fetch(`${this.url}/object/${l}`,Object.assign({method:e,body:i,headers:o}=
,(null=3D=3Dn?void 0:n.duplex)?{duplex:n.duplex}:{})),u=3Dyield h.json();re=
turn h.ok?{data:{path:c,id:u.Id,fullPath:u.Key},error:null}:{data:null,erro=
r:u}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}upload(e,t,s){r=
eturn v(this,void 0,void 0,(function*(){return this.uploadOrUpdate("POST",e=
,t,s)}))}uploadToSignedUrl(e,t,s,r){return v(this,void 0,void 0,(function*(=
){const n=3Dthis._removeEmptyFolders(e),o=3Dthis._getFinalPath(n),a=3Dnew U=
RL(this.url+`/object/upload/sign/${o}`);a.searchParams.set("token",t);try{l=
et e;const t=3DObject.assign({upsert:_.upsert},r),i=3DObject.assign(Object.=
assign({},this.headers),{"x-upsert":String(t.upsert)});"undefined"!=3Dtypeo=
f Blob&amp;&amp;s instanceof Blob?(e=3Dnew FormData,e.append("cacheControl"=
,t.cacheControl),e.append("",s)):"undefined"!=3Dtypeof FormData&amp;&amp;s =
instanceof FormData?(e=3Ds,e.append("cacheControl",t.cacheControl)):(e=3Ds,=
i["cache-control"]=3D`max-age=3D${t.cacheControl}`,i["content-type"]=3Dt.co=
ntentType);const o=3Dyield this.fetch(a.toString(),{method:"PUT",body:e,hea=
ders:i}),c=3Dyield o.json();return o.ok?{data:{path:n,fullPath:c.Key},error=
:null}:{data:null,error:c}}catch(e){if(i(e))return{data:null,error:e};throw=
 e}}))}createSignedUploadUrl(e,t){return v(this,void 0,void 0,(function*(){=
try{let s=3Dthis._getFinalPath(e);const i=3DObject.assign({},this.headers);=
(null=3D=3Dt?void 0:t.upsert)&amp;&amp;(i["x-upsert"]=3D"true");const n=3Dy=
ield g(this.fetch,`${this.url}/object/upload/sign/${s}`,{},{headers:i}),o=
=3Dnew URL(this.url+n.url),a=3Do.searchParams.get("token");if(!a)throw new =
r("No token returned by API");return{data:{signedUrl:o.toString(),path:e,to=
ken:a},error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}u=
pdate(e,t,s){return v(this,void 0,void 0,(function*(){return this.uploadOrU=
pdate("PUT",e,t,s)}))}move(e,t,s){return v(this,void 0,void 0,(function*(){=
try{return{data:yield g(this.fetch,`${this.url}/object/move`,{bucketId:this=
.bucketId,sourceKey:e,destinationKey:t,destinationBucket:null=3D=3Ds?void 0=
:s.destinationBucket},{headers:this.headers}),error:null}}catch(e){if(i(e))=
return{data:null,error:e};throw e}}))}copy(e,t,s){return v(this,void 0,void=
 0,(function*(){try{return{data:{path:(yield g(this.fetch,`${this.url}/obje=
ct/copy`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBu=
cket:null=3D=3Ds?void 0:s.destinationBucket},{headers:this.headers})).Key},=
error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}createSi=
gnedUrl(e,t,s){return v(this,void 0,void 0,(function*(){try{let r=3Dthis._g=
etFinalPath(e),i=3Dyield g(this.fetch,`${this.url}/object/sign/${r}`,Object=
.assign({expiresIn:t},(null=3D=3Ds?void 0:s.transform)?{transform:s.transfo=
rm}:{}),{headers:this.headers});const n=3D(null=3D=3Ds?void 0:s.download)?`=
&amp;download=3D${!0=3D=3D=3Ds.download?"":s.download}`:"";return i=3D{sign=
edUrl:encodeURI(`${this.url}${i.signedURL}${n}`)},{data:i,error:null}}catch=
(e){if(i(e))return{data:null,error:e};throw e}}))}createSignedUrls(e,t,s){r=
eturn v(this,void 0,void 0,(function*(){try{const r=3Dyield g(this.fetch,`$=
{this.url}/object/sign/${this.bucketId}`,{expiresIn:t,paths:e},{headers:thi=
s.headers}),i=3D(null=3D=3Ds?void 0:s.download)?`&amp;download=3D${!0=3D=3D=
=3Ds.download?"":s.download}`:"";return{data:r.map((e=3D&gt;Object.assign(O=
bject.assign({},e),{signedUrl:e.signedURL?encodeURI(`${this.url}${e.signedU=
RL}${i}`):null}))),error:null}}catch(e){if(i(e))return{data:null,error:e};t=
hrow e}}))}download(e,t){return v(this,void 0,void 0,(function*(){const s=
=3Dvoid 0!=3D=3D(null=3D=3Dt?void 0:t.transform)?"render/image/authenticate=
d":"object",r=3Dthis.transformOptsToQueryString((null=3D=3Dt?void 0:t.trans=
form)||{}),n=3Dr?`?${r}`:"";try{const t=3Dthis._getFinalPath(e),r=3Dyield p=
(this.fetch,`${this.url}/${s}/${t}${n}`,{headers:this.headers,noResolveJson=
:!0});return{data:yield r.blob(),error:null}}catch(e){if(i(e))return{data:n=
ull,error:e};throw e}}))}info(e){return v(this,void 0,void 0,(function*(){c=
onst t=3Dthis._getFinalPath(e);try{const e=3Dyield p(this.fetch,`${this.url=
}/object/info/${t}`,{headers:this.headers});return{data:c(e),error:null}}ca=
tch(e){if(i(e))return{data:null,error:e};throw e}}))}exists(e){return v(thi=
s,void 0,void 0,(function*(){const t=3Dthis._getFinalPath(e);try{return yie=
ld function(e,t,s){return l(this,void 0,void 0,(function*(){return f(e,"HEA=
D",t,Object.assign(Object.assign({},s),{noResolveJson:!0}),undefined)}))}(t=
his.fetch,`${this.url}/object/${t}`,{headers:this.headers}),{data:!0,error:=
null}}catch(e){if(i(e)&amp;&amp;e instanceof o){const t=3De.originalError;i=
f([400,404].includes(null=3D=3Dt?void 0:t.status))return{data:!1,error:e}}t=
hrow e}}))}getPublicUrl(e,t){const s=3Dthis._getFinalPath(e),r=3D[],i=3D(nu=
ll=3D=3Dt?void 0:t.download)?`download=3D${!0=3D=3D=3Dt.download?"":t.downl=
oad}`:"";""!=3D=3Di&amp;&amp;r.push(i);const n=3Dvoid 0!=3D=3D(null=3D=3Dt?=
void 0:t.transform)?"render/image":"object",o=3Dthis.transformOptsToQuerySt=
ring((null=3D=3Dt?void 0:t.transform)||{});""!=3D=3Do&amp;&amp;r.push(o);le=
t a=3Dr.join("&amp;");return""!=3D=3Da&amp;&amp;(a=3D`?${a}`),{data:{public=
Url:encodeURI(`${this.url}/${n}/public/${s}${a}`)}}}remove(e){return v(this=
,void 0,void 0,(function*(){try{return{data:yield y(this.fetch,`${this.url}=
/object/${this.bucketId}`,{prefixes:e},{headers:this.headers}),error:null}}=
catch(e){if(i(e))return{data:null,error:e};throw e}}))}list(e,t,s){return v=
(this,void 0,void 0,(function*(){try{const r=3DObject.assign(Object.assign(=
Object.assign({},m),t),{prefix:e||""});return{data:yield g(this.fetch,`${th=
is.url}/object/list/${this.bucketId}`,r,{headers:this.headers},s),error:nul=
l}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}encodeMetadata(e)=
{return JSON.stringify(e)}toBase64(e){return"undefined"!=3Dtypeof Buffer?Bu=
ffer.from(e).toString("base64"):btoa(e)}_getFinalPath(e){return`${this.buck=
etId}/${e}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,"").replace(=
/\/+/g,"/")}transformOptsToQueryString(e){const t=3D[];return e.width&amp;&=
amp;t.push(`width=3D${e.width}`),e.height&amp;&amp;t.push(`height=3D${e.hei=
ght}`),e.resize&amp;&amp;t.push(`resize=3D${e.resize}`),e.format&amp;&amp;t=
.push(`format=3D${e.format}`),e.quality&amp;&amp;t.push(`quality=3D${e.qual=
ity}`),t.join("&amp;")}}const w=3D{"X-Client-Info":"storage-js/2.7.0"};var =
k=3Dfunction(e,t,s,r){return new(s||(s=3DPromise))((function(i,n){function =
o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(=
e){n(e)}}function c(e){var t;e.done?i(e.value):(t=3De.value,t instanceof s?=
t:new s((function(e){e(t)}))).then(o,a)}c((r=3Dr.apply(e,t||[])).next())}))=
};class T{constructor(e,t=3D{},s){this.url=3De,this.headers=3DObject.assign=
(Object.assign({},w),t),this.fetch=3Da(s)}listBuckets(){return k(this,void =
0,void 0,(function*(){try{return{data:yield p(this.fetch,`${this.url}/bucke=
t`,{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,er=
ror:e};throw e}}))}getBucket(e){return k(this,void 0,void 0,(function*(){tr=
y{return{data:yield p(this.fetch,`${this.url}/bucket/${e}`,{headers:this.he=
aders}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}=
createBucket(e,t=3D{public:!1}){return k(this,void 0,void 0,(function*(){tr=
y{return{data:yield g(this.fetch,`${this.url}/bucket`,{id:e,name:e,public:t=
.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTyp=
es},{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,e=
rror:e};throw e}}))}updateBucket(e,t){return k(this,void 0,void 0,(function=
*(){try{const s=3Dyield function(e,t,s,r){return l(this,void 0,void 0,(func=
tion*(){return f(e,"PUT",t,r,undefined,s)}))}(this.fetch,`${this.url}/bucke=
t/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowe=
d_mime_types:t.allowedMimeTypes},{headers:this.headers});return{data:s,erro=
r:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}emptyBucket(=
e){return k(this,void 0,void 0,(function*(){try{return{data:yield g(this.fe=
tch,`${this.url}/bucket/${e}/empty`,{},{headers:this.headers}),error:null}}=
catch(e){if(i(e))return{data:null,error:e};throw e}}))}deleteBucket(e){retu=
rn k(this,void 0,void 0,(function*(){try{return{data:yield y(this.fetch,`${=
this.url}/bucket/${e}`,{},{headers:this.headers}),error:null}}catch(e){if(i=
(e))return{data:null,error:e};throw e}}))}}class S extends T{constructor(e,=
t=3D{},s){super(e,t,s)}from(e){return new b(this.url,this.headers,e,this.fe=
tch)}}},787:function(e,t,s){var r=3Dthis&amp;&amp;this.__awaiter||function(=
e,t,s,r){return new(s||(s=3DPromise))((function(i,n){function o(e){try{c(r.=
next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}func=
tion c(e){var t;e.done?i(e.value):(t=3De.value,t instanceof s?t:new s((func=
tion(e){e(t)}))).then(o,a)}c((r=3Dr.apply(e,t||[])).next())}))};Object.defi=
neProperty(t,"__esModule",{value:!0});const i=3Ds(227),n=3Ds(279),o=3Ds(932=
),a=3Ds(623),c=3Ds(985),l=3Ds(720),h=3Ds(793),u=3Ds(689);t.default=3Dclass{=
constructor(e,t,s){var r,i,o;if(this.supabaseUrl=3De,this.supabaseKey=3Dt,!=
e)throw new Error("supabaseUrl is required.");if(!t)throw new Error("supaba=
seKey is required.");const a=3D(0,h.stripTrailingSlash)(e);this.realtimeUrl=
=3D`${a}/realtime/v1`.replace(/^http/i,"ws"),this.authUrl=3D`${a}/auth/v1`,=
this.storageUrl=3D`${a}/storage/v1`,this.functionsUrl=3D`${a}/functions/v1`=
;const u=3D`sb-${new URL(this.authUrl).hostname.split(".")[0]}-auth-token`,=
d=3D{db:c.DEFAULT_DB_OPTIONS,realtime:c.DEFAULT_REALTIME_OPTIONS,auth:Objec=
t.assign(Object.assign({},c.DEFAULT_AUTH_OPTIONS),{storageKey:u}),global:c.=
DEFAULT_GLOBAL_OPTIONS},f=3D(0,h.applySettingDefaults)(null!=3Ds?s:{},d);th=
is.storageKey=3Dnull!=3D=3D(r=3Df.auth.storageKey)&amp;&amp;void 0!=3D=3Dr?=
r:"",this.headers=3Dnull!=3D=3D(i=3Df.global.headers)&amp;&amp;void 0!=3D=
=3Di?i:{},f.accessToken?(this.accessToken=3Df.accessToken,this.auth=3Dnew P=
roxy({},{get:(e,t)=3D&gt;{throw new Error(`@supabase/supabase-js: Supabase =
Client is configured with the accessToken option, accessing supabase.auth.$=
{String(t)} is not possible`)}})):this.auth=3Dthis._initSupabaseAuthClient(=
null!=3D=3D(o=3Df.auth)&amp;&amp;void 0!=3D=3Do?o:{},this.headers,f.global.=
fetch),this.fetch=3D(0,l.fetchWithAuth)(t,this._getAccessToken.bind(this),f=
.global.fetch),this.realtime=3Dthis._initRealtimeClient(Object.assign({head=
ers:this.headers},f.realtime)),this.rest=3Dnew n.PostgrestClient(`${a}/rest=
/v1`,{headers:this.headers,schema:f.db.schema,fetch:this.fetch}),f.accessTo=
ken||this._listenForAuthEvents()}get functions(){return new i.FunctionsClie=
nt(this.functionsUrl,{headers:this.headers,customFetch:this.fetch})}get sto=
rage(){return new a.StorageClient(this.storageUrl,this.headers,this.fetch)}=
from(e){return this.rest.from(e)}schema(e){return this.rest.schema(e)}rpc(e=
,t=3D{},s=3D{}){return this.rest.rpc(e,t,s)}channel(e,t=3D{config:{}}){retu=
rn this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannel=
s()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannel=
s(){return this.realtime.removeAllChannels()}_getAccessToken(){var e,t;retu=
rn r(this,void 0,void 0,(function*(){if(this.accessToken)return yield this.=
accessToken();const{data:s}=3Dyield this.auth.getSession();return null!=3D=
=3D(t=3Dnull=3D=3D=3D(e=3Ds.session)||void 0=3D=3D=3De?void 0:e.access_toke=
n)&amp;&amp;void 0!=3D=3Dt?t:null}))}_initSupabaseAuthClient({autoRefreshTo=
ken:e,persistSession:t,detectSessionInUrl:s,storage:r,storageKey:i,flowType=
:n,lock:o,debug:a},c,l){var h;const d=3D{Authorization:`Bearer ${this.supab=
aseKey}`,apikey:`${this.supabaseKey}`};return new u.SupabaseAuthClient({url=
:this.authUrl,headers:Object.assign(Object.assign({},d),c),storageKey:i,aut=
oRefreshToken:e,persistSession:t,detectSessionInUrl:s,storage:r,flowType:n,=
lock:o,debug:a,fetch:l,hasCustomAuthorizationHeader:null!=3D=3D(h=3D"Author=
ization"in this.headers)&amp;&amp;void 0!=3D=3Dh&amp;&amp;h})}_initRealtime=
Client(e){return new o.RealtimeClient(this.realtimeUrl,Object.assign(Object=
.assign({},e),{params:Object.assign({apikey:this.supabaseKey},null=3D=3De?v=
oid 0:e.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChang=
e(((e,t)=3D&gt;{this._handleTokenChanged(e,"CLIENT",null=3D=3Dt?void 0:t.ac=
cess_token)}))}_handleTokenChanged(e,t,s){"TOKEN_REFRESHED"!=3D=3De&amp;&am=
p;"SIGNED_IN"!=3D=3De||this.changedAccessToken=3D=3D=3Ds?"SIGNED_OUT"=3D=3D=
=3De&amp;&amp;(this.realtime.setAuth(this.supabaseKey),"STORAGE"=3D=3Dt&amp=
;&amp;this.auth.signOut(),this.changedAccessToken=3Dvoid 0):(this.realtime.=
setAuth(null!=3Ds?s:null),this.changedAccessToken=3Ds)}}},440:function(e,t,=
s){var r=3Dthis&amp;&amp;this.__createBinding||(Object.create?function(e,t,=
s,r){void 0=3D=3D=3Dr&amp;&amp;(r=3Ds);var i=3DObject.getOwnPropertyDescrip=
tor(t,s);i&amp;&amp;!("get"in i?!t.__esModule:i.writable||i.configurable)||=
(i=3D{enumerable:!0,get:function(){return t[s]}}),Object.defineProperty(e,r=
,i)}:function(e,t,s,r){void 0=3D=3D=3Dr&amp;&amp;(r=3Ds),e[r]=3Dt[s]}),i=3D=
this&amp;&amp;this.__exportStar||function(e,t){for(var s in e)"default"=3D=
=3D=3Ds||Object.prototype.hasOwnProperty.call(t,s)||r(t,e,s)},n=3Dthis&amp;=
&amp;this.__importDefault||function(e){return e&amp;&amp;e.__esModule?e:{de=
fault:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.createClient=
=3Dt.SupabaseClient=3Dt.FunctionRegion=3Dt.FunctionsError=3Dt.FunctionsRela=
yError=3Dt.FunctionsFetchError=3Dt.FunctionsHttpError=3Dvoid 0;const o=3Dn(=
s(787));i(s(235),t);var a=3Ds(227);Object.defineProperty(t,"FunctionsHttpEr=
ror",{enumerable:!0,get:function(){return a.FunctionsHttpError}}),Object.de=
fineProperty(t,"FunctionsFetchError",{enumerable:!0,get:function(){return a=
.FunctionsFetchError}}),Object.defineProperty(t,"FunctionsRelayError",{enum=
erable:!0,get:function(){return a.FunctionsRelayError}}),Object.definePrope=
rty(t,"FunctionsError",{enumerable:!0,get:function(){return a.FunctionsErro=
r}}),Object.defineProperty(t,"FunctionRegion",{enumerable:!0,get:function()=
{return a.FunctionRegion}}),i(s(932),t);var c=3Ds(787);Object.definePropert=
y(t,"SupabaseClient",{enumerable:!0,get:function(){return n(c).default}}),t=
.createClient=3D(e,t,s)=3D&gt;new o.default(e,t,s)},689:(e,t,s)=3D&gt;{Obje=
ct.defineProperty(t,"__esModule",{value:!0}),t.SupabaseAuthClient=3Dvoid 0;=
const r=3Ds(235);class i extends r.AuthClient{constructor(e){super(e)}}t.Su=
pabaseAuthClient=3Di},985:(e,t,s)=3D&gt;{Object.defineProperty(t,"__esModul=
e",{value:!0}),t.DEFAULT_REALTIME_OPTIONS=3Dt.DEFAULT_AUTH_OPTIONS=3Dt.DEFA=
ULT_DB_OPTIONS=3Dt.DEFAULT_GLOBAL_OPTIONS=3Dt.DEFAULT_HEADERS=3Dvoid 0;cons=
t r=3Ds(560);let i=3D"";i=3D"undefined"!=3Dtypeof Deno?"deno":"undefined"!=
=3Dtypeof document?"web":"undefined"!=3Dtypeof navigator&amp;&amp;"ReactNat=
ive"=3D=3D=3Dnavigator.product?"react-native":"node",t.DEFAULT_HEADERS=3D{"=
X-Client-Info":`supabase-js-${i}/${r.version}`},t.DEFAULT_GLOBAL_OPTIONS=3D=
{headers:t.DEFAULT_HEADERS},t.DEFAULT_DB_OPTIONS=3D{schema:"public"},t.DEFA=
ULT_AUTH_OPTIONS=3D{autoRefreshToken:!0,persistSession:!0,detectSessionInUr=
l:!0,flowType:"implicit"},t.DEFAULT_REALTIME_OPTIONS=3D{}},720:function(e,t=
,s){var r=3Dthis&amp;&amp;this.__createBinding||(Object.create?function(e,t=
,s,r){void 0=3D=3D=3Dr&amp;&amp;(r=3Ds);var i=3DObject.getOwnPropertyDescri=
ptor(t,s);i&amp;&amp;!("get"in i?!t.__esModule:i.writable||i.configurable)|=
|(i=3D{enumerable:!0,get:function(){return t[s]}}),Object.defineProperty(e,=
r,i)}:function(e,t,s,r){void 0=3D=3D=3Dr&amp;&amp;(r=3Ds),e[r]=3Dt[s]}),i=
=3Dthis&amp;&amp;this.__setModuleDefault||(Object.create?function(e,t){Obje=
ct.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.def=
ault=3Dt}),n=3Dthis&amp;&amp;this.__importStar||function(e){if(e&amp;&amp;e=
.__esModule)return e;var t=3D{};if(null!=3De)for(var s in e)"default"!=3D=
=3Ds&amp;&amp;Object.prototype.hasOwnProperty.call(e,s)&amp;&amp;r(t,e,s);r=
eturn i(t,e),t},o=3Dthis&amp;&amp;this.__awaiter||function(e,t,s,r){return =
new(s||(s=3DPromise))((function(i,n){function o(e){try{c(r.next(e))}catch(e=
){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;=
e.done?i(e.value):(t=3De.value,t instanceof s?t:new s((function(e){e(t)})))=
.then(o,a)}c((r=3Dr.apply(e,t||[])).next())}))};Object.defineProperty(t,"__=
esModule",{value:!0}),t.fetchWithAuth=3Dt.resolveHeadersConstructor=3Dt.res=
olveFetch=3Dvoid 0;const a=3Dn(s(907));t.resolveFetch=3De=3D&gt;{let t;retu=
rn t=3De||("undefined"=3D=3Dtypeof fetch?a.default:fetch),(...e)=3D&gt;t(..=
.e)},t.resolveHeadersConstructor=3D()=3D&gt;"undefined"=3D=3Dtypeof Headers=
?a.Headers:Headers,t.fetchWithAuth=3D(e,s,r)=3D&gt;{const i=3D(0,t.resolveF=
etch)(r),n=3D(0,t.resolveHeadersConstructor)();return(t,r)=3D&gt;o(void 0,v=
oid 0,void 0,(function*(){var o;const a=3Dnull!=3D=3D(o=3Dyield s())&amp;&a=
mp;void 0!=3D=3Do?o:e;let c=3Dnew n(null=3D=3Dr?void 0:r.headers);return c.=
has("apikey")||c.set("apikey",e),c.has("Authorization")||c.set("Authorizati=
on",`Bearer ${a}`),i(t,Object.assign(Object.assign({},r),{headers:c}))}))}}=
,793:function(e,t){var s=3Dthis&amp;&amp;this.__awaiter||function(e,t,s,r){=
return new(s||(s=3DPromise))((function(i,n){function o(e){try{c(r.next(e))}=
catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e)=
{var t;e.done?i(e.value):(t=3De.value,t instanceof s?t:new s((function(e){e=
(t)}))).then(o,a)}c((r=3Dr.apply(e,t||[])).next())}))};Object.definePropert=
y(t,"__esModule",{value:!0}),t.applySettingDefaults=3Dt.isBrowser=3Dt.strip=
TrailingSlash=3Dt.uuid=3Dvoid 0,t.uuid=3Dfunction(){return"xxxxxxxx-xxxx-4x=
xx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(e){var t=3D16*Math.random()=
|0;return("x"=3D=3De?t:3&amp;t|8).toString(16)}))},t.stripTrailingSlash=3Df=
unction(e){return e.replace(/\/$/,"")},t.isBrowser=3D()=3D&gt;"undefined"!=
=3Dtypeof window,t.applySettingDefaults=3Dfunction(e,t){const{db:r,auth:i,r=
ealtime:n,global:o}=3De,{db:a,auth:c,realtime:l,global:h}=3Dt,u=3D{db:Objec=
t.assign(Object.assign({},a),r),auth:Object.assign(Object.assign({},c),i),r=
ealtime:Object.assign(Object.assign({},l),n),global:Object.assign(Object.as=
sign({},h),o),accessToken:()=3D&gt;s(this,void 0,void 0,(function*(){return=
""}))};return e.accessToken?u.accessToken=3De.accessToken:delete u.accessTo=
ken,u}},560:(e,t)=3D&gt;{Object.defineProperty(t,"__esModule",{value:!0}),t=
.version=3Dvoid 0,t.version=3D"2.45.4"}},n=3D{};function o(e){var t=3Dn[e];=
if(void 0!=3D=3Dt)return t.exports;var s=3Dn[e]=3D{exports:{}};return i[e].=
call(s.exports,s,s.exports,o),s.exports}return o.m=3Di,t=3DObject.getProtot=
ypeOf?e=3D&gt;Object.getPrototypeOf(e):e=3D&gt;e.__proto__,o.t=3Dfunction(s=
,r){if(1&amp;r&amp;&amp;(s=3Dthis(s)),8&amp;r)return s;if("object"=3D=3Dtyp=
eof s&amp;&amp;s){if(4&amp;r&amp;&amp;s.__esModule)return s;if(16&amp;r&amp=
;&amp;"function"=3D=3Dtypeof s.then)return s}var i=3DObject.create(null);o.=
r(i);var n=3D{};e=3De||[null,t({}),t([]),t(t)];for(var a=3D2&amp;r&amp;&amp=
;s;"object"=3D=3Dtypeof a&amp;&amp;!~e.indexOf(a);a=3Dt(a))Object.getOwnPro=
pertyNames(a).forEach((e=3D&gt;n[e]=3D()=3D&gt;s[e]));return n.default=3D()=
=3D&gt;s,o.d(i,n),i},o.d=3D(e,t)=3D&gt;{for(var s in t)o.o(t,s)&amp;&amp;!o=
.o(e,s)&amp;&amp;Object.defineProperty(e,s,{enumerable:!0,get:t[s]})},o.f=
=3D{},o.e=3De=3D&gt;Promise.all(Object.keys(o.f).reduce(((t,s)=3D&gt;(o.f[s=
](e,t),t)),[])),o.u=3De=3D&gt;e+".supabase.js",o.g=3Dfunction(){if("object"=
=3D=3Dtypeof globalThis)return globalThis;try{return this||new Function("re=
turn this")()}catch(e){if("object"=3D=3Dtypeof window)return window}}(),o.o=
=3D(e,t)=3D&gt;Object.prototype.hasOwnProperty.call(e,t),s=3D{},r=3D"supaba=
se:",o.l=3D(e,t,i,n)=3D&gt;{if(s[e])s[e].push(t);else{var a,c;if(void 0!=3D=
=3Di)for(var l=3Ddocument.getElementsByTagName("script"),h=3D0;h&lt;l.lengt=
h;h++){var u=3Dl[h];if(u.getAttribute("src")=3D=3De||u.getAttribute("data-w=
ebpack")=3D=3Dr+i){a=3Du;break}}a||(c=3D!0,(a=3Ddocument.createElement("scr=
ipt")).charset=3D"utf-8",a.timeout=3D120,o.nc&amp;&amp;a.setAttribute("nonc=
e",o.nc),a.setAttribute("data-webpack",r+i),a.src=3De),s[e]=3D[t];var d=3D(=
t,r)=3D&gt;{a.onerror=3Da.onload=3Dnull,clearTimeout(f);var i=3Ds[e];if(del=
ete s[e],a.parentNode&amp;&amp;a.parentNode.removeChild(a),i&amp;&amp;i.for=
Each((e=3D&gt;e(r))),t)return t(r)},f=3DsetTimeout(d.bind(null,void 0,{type=
:"timeout",target:a}),12e4);a.onerror=3Dd.bind(null,a.onerror),a.onload=3Dd=
.bind(null,a.onload),c&amp;&amp;document.head.appendChild(a)}},o.r=3De=3D&g=
t;{"undefined"!=3Dtypeof Symbol&amp;&amp;Symbol.toStringTag&amp;&amp;Object=
.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.definePropert=
y(e,"__esModule",{value:!0})},(()=3D&gt;{var e;o.g.importScripts&amp;&amp;(=
e=3Do.g.location+"");var t=3Do.g.document;if(!e&amp;&amp;t&amp;&amp;(t.curr=
entScript&amp;&amp;"SCRIPT"=3D=3D=3Dt.currentScript.tagName.toUpperCase()&a=
mp;&amp;(e=3Dt.currentScript.src),!e)){var s=3Dt.getElementsByTagName("scri=
pt");if(s.length)for(var r=3Ds.length-1;r&gt;-1&amp;&amp;(!e||!/^http(s?):/=
.test(e));)e=3Ds[r--].src}if(!e)throw new Error("Automatic publicPath is no=
t supported in this browser");e=3De.replace(/#.*$/,"").replace(/\?.*$/,"").=
replace(/\/[^\/]+$/,"/"),o.p=3De})(),(()=3D&gt;{var e=3D{792:0};o.f.j=3D(t,=
s)=3D&gt;{var r=3Do.o(e,t)?e[t]:void 0;if(0!=3D=3Dr)if(r)s.push(r[2]);else{=
var i=3Dnew Promise(((s,i)=3D&gt;r=3De[t]=3D[s,i]));s.push(r[2]=3Di);var n=
=3Do.p+o.u(t),a=3Dnew Error;o.l(n,(s=3D&gt;{if(o.o(e,t)&amp;&amp;(0!=3D=3D(=
r=3De[t])&amp;&amp;(e[t]=3Dvoid 0),r)){var i=3Ds&amp;&amp;("load"=3D=3D=3Ds=
.type?"missing":s.type),n=3Ds&amp;&amp;s.target&amp;&amp;s.target.src;a.mes=
sage=3D"Loading chunk "+t+" failed.\n("+i+": "+n+")",a.name=3D"ChunkLoadErr=
or",a.type=3Di,a.request=3Dn,r[1](a)}}),"chunk-"+t,t)}};var t=3D(t,s)=3D&gt=
;{var r,i,[n,a,c]=3Ds,l=3D0;if(n.some((t=3D&gt;0!=3D=3De[t]))){for(r in a)o=
.o(a,r)&amp;&amp;(o.m[r]=3Da[r]);c&amp;&amp;c(o)}for(t&amp;&amp;t(s);l&lt;n=
.length;l++)i=3Dn[l],o.o(e,i)&amp;&amp;e[i]&amp;&amp;e[i][0](),e[i]=3D0},s=
=3Dself.webpackChunksupabase=3Dself.webpackChunksupabase||[];s.forEach(t.bi=
nd(null,0)),s.push=3Dt.bind(null,s.push.bind(s))})(),o(440)})()));</pre></b=
ody></html>
------MultipartBoundary--5uKdjDbH5DAwgNl52hjK2qa8CN8fVoIdszfdZN7Ntk----
Content-Type: text/css
Content-Transfer-Encoding: quoted-printable
Content-Location: https://cdn.jsdelivr.net/via_inject_blocker.css

@charset "utf-8";
=0A
------MultipartBoundary--5uKdjDbH5DAwgNl52hjK2qa8CN8fVoIdszfdZN7Ntk------
