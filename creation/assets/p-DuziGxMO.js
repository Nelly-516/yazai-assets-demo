import{cx as G}from"./p-C7Q-wNlz.js";var{StorageBuffer:pe}=G.babylon,{ComputeShader:ee}=G.babylon,{Constants:Q}=G.babylon,{EffectRenderer:Ee,EffectWrapper:Pe}=G.babylon,{ShaderLanguage:Ce}=G.babylon,{RawTexture:ue}=G.babylon,{RawTexture2DArray:Le}=G.babylon,{Texture:j}=G.babylon,{TextureSampler:oe}=G.babylon,{UniformBuffer:me}=G.babylon,{Matrix:ce,Vector3:$}=G.babylon,{DirectionalLight:ye}=G.babylon,{HemisphericLight:be}=G.babylon,{PBRMaterial:Me}=G.babylon,{StandardMaterial:_e}=G.babylon,{MultiMaterial:ze}=G.babylon,Te=128*1024*1024;function Re(e,t,r="auto"){let a=performance.now(),i=t.length/4;if(!Number.isInteger(i)||e.length%8)throw Error("Invalid indexed geometry.");if(!["auto","midpoint","lbvh","hlbvh"].includes(r))throw Error("Unknown BVH build strategy.");let s=new Uint32Array(i),o=new Float32Array(i*6),c=1/0,h=1/0,l=1/0,m=-1/0,n=-1/0,g=-1/0;for(let v=0;v<i;v++){s[v]=v;let b=t[v*4]*8,x=t[v*4+1]*8,w=t[v*4+2]*8;if(Math.max(b,x,w)+2>=e.length)throw Error("Triangle vertex index is out of range.");for(let S=0;S<3;S++)o[v*6+S]=Math.min(e[b+S],e[x+S],e[w+S]),o[v*6+S+3]=Math.max(e[b+S],e[x+S],e[w+S]);let B=v*6,I=(o[B]+o[B+3])*.5,N=(o[B+1]+o[B+4])*.5,_=(o[B+2]+o[B+5])*.5;if(!Number.isFinite(I+N+_))throw Error("Triangle positions must be finite.");c=Math.min(c,I),h=Math.min(h,N),l=Math.min(l,_),m=Math.max(m,I),n=Math.max(n,N),g=Math.max(g,_)}let f=r==="hlbvh"||r==="auto"&&i>=2e5,y=r==="lbvh"||f,d=new Uint32Array(y?i:0);if(y&&i>0){let v=S=>(S=(S|S<<16)&50331903,S=(S|S<<8)&50393103,S=(S|S<<4)&51130563,(S|S<<2)&153391689),b=Math.max(m-c,n-h,g-l),x=b>0?1024/b:0,w=x,B=x;for(let S=0;S<i;S++){let A=S*6,M=Math.min(1023,Math.max(0,((o[A]+o[A+3])*.5-c)*x))|0,E=Math.min(1023,Math.max(0,((o[A+1]+o[A+4])*.5-h)*w))|0,P=Math.min(1023,Math.max(0,((o[A+2]+o[A+5])*.5-l)*B))|0;d[S]=v(M)*4+v(E)*2+v(P)}let I=new Uint32Array(i),N=new Uint32Array(i),_=new Uint32Array(1024);for(let S=0;S<30;S+=10){_.fill(0);for(let M=0;M<i;M++)_[d[M]>>>S&1023]++;let A=0;for(let M=0;M<1024;M++){let E=_[M];_[M]=A,A+=E}for(let M=0;M<i;M++){let E=d[M],P=_[E>>>S&1023]++;I[P]=E,N[P]=s[M]}[d,I]=[I,d],[s,N]=[N,s]}}let p=new Float32Array(Math.max(8,Math.min(i*4,1048576))),z=new Uint32Array(p.buffer),T=0,u=(v,b,x)=>{if(T+8>p.length){let M=new Float32Array(p.length*2);M.set(p),p=M,z=new Uint32Array(p.buffer)}let w=T;if(T+=8,y&&b-v>6){let M=v+b>>>1,E=d[v]^d[b-1];if(E!==0){let U=1<<31-Math.clz32(E),q=v+1,Z=b-1;for(;q<Z;){let R=q+Z>>>1;(d[R]&U)===0?q=R+1:Z=R}M=q}let P=T;u(v,M,x+1);let F=T;u(M,b,x+1);for(let U=0;U<3;U++)p[w+U]=Math.min(p[P+U],p[F+U]),p[w+4+U]=Math.max(p[P+4+U],p[F+4+U]);z[w+3]=0,z[w+7]=T/8;return}let B=1/0,I=1/0,N=1/0,_=-1/0,S=-1/0,A=-1/0;for(let M=v;M<b;M++){let E=s[M]*6;B=Math.min(B,o[E]),I=Math.min(I,o[E+1]),N=Math.min(N,o[E+2]),_=Math.max(_,o[E+3]),S=Math.max(S,o[E+4]),A=Math.max(A,o[E+5])}if(p[w]=B,p[w+1]=I,p[w+2]=N,p[w+4]=_,p[w+5]=S,p[w+6]=A,b-v>6){let M=_-B>=S-I&&_-B>=A-N?0:S-I>=A-N?1:2,E=(p[w+M]+p[w+4+M])*.5,P=v;if(x<40)for(let F=v;F<b;F++){let U=s[F]*6;if((o[U+M]+o[U+M+3])*.5<E){let q=s[P];s[P++]=s[F],s[F]=q}}(P===v||P===b)&&(P=v+b>>>1),z[w+3]=0,u(v,P,x+1),u(P,b,x+1)}else z[w+3]=v*8+b-v;z[w+7]=T/8};if(f&&i>6){let v=new Uint32Array(4096),b=new Uint32Array(4096),x=new Uint32Array(4096),w=new Float32Array(4096*6),B=0;for(let A=0;A<i;){let M=d[A]>>>18,E=A+1;for(;E<i&&d[E]>>>18===M;)E++;let P=B*6,F=1/0,U=1/0,q=1/0,Z=-1/0,R=-1/0,k=-1/0;for(let X=A;X<E;X++){let V=s[X]*6;F=Math.min(F,o[V]),U=Math.min(U,o[V+1]),q=Math.min(q,o[V+2]),Z=Math.max(Z,o[V+3]),R=Math.max(R,o[V+4]),k=Math.max(k,o[V+5])}w[P]=F,w[P+1]=U,w[P+2]=q,w[P+3]=Z,w[P+4]=R,w[P+5]=k,v[B]=A,b[B]=E,x[B]=B,B++,A=E}let I=new Float64Array(84),N=new Float64Array(11),_=new Float64Array(11),S=(A,M,E)=>{if(M-A===1){let L=x[A];u(v[L],b[L],0);return}let P=1/0,F=-1,U=0,q=0,Z=0;if(E<40)for(let L=0;L<3;L++){let J=1/0,te=-1/0;for(let D=A;D<M;D++){let O=x[D]*6,H=(w[O+L]+w[O+L+3])*.5;J=Math.min(J,H),te=Math.max(te,H)}if(!(te>J))continue;let K=12/(te-J);for(let D=0;D<12;D++){let O=D*7;I[O]=I[O+1]=I[O+2]=1/0,I[O+3]=I[O+4]=I[O+5]=-1/0,I[O+6]=0}for(let D=A;D<M;D++){let O=x[D],H=O*6,ie=(w[H+L]+w[H+L+3])*.5,Y=Math.min(11,Math.max(0,(ie-J)*K)|0)*7;for(let W=0;W<3;W++)I[Y+W]=Math.min(I[Y+W],w[H+W]),I[Y+W+3]=Math.max(I[Y+W+3],w[H+W+3]);I[Y+6]+=b[O]-v[O]}for(let D=0;D<2;D++){let O=1/0,H=1/0,ie=1/0,Y=-1/0,W=-1/0,se=-1/0,ae=0;for(let re=0;re<11;re++){let le=D?11-re:re,ne=le*7;O=Math.min(O,I[ne]),H=Math.min(H,I[ne+1]),ie=Math.min(ie,I[ne+2]),Y=Math.max(Y,I[ne+3]),W=Math.max(W,I[ne+4]),se=Math.max(se,I[ne+5]),ae+=I[ne+6];let fe=ae?ae*((Y-O)*(W-H)+(Y-O)*(se-ie)+(W-H)*(se-ie)):0;D?ae&&_[le-1]&&N[le-1]+fe<P&&(P=N[le-1]+fe,F=L,U=le-1,q=J,Z=K):(N[re]=fe,_[re]=ae)}}}let R=A;if(F>=0)for(let L=A;L<M;L++){let J=x[L]*6,te=(w[J+F]+w[J+F+3])*.5;if(Math.min(11,Math.max(0,(te-q)*Z)|0)<=U){let K=x[R];x[R++]=x[L],x[L]=K}}if((R===A||R===M)&&(R=A+M>>>1),T+8>p.length){let L=new Float32Array(p.length*2);L.set(p),p=L,z=new Uint32Array(p.buffer)}let k=T;T+=8;let X=T;S(A,R,E+1);let V=T;S(R,M,E+1);for(let L=0;L<3;L++)p[k+L]=Math.min(p[X+L],p[V+L]),p[k+4+L]=Math.max(p[X+4+L],p[V+4+L]);z[k+3]=0,z[k+7]=T/8};S(0,B,0)}else i&&u(0,i,0);let C=new Uint32Array(t.length);for(let v=0;v<i;v++){let b=s[v]*4,x=v*4;C[x]=t[b],C[x+1]=t[b+1],C[x+2]=t[b+2],C[x+3]=t[b+3]}return{vertices:e,triangles:C,nodes:p.slice(0,T),milliseconds:performance.now()-a,strategy:f?"hlbvh":y?"lbvh":"midpoint"}}function Fe(e,t,r){let a=(e.nodes.length+e.triangles.length+e.vertices.length)/4,i=e.tangents?a:0,s=e.colors?a+(e.tangents?.length??0)/4:0,o=e.nodes.byteLength+e.triangles.byteLength+e.vertices.byteLength+(e.tangents?.byteLength??0)+(e.colors?.byteLength??0);if(o>t*r)throw Error(`路径追踪几何需要 ${(o/1048576).toFixed(0)} MiB，当前容量为 ${(t*r/1048576).toFixed(0)} MiB。`);let c=Math.floor(t/16)*4,h=[new Uint32Array(e.nodes.buffer,e.nodes.byteOffset,e.nodes.length),e.triangles,new Uint32Array(e.vertices.buffer,e.vertices.byteOffset,e.vertices.length)];e.tangents&&h.push(e.tangents),e.colors&&h.push(new Uint32Array(e.colors.buffer,e.colors.byteOffset,e.colors.length));let l=[],m=0;for(let n of h){let g=0;for(;g<n.length;){let f=Math.floor(m/c),y=m%c;l[f]??=new Uint32Array(Math.min(c,o/4-f*c));let d=Math.min(n.length-g,c-y);l[f].set(n.subarray(g,g+d),y),g+=d,m+=d}}return{pages:l,layout:[e.nodes.length/8,e.nodes.length/4,(e.nodes.length+e.triangles.length)/4,c/4],tangentOffset:i,colorOffset:s,byteLength:o}}function Be(){let e=`self.onmessage = e => { try {
    const result = (${Re.toString()})(e.data.vertices, e.data.triangles);
    self.postMessage(result, [result.vertices.buffer, result.triangles.buffer, result.nodes.buffer]);
  } catch (error) { self.postMessage({ error: String(error) }); } };`,t=URL.createObjectURL(new Blob([e],{type:"text/javascript"}));try{return new Worker(t,{name:"yz-path-tracing-bvh"})}finally{URL.revokeObjectURL(t)}}var he=4096,Ve=2048,Oe=256*1024*1024;function we(e,t){let r=Math.max(e.length,1),a=Math.max(1,...e.map(s=>{let{width:o,height:c}=s.getSize();return Math.max(o,c)})),i=Math.floor(Math.sqrt(Oe*.75/(r*8)));return Math.max(1,Math.min(a,t,Ve,i))}function Ue(e,t,r){let a=Math.max(0,Math.min(3,r-7)),i=[],s=e.map((l,m)=>{let{width:n,height:g}=l.getSize();return{texture:l,index:m,size:Math.max(n,g),shortSide:Math.min(n,g)}}).sort((l,m)=>l.size-m.size||l.shortSide-m.shortSide),o=(l,m)=>l.shortSide===l.size&&Number.isInteger(Math.log2(m/l.size))&&m>=l.size,c=new Int32Array(e.length);for(;i.length<a&&s.length;){let l=s[s.length-1],m=we(s.map(f=>f.texture),t),n=s.length-1;if(l.size<=m&&s.length>a-i.length&&(n=s.findIndex(f=>!o(f,m)),n<0))break;let[g]=s.splice(n,1);i.push(g.texture),c[g.index]=-i.length}let h=we(s.map(l=>l.texture),t);return{native:i,copies:s.map((l,m)=>{let n=o(l,h)?Math.log2(h/l.size):0;return c[l.index]=m+n*64,{texture:l.texture,baseMip:n}}),layers:c,size:h}}function Ie(e){let t=[],r=[],a=[],i=new Map,s=new Set,o=new Map,c=new Map,h=n=>{if(!(n instanceof j))return-1;if(n.isCube||n.is3D||n.is2DArray)return s.add("部分非二维材质贴图暂不支持。"),-1;let g=n.getInternalTexture(),f=g??n,y=o.get(f);if(y===void 0){if(a.length>=64)throw Error("At most 64 material textures are supported.");y=a.push(n)-1,o.set(f,y)}let d=n.getTextureMatrix().m,p=[d[0],d[4],d[8],n.coordinatesIndex,d[1],d[5],d[9],n.gammaSpace&&!g?._useSRGBBuffer?1:0,n.wrapU,n.wrapV,n.level,y],z=p.join(","),T=c.get(z);if(T!==void 0)return T;let u=r.length/12;return c.set(z,u),r.push(...p),u},l=(n,g)=>{let f=n?.needAlphaBlendingForMesh(g)??g.visibility<1,y=f?g.visibility:1,d=i.get(n)??new Map;i.set(n,d);let p=`${+f},${y}`,z=d.get(p);if(z!==void 0)return z;let T=t.length/36;if(d.set(p,T),n instanceof Me){let u=n,C=u.indexOfRefraction,v=((C-1)/(C+1))**2*u.metallicF0Factor,b=u.metallicReflectanceColor,x=u.baseWeight*(u.albedoTexture?.level??1),w=u.emissiveIntensity*(u.emissiveTexture?.level??1);(u.subSurface.isRefractionEnabled||u.subSurface.isScatteringEnabled||u.clearCoat.isEnabled||u.sheen.isEnabled||u.anisotropy.isEnabled)&&s.add("玻璃、次表面、清漆和各向异性暂按基础 PBR 显示。"),(u.reflectivityTexture||u.microSurfaceTexture)&&s.add("镜面工作流暂转换为基础金属粗糙度材质。"),t.push(u.albedoColor.r*x,u.albedoColor.g*x,u.albedoColor.b*x,u.alpha*y,u.metallic??0,Math.max(.04,u.roughness??.6),u.needAlphaTesting()?u.alphaCutOff:0,+!!u.unlit,u.emissiveColor.r*w,u.emissiveColor.g*w,u.emissiveColor.b*w,+f,h(u.albedoTexture),h(u.metallicTexture),h(u.bumpTexture),h(u.emissiveTexture),h(u.opacityTexture),u.bumpTexture?.level??1,u.invertNormalMapX?-1:1,u.invertNormalMapY?-1:1,+!!u.useRoughnessFromMetallicTextureAlpha,+!!u.useRoughnessFromMetallicTextureGreen,+!!u.useMetallnessFromMetallicTextureBlue,+u.useAlphaFromAlbedoTexture+(u.opacityTexture?.getAlphaFromRGB?6:0),v*b.r,v*b.g,v*b.b,u.metallicF0Factor*Math.max(0,Math.min(1,2*(C-1))),h(u.ambientTexture),u.ambientTextureStrength,+u.useAmbientInGrayScale+2*u.useAmbientOcclusionFromMetallicTextureRed,u.ambientTextureImpactOnAnalyticalLights,u.environmentIntensity,u.directIntensity,u.specularIntensity,+u.brdf.useEnergyConservation)}else{let u=n instanceof _e?n:void 0;n&&!u&&s.add("自定义材质暂使用默认基础材质。"),t.push(u?.diffuseColor.r??.7,u?.diffuseColor.g??.7,u?.diffuseColor.b??.7,(n?.alpha??1)*y,0,.65,u?.needAlphaTesting()?.4:0,+!!u?.disableLighting,u?.emissiveColor.r??0,u?.emissiveColor.g??0,u?.emissiveColor.b??0,+f,h(u?.diffuseTexture),-1,h(u?.bumpTexture),h(u?.emissiveTexture),h(u?.opacityTexture),u?.bumpTexture?.level??1,1,1,0,1,1,+!!u?.useAlphaFromDiffuseTexture+(u?.opacityTexture?.getAlphaFromRGB?2:0),.04,.04,.04,1,-1,0,0,0,1,1,1,1)}return T},m=e.meshes.map(n=>{if(!n.isEnabled()||!n.isVisible||n.visibility<=0||!n.getTotalVertices())return[];let g=e.material(n);return n.hasThinInstances&&s.add("薄实例暂仅追踪源网格。"),(n.subMeshes?.length?n.subMeshes:[{materialIndex:0}]).map(f=>l(g instanceof ze?g.subMaterials[f.materialIndex]??null:g,n))});return{materials:new Float32Array(t),textureInfo:new Float32Array(r.length?r:Array(12).fill(0)),textures:a,materialSlots:m,warnings:[...s]}}function ke(e,t=Te*4){let r=0,a=0,i=!1,s=!1;for(let b of e.meshes)b.isEnabled()&&b.isVisible&&b.visibility>0&&(r+=b.subMeshes?.length?b.subMeshes.reduce((x,w)=>x+Math.floor(w.indexCount/3),0):Math.floor((b.getTotalIndices()||b.getTotalVertices())/3),a+=b.getTotalVertices(),i||=b.isVerticesDataPresent("tangent"),s||=b.useVertexColors&&b.isVerticesDataPresent("color"));let o=i?Math.ceil(a/4)*4:0,c=s?a*4:0,h=r*16+a*32+(o+c)*4;if(h>t)throw Error(`模型索引及顶点需要 ${(h/1048576).toFixed(0)} MiB，超过当前路径追踪几何预算 ${(t/1048576).toFixed(0)} MiB。`);let l=Ie(e),m=new Uint32Array(r*4),n=new Float32Array(a*8),g=i?new Uint32Array(o):void 0,f=s?new Float32Array(c).fill(1):void 0,y=new Uint32Array(n.buffer),d=0,p=0,z=ce.Identity(),T=new $,u=new $,C=new $,v=b=>(Math.round(Math.max(-1,Math.min(1,b.x))*511)&1023|(Math.round(Math.max(-1,Math.min(1,b.y))*511)&1023)<<10|(Math.round(Math.max(-1,Math.min(1,b.z))*511)&1023)<<20)>>>0;for(let[b,x]of e.meshes.entries()){if(!x.isEnabled()||!x.isVisible||x.visibility<=0)continue;let w=x.getPositionData(!0,!0),B=x.getNormalsData(!0,!0);if(!w)continue;let I=x.getVerticesData("uv"),N=x.getVerticesData("uv2")??I,_=x.useVertexColors?x.getVerticesData("color"):null,S=_?_.length/(w.length/3):0,A=x.getIndices(),M=x.computeWorldMatrix(!0),E=x.getVerticesData("tangent"),P=E&&E.length===w.length/3*4&&!x.morphTargetManager?.numInfluencers?E:null,F=null;if(P){F=new Float32Array(w.length);for(let R=0;R<w.length/3;R++)F[R*3]=P[R*4],F[R*3+1]=P[R*4+1],F[R*3+2]=P[R*4+2];F=x._getData({applySkeleton:!0,updatePositionsArray:!1,applyMorph:!1},F,"normal")}let U=M.determinant()<0?-1:1;M.invertToRef(z),z.transposeToRef(z);let q=p;for(let R=0;R<w.length/3;R++){if($.FromArrayToRef(w,R*3,T),$.TransformCoordinatesToRef(T,M,T),u.set(0,0,0),B&&($.FromArrayToRef(B,R*3,u),$.TransformNormalToRef(u,z,u),u.normalize()),g&&P&&F&&($.FromArrayToRef(F,R*3,C),$.TransformNormalToRef(C,M,C),C.lengthSquared()>1e-12&&(C.normalize(),g[p]=(v(C)|2147483648|(U*P[R*4+3]<0?1073741824:0))>>>0)),f&&_&&(S===3||S===4)){let X=R*S,V=p*4;f[V]=_[X],f[V+1]=_[X+1],f[V+2]=_[X+2],x.hasVertexAlpha&&S===4&&(f[V+3]=_[X+3])}let k=p++*8;n[k]=T.x,n[k+1]=T.y,n[k+2]=T.z,y[k+3]=v(u),n[k+4]=I?.[R*2]??0,n[k+5]=I?.[R*2+1]??0,n[k+6]=N?.[R*2]??0,n[k+7]=N?.[R*2+1]??0}let Z=x.subMeshes?.length?x.subMeshes:[{indexStart:0,indexCount:A?.length??w.length/3,materialIndex:0}];for(let[R,k]of Z.entries()){let X=l.materialSlots[b][R];for(let V=k.indexStart;V+2<k.indexStart+k.indexCount;V+=3){let L=q+(A?.[V]??V),J=q+(A?.[V+1]??V+1),te=q+(A?.[V+2]??V+2),K=L*8,D=J*8,O=te*8,H=n[D]-n[K],ie=n[D+1]-n[K+1],Y=n[D+2]-n[K+2],W=n[O]-n[K],se=n[O+1]-n[K+1],ae=n[O+2]-n[K+2],re=(ie*ae-Y*se)**2+(Y*W-H*ae)**2+(H*se-ie*W)**2;!Number.isFinite(re+n[K]+n[K+1]+n[K+2])||re<1e-24||(m[d++]=L,m[d++]=J,m[d++]=te,m[d++]=X)}}}if(!d)throw Error("No visible triangles are available for path tracing.");return{vertices:n.subarray(0,p*8),triangles:m.subarray(0,d),tangents:g?.subarray(0,Math.ceil(p/4)*4),colors:f?.subarray(0,p*4),...l,triangleCount:d/4}}function Ne(e){let t=[];for(let r of e){t.push(r.uniqueId,+r.isEnabled(),+r.isVisible,r.visibility,+r.useVertexColors,+r.hasVertexAlpha,r.getTotalVertices(),r.getTotalIndices(),...r.getWorldMatrix().m),t.push(r.geometry?.uniqueId??-1);for(let i of r.subMeshes??[])t.push(i.indexStart,i.indexCount,i.materialIndex);r.skeleton&&t.push(...r.skeleton.getTransformMatrices(r));let a=r.morphTargetManager;if(a)for(let i=0;i<a.numTargets;i++)t.push(a.getTarget(i).influence)}return t.join(",")}function De(e){let t=[],r=a=>{if(a instanceof ze){a.subMaterials.forEach(r);return}if(!a){t.push("default");return}t.push(a.uniqueId,a.alpha,a.transparencyMode??-1),a instanceof Me&&t.push(+a.brdf.useEnergyConservation);let i=a;for(let s of["albedoColor","diffuseColor","emissiveColor","reflectivityColor","metallicReflectanceColor"]){let o=i[s];o&&t.push(o.r,o.g,o.b)}for(let s of["metallic","roughness","indexOfRefraction","metallicF0Factor","alphaCutOff","emissiveIntensity","unlit","disableLighting","environmentIntensity","directIntensity","specularIntensity","baseWeight","useAmbientInGrayScale","useAmbientOcclusionFromMetallicTextureRed","ambientTextureStrength","ambientTextureImpactOnAnalyticalLights","invertNormalMapX","invertNormalMapY","useAlphaFromAlbedoTexture","useAlphaFromDiffuseTexture","useRoughnessFromMetallicTextureAlpha","useRoughnessFromMetallicTextureGreen","useMetallnessFromMetallicTextureBlue"])t.push(String(i[s]));for(let s of a.getActiveTextures())t.push(s.uniqueId,s.getInternalTexture()?.uniqueId??-1,+s.isReady(),+s.gammaSpace,+s.getAlphaFromRGB,s.level),s instanceof j&&t.push(s.coordinatesIndex,s.wrapU,s.wrapV,...s.getTextureMatrix().m)};for(let a of e.meshes)r(e.material(a));return t.join(",")}var Ge=`
struct CopyParams { size: vec4f };
@group(0) @binding(0) var sourceSampler: sampler;
@group(0) @binding(1) var source: texture_2d<f32>;
@group(0) @binding(2) var destination: texture_storage_2d_array<rgba16float, write>;
@group(0) @binding(3) var<uniform> params: CopyParams;
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= u32(params.size.x) || id.y >= u32(params.size.y)) { return; }
  let uv = (vec2f(id.xy) + 0.5) / params.size.xy;
  let ratio = vec2f(textureDimensions(source)) / params.size.xy;
  let lod = log2(max(1.0, min(ratio.x, ratio.y)));
  let major = max(ratio.x, ratio.y);
  var value: vec4f;
  if (params.size.w > 0.0) {
    // Replicate whole texels, so generating the matching mip restores the
    // source exactly instead of applying bilinear filtering twice.
    value = textureLoad(source, vec2i(id.xy >> vec2u(u32(params.size.w))), 0);
  } else if (major > 2.0 * exp2(lod)) {
    let delta = select(vec2f(0.0, 0.25 / params.size.y), vec2f(0.25 / params.size.x, 0.0), ratio.x > ratio.y);
    value = (textureSampleLevel(source, sourceSampler, uv - delta, lod)
      + textureSampleLevel(source, sourceSampler, uv + delta, lod)) * 0.5;
  } else { value = textureSampleLevel(source, sourceSampler, uv, lod); }
  textureStore(destination, vec2i(id.xy), i32(params.size.z), value);
}`,qe=512,$e=131329*16,xe=`
const ENV_COLUMNS: u32 = ${qe}u;
const ENV_ROWS: u32 = 256u;
const ENV_MARGINAL: u32 = ENV_COLUMNS * ENV_ROWS;
const ENV_TOTAL: u32 = ENV_MARGINAL + ENV_ROWS;
`;function de(e,t=1,r=!1,a=!1,i=0,s=!1){let o=Array.from({length:i},(c,h)=>h);return`
struct Params {
  inverseVP: mat4x4f, camera: vec4f, size: vec4f,
  environment: vec4f, background: vec4f, sky: vec4f,
  sunDirection: vec4f, sunColor: vec4f, fill: vec4f, ground: vec4f, panoramaU: vec4f, panoramaV: vec4f, geometry: vec4u, sampling: vec4f,
  adaptive: vec4f, lights: vec4f, sequence: vec4f, fillDirection: vec4f, geometryExtras: vec4u, environmentEnergy: vec4f,
  cameraRight: vec4f, cameraUp: vec4f, region: vec4u,
};
struct Triangle { p: vec4f, e1: vec4f, e2: vec4f, n0: vec4f, n1: vec4f, n2: vec4f,
  uv01: vec4f, uv2: vec4f, uvB01: vec4f, uvB2: vec4f, vertexIds: vec3u };
struct Node { low: vec3f, packed: u32, high: vec3f, escape: u32 };
struct Material { base: vec4f, surface: vec4f, emission: vec4f, maps: vec4f, normal: vec4f, channels: vec4f, reflectance: vec4f,
  ambient: vec4f, lighting: vec4f };
struct TextureInfo { u: vec4f, v: vec4f, flags: vec4f };
struct Hit { distance: f32, triangle: u32, bary: vec2f };
struct Surface { color: vec3f, normal: vec3f, emission: vec3f, metal: f32, roughness: f32, unlit: f32,
  dielectricF0: vec3f, dielectricF90: f32, faceNormal: vec3f, energyCompensation: vec3f,
  occlusion: vec3f, analyticalOcclusion: vec3f, lighting: vec3f };
struct Bsdf { value: vec3f, pdf: f32, specular: vec3f };
struct EnvironmentResponse { base: vec3f, recovered: vec3f };
@group(0) @binding(0) var<uniform> params: Params;
${[1,2,13,14].slice(0,t).map((c,h)=>`@group(0) @binding(${c}) var<storage, read> geometry${h}: array<vec4u>;`).join(`
`)}
@group(0) @binding(3) var<storage, read> materials: array<Material>;
@group(0) @binding(4) var<storage, read> textureInfo: array<TextureInfo>;
@group(0) @binding(5) var atlasSampler: sampler;
@group(0) @binding(6) var atlas: texture_2d_array<f32>;
${s?"@group(0) @binding(28) var atlasSRGB: texture_2d_array<f32>;":""}
@group(0) @binding(7) var previous: texture_2d<f32>;
@group(0) @binding(8) var outputImage: texture_storage_2d<rgba32float, write>;
@group(0) @binding(9) var guide: texture_storage_2d<rgba16float, write>;
@group(0) @binding(15) var features: texture_storage_2d<rgba16float, write>;
@group(0) @binding(16) var previousMoments: texture_2d<f32>;
@group(0) @binding(17) var outputMoments: texture_storage_2d<rgba32float, write>;
@group(0) @binding(18) var<storage, read> statistics: array<u32>;
@group(0) @binding(12) var<storage, read> importance: array<vec4f>;
${e==="none"?"":`@group(0) @binding(10) var environmentSampler: sampler;
@group(0) @binding(11) var environmentMap: texture_${e==="cube"?"cube":"2d"}<f32>;`}
${r?`@group(0) @binding(19) var backgroundSampler: sampler;
@group(0) @binding(20) var backgroundMap: texture_2d<f32>;`:""}
${a?"@group(0) @binding(21) var brdfMap: texture_2d<f32>;":""}
@group(0) @binding(22) var atlasRepeatU: sampler;
@group(0) @binding(23) var atlasRepeatV: sampler;
@group(0) @binding(24) var atlasRepeatUV: sampler;
${o.map(c=>`@group(0) @binding(${25+c}) var nativeMap${c}: texture_2d<f32>;`).join(`
`)}
const PI: f32 = 3.14159265359;
const ENV_PDF: f32 = 0.07957747155;
const MISS: u32 = 0xffffffffu;
${xe}

fn geometryAt(index: u32) -> vec4u {
  let page = index / params.geometry.w; let local = index % params.geometry.w;
  ${Array.from({length:t-1},(c,h)=>`if (page == ${h}u) { return geometry${h}[local]; }`).join(`
`)}
  return geometry${t-1}[local];
}
fn normalAt(word: u32, face: vec3f) -> vec3f {
  if (word == 0u) { return face; }
  let n = vec3i(bitcast<i32>(word << 22u) >> 22u, bitcast<i32>(word << 12u) >> 22u,
    bitcast<i32>(word << 2u) >> 22u);
  return normalize(vec3f(n) / 511.0);
}
fn tangentAt(id: u32) -> vec4f {
  if (params.geometryExtras.x == 0u) { return vec4f(0.0); }
  let packed = geometryAt(params.geometryExtras.x + id / 4u)[id % 4u];
  if ((packed & 0x80000000u) == 0u) { return vec4f(0.0); }
  return vec4f(normalAt(packed, vec3f(0.0)), select(1.0, -1.0, (packed & 0x40000000u) != 0u));
}
fn vertexColorAt(id: u32) -> vec4f {
  return bitcast<vec4f>(geometryAt(params.geometryExtras.z + id));
}
fn vertexColor(ids: vec3u, bary: vec2f) -> vec4f {
  if (params.geometryExtras.z == 0u) { return vec4f(1.0); }
  return vertexColorAt(ids.x) * (1.0 - bary.x - bary.y)
    + vertexColorAt(ids.y) * bary.x + vertexColorAt(ids.z) * bary.y;
}
fn triangleAt(index: u32) -> Triangle {
  let t = geometryAt(params.geometry.y + index);
  let a = geometryAt(params.geometry.z + t.x * 2u); let auv = geometryAt(params.geometry.z + t.x * 2u + 1u);
  let b = geometryAt(params.geometry.z + t.y * 2u); let buv = geometryAt(params.geometry.z + t.y * 2u + 1u);
  let c = geometryAt(params.geometry.z + t.z * 2u); let cuv = geometryAt(params.geometry.z + t.z * 2u + 1u);
  let p = bitcast<vec3f>(a.xyz); let e1 = bitcast<vec3f>(b.xyz) - p; let e2 = bitcast<vec3f>(c.xyz) - p;
  let face = normalize(cross(e1, e2));
  return Triangle(vec4f(p, f32(t.w)), vec4f(e1, 0.0), vec4f(e2, 0.0),
    vec4f(normalAt(a.w, face), 0.0), vec4f(normalAt(b.w, face), 0.0), vec4f(normalAt(c.w, face), 0.0),
    vec4f(bitcast<vec2f>(auv.xy), bitcast<vec2f>(buv.xy)), vec4f(bitcast<vec2f>(cuv.xy), 0.0, 0.0),
    vec4f(bitcast<vec2f>(auv.zw), bitcast<vec2f>(buv.zw)), vec4f(bitcast<vec2f>(cuv.zw), 0.0, 0.0), t.xyz);
}

fn random(seed: ptr<function, u32>) -> f32 {
  *seed = *seed * 747796405u + 2891336453u;
  let word = ((*seed >> ((*seed >> 28u) + 4u)) ^ *seed) * 277803737u;
  return f32((word >> 22u) ^ word) / 4294967296.0;
}
fn linear(c: vec3f) -> vec3f {
  return select(c / 12.92, pow(max((c + 0.055) / 1.055, vec3f(0.0)), vec3f(2.4)), c > vec3f(0.04045));
}
fn wrap(value: f32, mode: f32) -> f32 {
  if (mode < 0.5) { return clamp(value, 0.0, 1.0); }
  if (mode > 1.5) { return 1.0 - abs(fract(value * 0.5) * 2.0 - 1.0); }
  return fract(value);
}
// Project one screen pixel onto the hit plane, then express it in
// barycentric coordinates so every material map can apply its own UV transform.
fn textureFootprint(tri: Triangle, direction: vec3f, distance: f32) -> vec4f {
  let face = cross(tri.e1.xyz, tri.e2.xyz);
  let denominator = dot(face, direction);
  let area2 = dot(face, face);
  if (abs(denominator) < 1e-6 * sqrt(area2)) { return vec4f(0.0); }
  let right = params.cameraRight.xyz; let up = params.cameraUp.xyz;
  let depth = select(distance * abs(dot(direction, cross(right, up))), 1.0, params.camera.w > 0.5);
  let dx = (right - direction * (dot(face, right) / denominator)) * (params.cameraRight.w * depth);
  let dy = (up - direction * (dot(face, up) / denominator)) * (params.cameraUp.w * depth);
  let u = cross(tri.e2.xyz, face) / area2; let v = cross(face, tri.e1.xyz) / area2;
  return vec4f(dot(u, dx), dot(v, dx), dot(u, dy), dot(v, dy));
}
fn mapSize(layer: i32) -> vec2f {
  ${o.map(c=>`if (layer == -${c+1}) { return vec2f(textureDimensions(nativeMap${c})); }`).join(`
`)}
  return vec2f(textureDimensions(atlas));
}
fn sampleNative(map: texture_2d<f32>, uv: vec2f, lod: f32, repeatU: bool, repeatV: bool) -> vec4f {
  if (repeatU && repeatV) { return textureSampleLevel(map, atlasRepeatUV, uv, lod); }
  if (repeatU) { return textureSampleLevel(map, atlasRepeatU, uv, lod); }
  if (repeatV) { return textureSampleLevel(map, atlasRepeatV, uv, lod); }
  return textureSampleLevel(map, atlasSampler, uv, lod);
}
fn materialLookup(info: TextureInfo, uv: vec2f, requestedLod: f32) -> vec4f {
  let wrapped = vec2f(wrap(uv.x, info.flags.x), wrap(uv.y, info.flags.y));
  let slot = i32(info.flags.w);
  let address = select(slot, slot - ${he}, slot >= ${he});
  let layer = address & 63;
  let lod = max(requestedLod, f32(address >> 6));
  let repeatU = info.flags.x == 1.0; let repeatV = info.flags.y == 1.0;
  ${o.map(c=>`if (address == -${c+1}) { return sampleNative(nativeMap${c}, wrapped, lod, repeatU, repeatV); }`).join(`
`)}
  ${s?`if (slot >= ${he}) {
    if (repeatU && repeatV) { return textureSampleLevel(atlasSRGB, atlasRepeatUV, wrapped, layer, lod); }
    if (repeatU) { return textureSampleLevel(atlasSRGB, atlasRepeatU, wrapped, layer, lod); }
    if (repeatV) { return textureSampleLevel(atlasSRGB, atlasRepeatV, wrapped, layer, lod); }
    return textureSampleLevel(atlasSRGB, atlasSampler, wrapped, layer, lod);
  }`:""}
  if (repeatU && repeatV) { return textureSampleLevel(atlas, atlasRepeatUV, wrapped, layer, lod); }
  if (repeatU) { return textureSampleLevel(atlas, atlasRepeatU, wrapped, layer, lod); }
  if (repeatV) { return textureSampleLevel(atlas, atlasRepeatV, wrapped, layer, lod); }
  return textureSampleLevel(atlas, atlasSampler, wrapped, layer, lod);
}
fn sampleMap(binding: f32, tri: Triangle, bary: vec2f, color: bool, footprint: vec4f) -> vec4f {
  if (binding < 0.0) { return vec4f(1.0); }
  let info = textureInfo[u32(binding)];
  let a = select(tri.uv01, tri.uvB01, info.u.w > 0.5);
  let b = select(tri.uv2.xy, tri.uvB2.xy, info.u.w > 0.5);
  let u = a.zw - a.xy; let v = b - a.xy;
  let uv = a.xy + u * bary.x + v * bary.y;
  let transformed = vec2f(dot(info.u.xyz, vec3f(uv, 1.0)), dot(info.v.xyz, vec3f(uv, 1.0)));
  var value: vec4f;
  if (any(footprint != vec4f(0.0))) {
    let x = u * footprint.x + v * footprint.y;
    let y = u * footprint.z + v * footprint.w;
    // The camera paths already jitter across the full pixel. A narrower
    // texture prefilter suppresses aliasing without filtering those details twice.
    let dx = vec2f(dot(info.u.xy, x), dot(info.v.xy, x)) * 0.5;
    let dy = vec2f(dot(info.u.xy, y), dot(info.v.xy, y)) * 0.5;
    let size = mapSize(i32(info.flags.w));
    let sx = length(dx * size); let sy = length(dy * size);
    let major = max(sx, sy); let minor = max(1.0, min(sx, sy));
    if (major > 2.0 * minor) {
      let offset = select(dy, dx, sx > sy) * 0.25;
      let lod = log2(max(minor, major * 0.5));
      value = (materialLookup(info, transformed - offset, lod) + materialLookup(info, transformed + offset, lod)) * 0.5;
    } else { value = materialLookup(info, transformed, log2(max(1.0, major))); }
  } else { value = materialLookup(info, transformed, 0.0); }
  if (color && info.v.w > 0.5) { value = vec4f(linear(value.rgb), value.a); }
  return value;
}
fn intersect(origin: vec3f, direction: vec3f, limit: f32, seed: ptr<function, u32>, primary: bool) -> Hit {
  var hit = Hit(limit, MISS, vec2f(0.0));
  let inv = 1.0 / select(vec3f(1e-20), direction, abs(direction) > vec3f(1e-20));
  var nodeIndex = 0u;
  while (nodeIndex < params.geometry.x) {
    let low = geometryAt(nodeIndex * 2u); let high = geometryAt(nodeIndex * 2u + 1u);
    let node = Node(bitcast<vec3f>(low.xyz), low.w, bitcast<vec3f>(high.xyz), high.w);
    let t0 = (node.low.xyz - origin) * inv;
    let t1 = (node.high.xyz - origin) * inv;
    let lo = min(t0, t1); let hi = max(t0, t1);
    if (max(max(lo.x, lo.y), max(lo.z, 0.0)) > min(min(hi.x, hi.y), min(hi.z, hit.distance))) {
      nodeIndex = node.escape; continue;
    }
    let count = node.packed & 7u;
    if (count == 0u) { nodeIndex++; continue; }
    let start = node.packed >> 3u; let end = start + count;
    for (var i = start; i < end; i++) {
      let ids = geometryAt(params.geometry.y + i);
      let a = bitcast<vec3f>(geometryAt(params.geometry.z + ids.x * 2u).xyz);
      let e1 = bitcast<vec3f>(geometryAt(params.geometry.z + ids.y * 2u).xyz) - a;
      let e2 = bitcast<vec3f>(geometryAt(params.geometry.z + ids.z * 2u).xyz) - a;
      let p = cross(direction, e2); let det = dot(e1, p);
      if (abs(det) < 1e-12) { continue; }
      let relative = origin - a;
      let u = dot(relative, p) / det;
      let q = cross(relative, e1);
      let v = dot(direction, q) / det;
      let distance = dot(e2, q) / det;
      if (u < 0.0 || v < 0.0 || u + v > 1.0 || distance < params.sky.w || distance >= hit.distance) { continue; }
      let material = materials[ids.w];
      var alpha = material.base.a;
      let alphaFlags = u32(material.channels.w);
      let albedoAlpha = (alphaFlags & 1u) != 0u || material.surface.z > 0.0;
      if ((material.emission.w > 0.5 || material.surface.z > 0.0) && (albedoAlpha || material.normal.x >= 0.0)) {
        let tri = triangleAt(i);
        var footprint = vec4f(0.0);
        // A threshold on averaged alpha erases thin masks at distance. Keep
        // cutoff coverage in the jittered visibility samples; filter blended alpha.
        if (primary && material.surface.z <= 0.0) { footprint = textureFootprint(tri, direction, distance); }
        if (albedoAlpha) { alpha *= sampleMap(material.maps.x, tri, vec2f(u,v), false, footprint).a; }
        if (material.normal.x >= 0.0) {
          let opacity = sampleMap(material.normal.x, tri, vec2f(u,v), false, footprint);
          let level = textureInfo[u32(material.normal.x)].flags.z;
          let mapped = select(opacity.a, dot(opacity.rgb, vec3f(0.2126, 0.7152, 0.0722)), (alphaFlags & 2u) != 0u);
          // PBR's RGB opacity mode replaces the albedo opacity. Standard
          // materials multiply it, as they do with an alpha-channel map.
          alpha = select(alpha, 1.0, (alphaFlags & 4u) != 0u) * mapped * level;
        }
      }
      if (material.emission.w > 0.5 || material.surface.z > 0.0) {
        alpha *= vertexColor(ids.xyz, vec2f(u,v)).a;
      }
      if (alpha < material.surface.z) { continue; }
      if (material.emission.w > 0.5 && random(seed) > alpha) { continue; }
      hit = Hit(distance, i, vec2f(u, v));
    }
    nodeIndex = node.escape;
  }
  return hit;
}
fn rotateEnvironmentDirection(direction: vec3f) -> vec3f {
  let angle = params.environment.y;
  return vec3f(cos(angle) * direction.x + sin(angle) * direction.z, direction.y,
    -sin(angle) * direction.x + cos(angle) * direction.z);
}
fn panoramaCoordinates(d: vec3f) -> vec2f {
  let uv = vec2f(atan2(d.z, d.x) / (2.0 * PI) + 0.5, acos(clamp(d.y, -1.0, 1.0)) / PI);
  return vec2f(dot(params.panoramaU.xyz, vec3f(uv, 1.0)), dot(params.panoramaV.xyz, vec3f(uv, 1.0)));
}
fn environmentColor(direction: vec3f, level: f32) -> vec3f {
  var d = rotateEnvironmentDirection(direction);
  var color = vec3f(0.0);
  ${e==="none"?"":e==="cube"?`
  d.z *= params.environment.w;
  let sampled = textureSampleLevel(environmentMap, environmentSampler, d, level);
  color = sampled.rgb;
  if (params.environment.z > 0.5) { color = pow(color, vec3f(2.2)) / max(sampled.a, 1e-6); }
  `:`
  color = textureSampleLevel(environmentMap, environmentSampler, panoramaCoordinates(d), 0.0).rgb;
  `}
  return color;
}
fn lightingEnvironmentColor(direction: vec3f) -> vec3f {
  var color = environmentColor(direction, 0.0);
  ${e==="cube"?`
  if (params.sky.z > 1.5) {
    // Half-float HDR cubemaps can saturate the sharp solar texels even
    // when their prefiltered levels still contain the original light energy.
    // Use the first prefiltered level for the clipped source. Broader
    // levels spread its energy across angles and flatten glossy reflection.
    let level = min(1.0, f32(textureNumLevels(environmentMap) - 1u));
    let filtered = environmentColor(direction, level);
    let peak = max(filtered.r, max(filtered.g, filtered.b));
    color = mix(color, filtered, smoothstep(16.0, 128.0, peak));
  }
  `:""}
  return color;
}
fn environmentRadiance(direction: vec3f, color: vec3f) -> vec3f {
  var specular = color;
  ${e==="cube"?`
  if (params.sky.z > 0.5 && params.sky.z < 1.5) {
    // RGBD .env files clip very bright HDR sources in their sharpest mip.
    // Their prefiltered mips retain energy spread from the original source.
    // Recover the bright lobe while keeping ordinary reflections at full detail.
    let level = clamp(log2(f32(textureDimensions(environmentMap, 0).x)) - 5.0,
      0.0, f32(textureNumLevels(environmentMap) - 1u));
    let filtered = environmentColor(direction, level);
    let peak = max(filtered.r, max(filtered.g, filtered.b));
    specular = mix(color, max(color, filtered), smoothstep(1.0, 4.0, peak));
  }
  `:""}
  return specular * params.environment.x;
}
fn skyRadiance(direction: vec3f) -> vec3f {
  ${r?`return textureSampleLevel(backgroundMap, backgroundSampler,
    panoramaCoordinates(rotateEnvironmentDirection(direction)), 0.0).rgb;`:"return environmentColor(direction, 0.0);"}
}
fn environmentPdf(direction: vec3f, specularProbability: f32) -> f32 {
  let totals = importance[ENV_TOTAL].xz;
  if (max(totals.x, totals.y) <= 1e-10) { return ENV_PDF; }
  let longitude = fract(atan2(direction.z, direction.x) / (2.0*PI) + 0.5);
  let latitude = acos(clamp(direction.y, -1.0, 1.0)) / PI;
  let x = min(u32(longitude * f32(ENV_COLUMNS)), ENV_COLUMNS - 1u);
  let y = min(u32(latitude * f32(ENV_ROWS)), ENV_ROWS - 1u);
  let dTheta = PI / f32(ENV_ROWS);
  let solidAngle = (2.0*PI/f32(ENV_COLUMNS)) * (cos(f32(y)*dTheta)-cos(f32(y+1u)*dTheta));
  let densities = importance[y*ENV_COLUMNS+x].yw / max(totals*solidAngle, vec2f(1e-20));
  return mix(densities.y, densities.x, specularProbability);
}
fn diffuseEnvironmentRecovery() -> f32 {
  if (params.sky.z < 0.5 || params.sky.z > 1.5 || params.environmentEnergy.x <= 0.0) { return 0.0; }
  let totals = importance[ENV_TOTAL].xz;
  // Match the integrated diffuse energy stored in the .env spherical
  // polynomial. The prefiltered light lobe supplies only the missing flux.
  return clamp((params.environmentEnergy.x - totals.y) / max(totals.x - totals.y, 1e-8), 0.0, 1.0);
}
fn environmentSamplingProbability(specular: f32, diffuseRecovery: f32) -> f32 {
  if (params.sky.z < 0.5 || params.sky.z > 1.5) { return 1.0; }
  let totals = importance[ENV_TOTAL].xz;
  let diffuseSpecular = diffuseRecovery * totals.x / max(mix(totals.y, totals.x, diffuseRecovery), 1e-8);
  return mix(diffuseSpecular, 1.0, specular);
}
fn sampleEnvironment(seed: ptr<function, u32>, specularProbability: f32) -> vec3f {
  var channel = 0u;
  if (specularProbability < 1.0 && random(seed) >= specularProbability) { channel = 2u; }
  let total = importance[ENV_TOTAL][channel];
  if (total <= 1e-10) {
    let z=1.0-2.0*random(seed);let phi=2.0*PI*random(seed);let radius=sqrt(max(0.0,1.0-z*z));
    return vec3f(radius*cos(phi),z,radius*sin(phi));
  }
  let selectRow=random(seed)*total;
  var low=0u;var high=ENV_ROWS-1u;
  while(low<high){let mid=(low+high)/2u;if(importance[ENV_MARGINAL+mid][channel]<selectRow){low=mid+1u;}else{high=mid;}}
  let y=low;let rowSum=importance[ENV_MARGINAL+y][channel+1u];let selectColumn=random(seed)*rowSum;
  low=0u;high=ENV_COLUMNS-1u;
  while(low<high){let mid=(low+high)/2u;if(importance[y*ENV_COLUMNS+mid][channel]<selectColumn){low=mid+1u;}else{high=mid;}}
  let longitude=(f32(low)+random(seed))/f32(ENV_COLUMNS);
  let dTheta = PI / f32(ENV_ROWS);
  let cosine=mix(cos(f32(y)*dTheta),cos(f32(y+1u)*dTheta),random(seed));
  let sine=sqrt(max(0.0,1.0-cosine*cosine));let angle=(longitude-0.5)*2.0*PI;
  return vec3f(sine*cos(angle),cosine,sine*sin(angle));
}
fn surfaceAt(hit: Hit, outgoing: vec3f, primary: bool) -> Surface {
  let tri = triangleAt(hit.triangle); let m = materials[u32(tri.p.w)];
  var footprint = vec4f(0.0);
  if (primary && (any(m.maps >= vec4f(0.0)) || m.ambient.x >= 0.0)) {
    footprint = textureFootprint(tri, -outgoing, hit.distance);
  }
  let base = m.base.rgb * sampleMap(m.maps.x, tri, hit.bary, true, footprint).rgb * vertexColor(tri.vertexIds, hit.bary).rgb;
  let mr = sampleMap(m.maps.y, tri, hit.bary, false, footprint);
  let ambientFlags = u32(m.ambient.z);
  var occlusion = vec3f(1.0);
  if (m.ambient.x >= 0.0) {
    var ambient = mr.rgb;
    if (m.ambient.x != m.maps.y) { ambient = sampleMap(m.ambient.x, tri, hit.bary, false, footprint).rgb; }
    if ((ambientFlags & 1u) != 0u) { ambient = vec3f(ambient.r); }
    occlusion = mix(occlusion, ambient * textureInfo[u32(m.ambient.x)].flags.z, m.ambient.y);
  }
  if (m.maps.y >= 0.0 && (ambientFlags & 2u) != 0u) {
    occlusion = mix(occlusion, vec3f(mr.r), m.ambient.y);
  }
  occlusion = clamp(occlusion, vec3f(0.0), vec3f(1.0));
  var rough = m.surface.y; var metal = m.surface.x;
  if (m.maps.y >= 0.0) {
    if (m.channels.x > 0.5) { rough *= mr.a; } else if (m.channels.y > 0.5) { rough *= mr.g; }
    metal *= select(mr.r, mr.b, m.channels.z > 0.5);
  }
  var n = normalize(tri.n0.xyz * (1.0 - hit.bary.x - hit.bary.y) + tri.n1.xyz * hit.bary.x + tri.n2.xyz * hit.bary.y);
  if (dot(n, outgoing) < 0.0) { n = -n; }
  var face = normalize(cross(tri.e1.xyz, tri.e2.xyz));
  if (dot(face, outgoing) < 0.0) { face = -face; }
  if (m.maps.z >= 0.0) {
    let t0 = tangentAt(tri.vertexIds.x); let t1 = tangentAt(tri.vertexIds.y); let t2 = tangentAt(tri.vertexIds.z);
    let weights = vec3f(1.0 - hit.bary.x - hit.bary.y, hit.bary);
    var tangent = vec3f(0.0); var bitangent = vec3f(0.0);
    var normalSign = m.normal.zw;
    if (t0.w != 0.0 && t1.w != 0.0 && t2.w != 0.0) {
      tangent = t0.xyz * weights.x + t1.xyz * weights.y + t2.xyz * weights.z;
      tangent = normalize(tangent - n * dot(n, tangent));
      bitangent = cross(n, tangent) * select(-1.0, 1.0, dot(vec3f(t0.w, t1.w, t2.w), weights) >= 0.0);
      // The authored basis already encodes the UV/handedness convention.
      normalSign = vec2f(1.0);
    } else {
      let info = textureInfo[u32(m.maps.z)];
      let a = select(tri.uv01, tri.uvB01, info.u.w > 0.5);
      let b = select(tri.uv2.xy, tri.uvB2.xy, info.u.w > 0.5);
      let delta1 = a.zw - a.xy; let delta2 = b - a.xy;
      let uv1 = vec2f(dot(info.u.xy, delta1), dot(info.v.xy, delta1));
      let uv2 = vec2f(dot(info.u.xy, delta2), dot(info.v.xy, delta2));
      let determinant = uv1.x * uv2.y - uv1.y * uv2.x;
      if (abs(determinant) > 1e-8) {
        tangent = (tri.e1.xyz * uv2.y - tri.e2.xyz * uv1.y) / determinant;
        tangent = normalize(tangent - n * dot(n, tangent));
        let rawB = (tri.e2.xyz * uv1.x - tri.e1.xyz * uv2.x) / determinant;
        bitangent = cross(n, tangent) * select(-1.0, 1.0, dot(cross(n, tangent), rawB) > 0.0);
      }
    }
    if (dot(tangent, tangent) > 0.5) {
      var mapped = sampleMap(m.maps.z, tri, hit.bary, false, footprint).xyz * 2.0 - 1.0;
      mapped = normalize(vec3f(mapped.xy * m.normal.y * normalSign, mapped.z));
      let perturbed = normalize(tangent * mapped.x + bitangent * mapped.y + n * mapped.z);
      if (dot(perturbed, outgoing) > 0.01) { n = perturbed; }
    }
  }
  metal = clamp(metal, 0.0, 1.0);
  rough = clamp(rough, 0.04, 1.0);
  var energy = vec3f(1.0);
  ${a?`
  let lookup = textureSampleLevel(brdfMap, atlasSampler, vec2f(clamp(dot(n, outgoing), 0.0, 1.0), rough), 0.0);
  let directionalAlbedo = clamp(select(lookup.g, pow(lookup.g, 2.2) / max(lookup.a, 1e-6),
    params.geometryExtras.y != 0u), 0.05, 1.0);
  let f0 = clamp(mix(m.reflectance.rgb, base, metal), vec3f(0.0), vec3f(1.0));
  // Account for repeated reflection between microfacets that a single
  // GGX event misses. Use the same directional-albedo LUT as raster PBR.
  energy += m.lighting.w * f0 * (1.0 / directionalAlbedo - 1.0);
  `:""}
  return Surface(base, n, m.emission.rgb * sampleMap(m.maps.w, tri, hit.bary, true, footprint).rgb,
    metal, rough, m.surface.w, m.reflectance.rgb, m.reflectance.a, face, energy,
    occlusion, mix(vec3f(1.0), occlusion, m.ambient.w), m.lighting.xyz);
}
fn fresnel(cosine: f32, s: Surface) -> vec3f {
  let f0 = mix(s.dielectricF0, s.color, s.metal);
  let f90 = mix(vec3f(s.dielectricF90), vec3f(1.0), s.metal);
  return f0 + (f90 - f0) * pow(max(0.0, 1.0 - cosine), 5.0);
}
fn specularChance(s: Surface, wo: vec3f) -> f32 {
  let f = fresnel(max(dot(s.normal, wo), 0.0), s);
  let specular = dot(f * s.energyCompensation, vec3f(0.2126, 0.7152, 0.0722));
  let diffuse = (1.0 - s.metal) * dot(s.color * (1.0 - f), vec3f(0.2126, 0.7152, 0.0722));
  return clamp(specular / max(specular + diffuse, 1e-8), 0.05, 0.95);
}
fn evaluate(s: Surface, wo: vec3f, wi: vec3f) -> Bsdf {
  let noV = max(dot(s.normal, wo), 0.0); let noL = max(dot(s.normal, wi), 0.0);
  if (noV < 1e-6 || noL < 1e-6) { return Bsdf(vec3f(0.0), 0.0, vec3f(0.0)); }
  let h = normalize(wo + wi); let noH = max(dot(s.normal, h), 0.0); let voH = max(dot(wo, h), 1e-6);
  let a2 = pow(s.roughness, 4.0);
  let denominator = noH * noH * (a2 - 1.0) + 1.0;
  let distribution = a2 / max(PI * denominator * denominator, 1e-12);
  let gv = 2.0 * noV / (noV + sqrt(a2 + (1.0-a2) * noV * noV));
  let lambdaV = noL * sqrt(a2 + (1.0-a2) * noV * noV);
  let lambdaL = noV * sqrt(a2 + (1.0-a2) * noL * noL);
  let f = fresnel(voH, s);
  let diffuse = (1.0 - s.metal) * s.color * (1.0 - f) / PI;
  let specular = f * distribution * (0.5 / max(lambdaV + lambdaL, 1e-8)) * s.energyCompensation;
  // Visible-normal GGX PDF, matching sampleBsdf including its lobe mixture.
  let chance = specularChance(s, wo);
  return Bsdf(diffuse + specular, mix(noL / PI, distribution * gv / max(4.0 * noV, 1e-8), chance), specular);
}
fn localToWorld(v: vec3f, n: vec3f) -> vec3f {
  let axis = select(vec3f(0.0,0.0,1.0), vec3f(1.0,0.0,0.0), abs(n.z) > 0.99);
  let tangent = normalize(cross(axis, n));
  return tangent * v.x + cross(n, tangent) * v.y + n * v.z;
}
fn sampleBsdf(s: Surface, wo: vec3f, seed: ptr<function, u32>) -> vec3f {
  let r1 = random(seed); let r2 = random(seed); let phi = 2.0 * PI * r1;
  if (random(seed) < specularChance(s, wo)) {
    let axis = select(vec3f(0.0,0.0,1.0), vec3f(1.0,0.0,0.0), abs(s.normal.z) > 0.99);
    let tangent = normalize(cross(axis, s.normal)); let bitangent = cross(s.normal, tangent);
    let local = vec3f(dot(wo, tangent), dot(wo, bitangent), dot(wo, s.normal));
    let a = s.roughness * s.roughness;
    let v = normalize(vec3f(a * local.xy, local.z));
    let t1 = select(vec3f(1.0,0.0,0.0), normalize(vec3f(-v.y, v.x, 0.0) + vec3f(1e-20,0.0,0.0)), v.z < 0.99999);
    let t2 = cross(v, t1);
    let disk = sqrt(r2) * vec2f(cos(phi), sin(phi));
    let blend = 0.5 * (1.0 + v.z);
    let y = mix(sqrt(max(0.0, 1.0 - disk.x * disk.x)), disk.y, blend);
    let nh = disk.x * t1 + y * t2 + sqrt(max(0.0, 1.0 - disk.x * disk.x - y * y)) * v;
    let h = normalize(vec3f(a * nh.xy, max(nh.z, 1e-6)));
    return reflect(-wo, tangent * h.x + bitangent * h.y + s.normal * h.z);
  }
  let radius = sqrt(r2);
  return localToWorld(vec3f(radius*cos(phi), radius*sin(phi), sqrt(1.0-r2)), s.normal);
}
fn powerWeight(a: f32, b: f32) -> f32 { return a*a / max(a*a+b*b, 1e-20); }
fn environmentResponse(surface: Surface, bsdf: Bsdf, diffuseRecovery: f32) -> EnvironmentResponse {
  // AO preserves authored small creases on the diffuse environment response.
  // Traced bounce lighting and glossy reflections use their actual visibility.
  let diffuse = (bsdf.value - bsdf.specular) * surface.occlusion;
  return EnvironmentResponse((diffuse + bsdf.specular) * surface.lighting.x,
    (diffuse * diffuseRecovery + bsdf.specular / surface.energyCompensation) * surface.lighting.x);
}

fn emitted(surface: Surface) -> vec3f {
  return surface.emission + select(vec3f(0.0), surface.color, surface.unlit > 0.5);
}
fn lightPdf(index: u32, origin: vec3f, point: vec3f) -> f32 {
  if (params.lights.y < 0.5) { return 0.0; }
  var low = 0u; var high = u32(params.lights.y);
  while (low < high) {
    let mid = (low + high) / 2u;
    if (u32(textureInfo[u32(params.lights.x) + mid].u.z) < index) { low = mid + 1u; } else { high = mid; }
  }
  if (low >= u32(params.lights.y)) { return 0.0; }
  let entry = textureInfo[u32(params.lights.x) + low].u;
  if (u32(entry.z) != index) { return 0.0; }
  var previous = 0.0;
  if (low > 0u) { previous = textureInfo[u32(params.lights.x) + low - 1u].u.x; }
  let triangle = triangleAt(index); let delta = point - origin; let distance2 = dot(delta, delta);
  let cosine = abs(dot(normalize(cross(triangle.e1.xyz, triangle.e2.xyz)), normalize(-delta)));
  return (entry.x - previous) * distance2 / max(params.lights.z * entry.w * cosine, 1e-20);
}
fn sampleAreaLight(surface: Surface, wo: vec3f, point: vec3f, offset: vec3f, seed: ptr<function, u32>) -> vec3f {
  if (params.lights.y < 0.5) { return vec3f(0.0); }
  let value = random(seed) * params.lights.z;
  var low = 0u; var high = u32(params.lights.y) - 1u;
  while (low < high) {
    let mid = (low + high) / 2u;
    if (textureInfo[u32(params.lights.x) + mid].u.x <= value) { low = mid + 1u; } else { high = mid; }
  }
  let index = u32(textureInfo[u32(params.lights.x) + low].u.z); let triangle = triangleAt(index);
  let r = sqrt(random(seed)); let bary = vec2f(r * (1.0 - random(seed)), 0.0);
  let sampledPoint = triangle.p.xyz + triangle.e1.xyz * bary.x + triangle.e2.xyz * (r - bary.x);
  let delta = sampledPoint - point; let distance = length(delta);
  if (distance < params.sky.w * 4.0) { return vec3f(0.0); }
  let wi = delta / distance; let bsdf = evaluate(surface, wo, wi);
  if (bsdf.pdf <= 0.0) { return vec3f(0.0); }
  // Intersect the selected endpoint too: alpha masks and stochastic opacity
  // must agree with BSDF-hit emission, including partially covered emitters.
  let shadow = intersect(point + offset, wi, distance + params.sky.w * 4.0, seed, false);
  if (shadow.triangle != index) { return vec3f(0.0); }
  let pdf = lightPdf(index, point, sampledPoint);
  let emission = emitted(surfaceAt(Hit(distance, index, vec2f(bary.x, r - bary.x)), -wi, false));
  return bsdf.value * max(dot(surface.normal, wi), 0.0) * emission * powerWeight(pdf, bsdf.pdf) / max(pdf, 1e-20);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) invocation: vec3u, @builtin(workgroup_id) group: vec3u,
  @builtin(num_workgroups) groupCount: vec3u, @builtin(local_invocation_index) lane: u32) {
  var id = invocation + vec3u(0u, params.region.x * 8u, 0u);
  var budget = u32(params.sampling.x);
  if (params.sampling.w > 0.5) {
    let slot = ((group.y + params.region.x) * groupCount.x + group.x) * 64u + lane;
    if (slot >= u32(bitcast<f32>(statistics[4]))) { return; }
    let total = u32(params.size.x) * u32(params.size.y);
    let entry = statistics[12u + ((total + 255u) / 256u) * 8u + slot]; let index = entry & 0x7fffffffu;
    id = vec3u(index % u32(params.size.x), index / u32(params.size.x), 0u);
    budget = select(1u, u32(min(params.sampling.z, ceil(params.sampling.x * f32(total)
      / max(bitcast<f32>(statistics[4]), 1.0)))), (entry & 0x80000000u) != 0u);
  }
  if (id.x >= u32(params.size.x) || id.y >= u32(params.size.y)) { return; }
  var accumulated = vec4f(0.0); var moments = vec4f(0.0);
  if (params.size.z > 0.0) {
    accumulated = textureLoad(previous, vec2i(id.xy), 0);
    moments = textureLoad(previousMoments, vec2i(id.xy), 0);
  } else {
    // Stable guides, independent of sample jitter and batch boundaries. Only
    // trace this center ray once per accumulation to avoid moving filter edges.
    let uv = (vec2f(id.xy) + 0.5) / params.size.xy;
    let ndc = vec2f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0);
    let near4 = params.inverseVP * vec4f(ndc, 0.0, 1.0); let far4 = params.inverseVP * vec4f(ndc, 1.0, 1.0);
    let near = near4.xyz / near4.w; let far = far4.xyz / far4.w;
    let origin = select(params.camera.xyz, near, params.camera.w > 0.5); let direction = normalize(far - near);
    var guideSeed = id.x + id.y * u32(params.size.x);
    let hit = intersect(origin, direction, 1e30, &guideSeed, true);
    var g = vec4f(0.0); var feature = vec4f(0.0);
    if (hit.triangle != MISS) {
      let s = surfaceAt(hit, -direction, true);
      g = vec4f(s.normal, hit.distance); feature = vec4f(s.color * s.occlusion, s.roughness);
    }
    textureStore(guide, vec2i(id.xy), g); textureStore(features, vec2i(id.xy), feature);
  }
  budget = min(budget, u32(max(params.adaptive.w - moments.z, 0.0)));
  for (var sampleIndex = 0u; sampleIndex < budget; sampleIndex++) {
  let sampleNumber = moments.z;
  let pixel = id.x + id.y * u32(params.size.x);
  var scramble = pixel ^ 2166136261u;
  // Pixel offsets spread view-cell crossings across the image. The cell is
  // independent of sample number and batch boundaries, including adaptive paths.
  let cell = bitcast<u32>(i32(floor(params.sequence[pixel & 3u] + random(&scramble))));
  var seed = pixel ^ (u32(sampleNumber + 1.0) * 277803737u) ^ (cell * 2246822519u) ^ 2166136261u;
  // Importance-sample a tent over the native pixel. This keeps full edge
  // coverage while giving the pixel center more weight after texture filtering.
  // Retain the box footprint for reduced-resolution previews.
  var jitter = vec2f(random(&seed), random(&seed)) - 0.5;
  if (params.geometryExtras.w != 0u) {
    jitter = 0.5 * sign(jitter) * (1.0 - sqrt(1.0 - 2.0 * abs(jitter)));
  }
  let uv = (vec2f(id.xy) + 0.5 + jitter) / params.size.xy;
  let ndc = vec2f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0);
  let near4 = params.inverseVP * vec4f(ndc, 0.0, 1.0); let far4 = params.inverseVP * vec4f(ndc, 1.0, 1.0);
  let near = near4.xyz / near4.w; let far = far4.xyz / far4.w;
  var origin = select(params.camera.xyz, near, params.camera.w > 0.5);
  var direction = normalize(far - near); var throughput = vec3f(1.0); var radiance = vec3f(0.0);
  var previousPdf = 0.0; var previousPoint = origin; var alpha = 1.0;
  var previousEnvironmentBase = vec3f(1.0);
  var previousEnvironmentCorrection = vec3f(0.0);
  var previousEnvironmentProbability = 1.0;
  let diffuseRecovery = diffuseEnvironmentRecovery();
  for (var bounce = 0u; bounce <= u32(params.size.w); bounce++) {
    let hit = intersect(origin, direction, 1e30, &seed, bounce == 0u);
    if (hit.triangle == MISS) {
      if (bounce == 0u && params.sky.x < 0.5) { radiance = params.background.rgb; alpha = params.background.a; }
      else if (bounce == 0u) { radiance = skyRadiance(direction) * params.sky.y; }
      else {
        let color = lightingEnvironmentColor(direction);
        let base = color * params.environment.x;
        let specular = environmentRadiance(direction, color);
        radiance += throughput * (base * previousEnvironmentBase + (specular - base) * previousEnvironmentCorrection)
          * powerWeight(previousPdf, environmentPdf(direction, previousEnvironmentProbability));
      }
      break;
    }
    let surface = surfaceAt(hit, -direction, bounce == 0u);
    let point = origin + direction * hit.distance;
    let emissionWeight = select(powerWeight(previousPdf, lightPdf(hit.triangle, previousPoint, point)), 1.0, bounce == 0u);
    radiance += throughput * emitted(surface) * emissionWeight;
    if (surface.unlit > 0.5 || bounce == u32(params.size.w)) { break; }
    let wo = -direction;
    let offset = surface.faceNormal * params.sky.w * 2.0;
    // Match the raster hemispheric fill's direction and diffuse response.
    let fillWeight = dot(surface.normal, params.fillDirection.xyz) * 0.5 + 0.5;
    radiance += throughput * surface.color * (1.0 - surface.metal) * (1.0 - surface.dielectricF0)
      * mix(params.ground.rgb, params.fill.rgb, fillWeight) * surface.analyticalOcclusion * surface.lighting.y;
    radiance += throughput * sampleAreaLight(surface, wo, point, offset, &seed);
    if (params.sunColor.w > 0.5) {
      let wi = normalize(-params.sunDirection.xyz); let bsdf = evaluate(surface, wo, wi);
      if (bsdf.pdf > 0.0 && intersect(point+offset, wi, 1e30, &seed, false).triangle == MISS) {
        let lit = (bsdf.value - bsdf.specular) * surface.analyticalOcclusion + bsdf.specular * surface.lighting.z;
        radiance += throughput * lit * surface.lighting.y * max(dot(surface.normal, wi), 0.0) * params.sunColor.rgb;
      }
    }
    let environmentProbability = environmentSamplingProbability(specularChance(surface, wo), diffuseRecovery);
    let envDirection = sampleEnvironment(&seed, environmentProbability);
    let envPdf = environmentPdf(envDirection, environmentProbability);
    let envBsdf = evaluate(surface, wo, envDirection);
    if (envBsdf.pdf > 0.0 && intersect(point+offset, envDirection, 1e30, &seed, false).triangle == MISS) {
      let color = lightingEnvironmentColor(envDirection);
      let base = color * params.environment.x;
      let specular = environmentRadiance(envDirection, color);
      // The extra .env lobe is already reconstructed from prefiltered data.
      // Apply microfacet energy compensation to the base radiance; avoid
      // amplifying the same recovered lobe again on very rough metals.
      let response = environmentResponse(surface, envBsdf, diffuseRecovery);
      let reflected = base * response.base + (specular - base) * response.recovered;
      radiance += throughput * reflected * max(dot(surface.normal, envDirection), 0.0)
        * powerWeight(envPdf, envBsdf.pdf) / max(envPdf, 1e-20);
    }
    direction = sampleBsdf(surface, wo, &seed);
    let bsdf = evaluate(surface, wo, direction);
    if (bsdf.pdf < 1e-12) { break; }
    throughput *= bsdf.value * max(dot(surface.normal, direction), 0.0) / bsdf.pdf;
    let response = environmentResponse(surface, bsdf, diffuseRecovery);
    previousEnvironmentBase = response.base / max(bsdf.value, vec3f(1e-8));
    previousEnvironmentCorrection = response.recovered / max(bsdf.value, vec3f(1e-8));
    previousEnvironmentProbability = environmentProbability;
    previousPdf = bsdf.pdf; previousPoint = point; origin = point + offset;
    if (bounce >= 2u) {
      let survival = clamp(max(max(throughput.r, throughput.g), throughput.b), 0.05, 0.95);
      if (random(&seed) > survival) { break; } throughput /= survival;
    }
  }
  // Prevent invalid paths poisoning every subsequent sample. No radiance clamp.
  radiance = select(radiance, vec3f(0.0), any(radiance != radiance) || any(abs(radiance) > vec3f(1e20)));
  let oldAlpha = accumulated.a;
  accumulated += (vec4f(radiance, alpha) - accumulated) / (sampleNumber + 1.0);
  let l = clamp(dot(radiance, vec3f(0.2126, 0.7152, 0.0722)), -1e15, 1e15);
  let delta = l - moments.x; moments.x += delta / (sampleNumber + 1.0);
  moments.y += delta * (l - moments.x); moments.z += 1.0;
  moments.w += (alpha - oldAlpha) * (alpha - accumulated.a);
  }
  textureStore(outputImage, vec2i(id.xy), accumulated);
  textureStore(outputMoments, vec2i(id.xy), moments);
}`}function We(e){let t=de(e),r=t.slice(t.indexOf("struct Params"),t.indexOf("struct Triangle")),a=t.slice(t.indexOf("fn rotateEnvironmentDirection"),t.indexOf("fn skyRadiance"));return`${r}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(12) var<storage, read_write> importance: array<vec4f>;
${e==="none"?"":`@group(0) @binding(10) var environmentSampler: sampler;
@group(0) @binding(11) var environmentMap: texture_${e==="cube"?"cube":"2d"}<f32>;`}
const PI: f32 = 3.14159265359;
${xe}
${a}
fn environmentWeights(longitude: f32, cosine: f32) -> vec2f {
  let phi = (longitude - 0.5) * 2.0 * PI;
  let sine = sqrt(max(0.0, 1.0 - cosine * cosine));
  let direction = vec3f(sine * cos(phi), cosine, sine * sin(phi));
  let color = lightingEnvironmentColor(direction);
  let specular = max(environmentRadiance(direction, color), vec3f(0.0));
  let base = max(color * params.environment.x, vec3f(0.0));
  let luma = vec3f(0.2126, 0.7152, 0.0722);
  return vec2f(dot(specular, luma), dot(base, luma));
}
@compute @workgroup_size(1)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let y = id.x; if (y >= ENV_ROWS) { return; }
  let dTheta = PI / f32(ENV_ROWS);
  let upper = cos(f32(y)*dTheta); let lower = cos(f32(y+1u)*dTheta);
  let dLongitude = 1.0 / f32(ENV_COLUMNS);
  let solidAngle = 2.0 * PI * dLongitude * (upper - lower);
  var sum = vec2f(0.0);
  for (var x = 0u; x < ENV_COLUMNS; x++) {
    var weights: vec2f;
    if (params.sky.z > 1.5) {
      // Integrate narrow HDR sources across each cell. A single center
      // sample can miss the recovered sun even at the finer grid size.
      let left = (f32(x) + 0.25) * dLongitude; let right = (f32(x) + 0.75) * dLongitude;
      let top = mix(upper, lower, 0.25); let bottom = mix(upper, lower, 0.75);
      weights = 0.25 * (environmentWeights(left, top) + environmentWeights(right, top)
        + environmentWeights(left, bottom) + environmentWeights(right, bottom));
    } else {
      weights = environmentWeights((f32(x) + 0.5) * dLongitude, mix(upper, lower, 0.5));
    }
    let weight = (weights + 1e-6) * solidAngle;
    sum += weight; importance[y*ENV_COLUMNS+x] = vec4f(sum.x, weight.x, sum.y, weight.y);
  }
}`}var He=`
${xe}
@group(0) @binding(12) var<storage, read_write> importance: array<vec4f>;
@compute @workgroup_size(1)
fn main() {
  var sum=vec2f(0.0);
  for(var y=0u;y<ENV_ROWS;y++){
    let weight=importance[(y+1u)*ENV_COLUMNS-1u].xz;sum+=weight;
    importance[ENV_MARGINAL+y]=vec4f(sum.x,weight.x,sum.y,weight.y);
  }
  importance[ENV_TOTAL]=vec4f(sum.x,0.0,sum.y,0.0);
}`,je=`
attribute position: vec2f;
varying vUV: vec2f;
@vertex fn main(input: VertexInputs) -> FragmentInputs {
  vertexOutputs.position = vec4f(input.position, 0.0, 1.0);
  vertexOutputs.vUV = input.position * vec2f(0.5, -0.5) + vec2f(0.5);
}`,Ke=`
struct FilterParams { settings: vec4f };
@group(0) @binding(0) var<uniform> params: FilterParams;
@group(0) @binding(1) var source: texture_2d<f32>;
@group(0) @binding(2) var guide: texture_2d<f32>;
@group(0) @binding(3) var features: texture_2d<f32>;
@group(0) @binding(4) var moments: texture_2d<f32>;
@group(0) @binding(5) var destination: texture_storage_2d<rgba32float, write>;
fn luminance(c: vec3f) -> f32 { return dot(c, vec3f(0.2126, 0.7152, 0.0722)); }
fn varianceOfMean(m: vec4f) -> f32 { return max(m.y, 0.0) / max(m.z * (m.z - 1.0), 1.0); }
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(source); if (any(id.xy >= size)) { return; }
  let p = vec2i(id.xy); let center = textureLoad(source, p, 0);
  let g = textureLoad(guide, p, 0); let f = textureLoad(features, p, 0);
  let m = textureLoad(moments, p, 0);
  let glossy = select(0.0, 1.0 - smoothstep(0.15, 0.65, f.a), g.w > 0.0);
  let variance = varianceOfMean(m);
  let error = sqrt(variance);
  let rawCount = min(m.z, params.settings.x);
  let detailConfidence = smoothstep(16.0, 64.0, rawCount);
  let relativeError = error / max(abs(m.x), 0.04);
  let resolvedGloss = glossy * smoothstep(16.0, 96.0, rawCount)
    * (1.0 - smoothstep(0.025, 0.18, relativeError));
  // Variance responds to low-sample noise. The small luminance floor avoids
  // rejecting every neighbour when just one sample has zero variance.
  var phi = max(4.0 * error, 0.02 + abs(m.x) * 0.08);
  if (params.settings.x < 16.0) {
    // Reprojected samples can be correlated, particularly with stable noise in
    // slow camera motion. Their count alone cannot prove that the image is clean.
    // Keep a spatial variance floor until actual raw samples support the estimate;
    // dropping it at a history-count threshold causes a visible filter-strength pop.
    var sum = 0.0; var square = 0.0; var count = 0.0;
    for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) {
      let q = clamp(p+vec2i(x,y),vec2i(0),vec2i(size)-1); let ng = textureLoad(guide,q,0); let nf = textureLoad(features,q,0);
      if ((g.w>0.0)!=(ng.w>0.0) || (g.w>0.0 && (dot(g.xyz,ng.xyz)<0.9 || abs(g.w-ng.w)>g.w*0.03))
        || length(f.rgb-nf.rgb)>0.15) { continue; }
      let value = luminance(textureLoad(source,q,0).rgb); sum+=value; square+=value*value; count+=1.0;
    } }
    let mean = sum/max(count,1.0);
    phi = max(phi,3.0*sqrt(max(square/max(count,1.0)-mean*mean,0.0)) * (1.0-smoothstep(4.0,16.0,params.settings.x)));
  }
  // Keep converged highlight contrast even in the first one-pixel pass.
  phi = mix(phi, max(2.0 * error, 0.01 + abs(m.x) * 0.035), resolvedGloss);
  let step = i32(params.settings.y); var total = vec4f(0.0); var weights = 0.0;
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) {
    let q = clamp(p + vec2i(x,y) * step, vec2i(0), vec2i(size)-1);
    let other = textureLoad(source, q, 0); let og = textureLoad(guide, q, 0); let feature = textureLoad(features, q, 0);
    var weight = select(1.0, 2.0, x == 0) * select(1.0, 2.0, y == 0);
    if ((g.w > 0.0) != (og.w > 0.0)) { weight = 0.0; }
    if (g.w > 0.0 && og.w > 0.0) {
      weight *= pow(max(dot(g.xyz, og.xyz), 0.0), mix(64.0, 160.0, glossy))
        * exp(-abs(g.w-og.w) / max(g.w * 0.01 * f32(step), 1e-5))
        * exp(-length(f.rgb-feature.rgb) * 24.0 - abs(f.a-feature.a) * mix(8.0, 32.0, glossy));
      if (detailConfidence > 0.0) {
        // Compare the accumulated signal at every scale, so later passes cannot
        // erase an edge softened in an earlier pass. Allow the measured noise.
        let neighbor = textureLoad(moments, q, 0);
        let confidence = min(detailConfidence, smoothstep(16.0, 64.0, neighbor.z));
        let noise = 2.0 * sqrt(variance + varianceOfMean(neighbor));
        let contrast = max(abs(m.x - neighbor.x) - noise, 0.0);
        let tolerance = 0.003 + 0.022 * max(abs(m.x), abs(neighbor.x));
        weight *= exp(-confidence * contrast / tolerance);
      }
    }
    weight *= exp(-abs(luminance(center.rgb)-luminance(other.rgb)) / max(phi, 1e-6))
      * exp(-abs(center.a-other.a) * 32.0);
    total += other * weight; weights += weight;
  } }
  // Fade the widest low-spp pass before it is skipped at 16 actual spp.
  let glossyProtection = glossy * smoothstep(8.0, 64.0, rawCount);
  // As rough surfaces converge, fade the residual smoothing of subtle
  // texture contrast. Leave the filter active in high-variance regions.
  let stable = smoothstep(64.0, 512.0, rawCount) * (1.0 - smoothstep(0.015, 0.055, relativeError));
  let strength = select(1.0,1.0-smoothstep(4.0,16.0,params.settings.x),step == 8)
    * (1.0 - glossyProtection * smoothstep(1.0, 4.0, f32(step)))
    * (1.0 - max(0.96 * resolvedGloss, 0.90 * stable));
  textureStore(destination, p, mix(center,total / max(weights, 1e-8),strength));
}`,Xe=`
varying vUV: vec2f;
var imageSampler: sampler;
var image: texture_2d<f32>;
uniform settings: vec4f;
uniform tone: vec4f;
fn fetch(p: vec2i) -> vec4f {
  return textureLoad(image, clamp(p, vec2i(0), vec2i(textureDimensions(image))-vec2i(1)), 0);
}
fn aces(color: vec3f) -> vec3f {
  let inputMatrix = mat3x3f(vec3f(0.59719,0.07600,0.02840), vec3f(0.35458,0.90834,0.13383), vec3f(0.04823,0.01566,0.83777));
  let outputMatrix = mat3x3f(vec3f(1.60475,-0.10208,-0.00327), vec3f(-0.53108,1.10813,-0.07276), vec3f(-0.07367,-0.00605,1.07602));
  let v = inputMatrix * color;
  return clamp(outputMatrix * ((v * (v + 0.0245786) - 0.000090537)
    / (v * (0.983729 * v + 0.4329510) + 0.238081)), vec3f(0.0), vec3f(1.0));
}
fn pbrNeutral(color: vec3f) -> vec3f {
  let low = min(color.r, min(color.g, color.b));
  var result = color - select(0.04, low - 6.25 * low * low, low < 0.08);
  let peak = max(result.r, max(result.g, result.b));
  if (peak < 0.76) { return result; }
  let newPeak = 1.0 - 0.0576 / (peak + 0.24 - 0.76);
  result *= newPeak / peak;
  return mix(result, vec3f(newPeak), 1.0 - 1.0 / (0.15 * (peak - newPeak) + 1.0));
}
fn displayColor(color: vec4f) -> vec3f {
  var rgb = max(color.rgb * uniforms.settings.z, vec3f(0.0));
  if (uniforms.settings.w > 2.5) { rgb = pbrNeutral(rgb); }
  else if (uniforms.settings.w > 1.5) { rgb = aces(rgb); }
  else if (uniforms.settings.w > 0.5) { rgb = 1.0 - exp2(-1.590579 * rgb); }
  rgb = clamp(pow(max(rgb, vec3f(0.0)), vec3f(1.0/2.2)), vec3f(0.0), vec3f(1.0));
  if (uniforms.tone.x < 1.0) { rgb = mix(vec3f(0.5), rgb, uniforms.tone.x); }
  else {
    rgb = mix(rgb, rgb * rgb * (3.0 - 2.0 * rgb), uniforms.tone.x - 1.0);
  }
  return max(rgb,vec3f(0.0));
}
@fragment fn main(input: FragmentInputs) -> FragmentOutputs {
  let size = vec2f(textureDimensions(image));
  let point = input.vUV * size - 0.5;
  let pixel = vec2i(floor(point)); let fraction = fract(point);
  let color = mix(mix(fetch(pixel), fetch(pixel+vec2i(1,0)), fraction.x),
    mix(fetch(pixel+vec2i(0,1)), fetch(pixel+vec2i(1,1)), fraction.x), fraction.y);
  var rgb = displayColor(color);
  // The raster pipeline's four-neighbor sharpen runs in display space. Fade
  // it in after the noisy preview, without modifying accumulation or history.
  let amount = uniforms.tone.y * smoothstep(16.0, 128.0, uniforms.settings.x);
  if (amount > 0.0 && color.a > 0.0) {
    let p = vec2i(round(point));
    let left = fetch(p-vec2i(1,0)); let right = fetch(p+vec2i(1,0));
    let up = fetch(p-vec2i(0,1)); let down = fetch(p+vec2i(0,1));
    let coverage = min(min(left.a, right.a), min(up.a, down.a));
    let neighbors = displayColor(left) + displayColor(right) + displayColor(up) + displayColor(down);
    rgb = max(rgb + (4.0 * rgb - neighbors) * (amount * coverage), vec3f(0.0));
  }
  fragmentOutputs.color = vec4f(rgb, color.a);
}`,Se={enabled:!1,paused:!1,gpuBudgetMs:8,idleDelayMs:0,maxSamples:512,maxSeconds:30,renderScale:1,maxBounces:4,maxSamplesPerBatch:16,denoise:!0,temporalDenoise:!0,adaptiveSampling:!1,adaptiveMinSamples:32,adaptiveThreshold:.03};function Ye(e,t){let r={...e};for(let a of["enabled","paused","denoise","temporalDenoise","adaptiveSampling"])if(t[a]!==void 0){if(typeof t[a]!="boolean")throw TypeError(`${a} must be a boolean.`);r[a]=t[a]}for(let[a,i,s,o]of[["gpuBudgetMs",0,16,!1],["idleDelayMs",0,1e4,!1],["maxSamples",1,16384,!0],["maxSeconds",0,3600,!1],["renderScale",.1,1,!1],["maxBounces",1,8,!0],["maxSamplesPerBatch",1,32,!0],["adaptiveMinSamples",4,16384,!0],["adaptiveThreshold",.001,1,!1]])if(t[a]!==void 0){let c=t[a];if(!Number.isFinite(c)||c<i||c>s||o&&!Number.isInteger(c))throw RangeError(`${a} must be ${o?"an integer ":""}between ${i} and ${s}.`);r[a]=c}return r}var Ze=`
fn pixelNoisy(p: vec2i, size: vec2u, moments: texture_2d<f32>) -> bool {
  // A small spatial dilation protects boundaries and isolated low-variance
  // pixels beside a noisy region. Never classify from the denoised image.
  for (var i = 0; i < 5; i++) {
    var delta = vec2i(0);
    if (i == 1) { delta.x = -1; } if (i == 2) { delta.x = 1; }
    if (i == 3) { delta.y = -1; } if (i == 4) { delta.y = 1; }
    let q = clamp(p + delta, vec2i(0), vec2i(size) - 1);
    let m = textureLoad(moments, q, 0); let n = m.z;
    if (n < params.adaptive.y) { return true; }
    let denominator = max(n * (n - 1.0), 1.0);
    let error = 1.96 * sqrt(max(m.y, 0.0) / denominator);
    let alphaError = 1.96 * sqrt(max(m.w, 0.0) / denominator);
    if (error > params.adaptive.z * max(abs(m.x), 0.05) || alphaError > params.adaptive.z) { return true; }
  }
  return false;
}
fn probePixel(index: u32, round: u32) -> bool {
  let hash = index * 747796405u + 2891336453u;
  return ((round + (hash ^ (hash >> 16u))) & 15u) == 0u;
}
`;function Je(e){return`${e}
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var moments: texture_2d<f32>;
@group(0) @binding(3) var<storage, read_write> statistics: array<atomic<u32>>;
${Ze}
var<workgroup> sums: array<vec4f, 64>;
var<workgroup> counts: array<vec2f, 64>;
@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) lane: u32) {
  let size = vec2u(params.size.xy); let total = size.x * size.y;
  let queueStart = 12u + ((total + 255u) / 256u) * 8u;
  var sum = vec4f(0.0, params.adaptive.w + 1.0, 0.0, 0.0); var count = vec2f(0.0);
  for (var i = 0u; i < 4u; i++) {
    let index = group.x * 256u + lane + i * 64u;
    if (index >= total) { continue; }
    let p = vec2i(i32(index % size.x), i32(index / size.x));
    let m = textureLoad(moments, p, 0); let noisy = pixelNoisy(p, size, moments);
    sum.x += m.z; sum.y = min(sum.y, m.z); sum.z = max(sum.z, m.z);
    if (noisy && m.z < params.adaptive.w) { sum.w += 1.0; }
    if (!noisy) { count.y += 1.0; }
    if (m.z < params.adaptive.w && (noisy || probePixel(index, u32(params.sampling.y) + 1u))) {
      count.x += 1.0;
      let slot = atomicAdd(&statistics[11], 1u);
      atomicStore(&statistics[queueStart + slot], index | select(0u, 0x80000000u, noisy));
    }
  }
  sums[lane] = sum; counts[lane] = count; workgroupBarrier();
  for (var stride = 32u; stride > 0u; stride /= 2u) {
    if (lane < stride) {
      let other = sums[lane + stride]; let value = sums[lane];
      sums[lane] = vec4f(value.x + other.x, min(value.y, other.y), max(value.z, other.z), value.w + other.w);
      counts[lane] += counts[lane + stride];
    }
    workgroupBarrier();
  }
  if (lane == 0u) {
    for (var i = 0u; i < 4u; i++) { atomicStore(&statistics[12u + group.x * 8u + i], bitcast<u32>(sums[0][i])); }
    atomicStore(&statistics[16u + group.x * 8u], bitcast<u32>(counts[0].x));
    atomicStore(&statistics[17u + group.x * 8u], bitcast<u32>(counts[0].y));
  }
}`}var Qe=`
struct ReduceParams { groups: vec4u };
@group(0) @binding(0) var<storage, read_write> statistics: array<atomic<u32>>;
@group(0) @binding(1) var<uniform> params: ReduceParams;
var<workgroup> sums: array<vec4f, 64>;
var<workgroup> counts: array<vec4f, 64>;
@compute @workgroup_size(64)
fn main(@builtin(local_invocation_index) lane: u32) {
  var sum = vec4f(0.0, 1e30, 0.0, 0.0); var count = vec4f(0.0);
  for (var i = lane; i < params.groups.x; i += 64u) {
    let p = 12u + i * 8u;
    let value = vec4f(bitcast<f32>(atomicLoad(&statistics[p])), bitcast<f32>(atomicLoad(&statistics[p + 1u])),
      bitcast<f32>(atomicLoad(&statistics[p + 2u])), bitcast<f32>(atomicLoad(&statistics[p + 3u])));
    sum.x += value.x; sum.y = min(sum.y, value.y);
    sum.z = max(sum.z, value.z); sum.w += value.w;
    count.x += bitcast<f32>(atomicLoad(&statistics[p + 4u])); count.y += bitcast<f32>(atomicLoad(&statistics[p + 5u]));
  }
  sums[lane] = sum; counts[lane] = count; workgroupBarrier();
  for (var stride = 32u; stride > 0u; stride /= 2u) {
    if (lane < stride) {
      let a = sums[lane]; let b = sums[lane + stride];
      sums[lane] = vec4f(a.x + b.x, min(a.y, b.y), max(a.z, b.z), a.w + b.w);
      counts[lane] += counts[lane + stride];
    }
    workgroupBarrier();
  }
  if (lane != 0u) { return; }
  sum = sums[0]; count = counts[0];
  if (sum.w == 0.0) { count.x = 0.0; }
  for (var i = 0u; i < 4u; i++) { atomicStore(&statistics[i], bitcast<u32>(sum[i])); atomicStore(&statistics[4u + i], bitcast<u32>(count[i])); }
  let groups = (atomicLoad(&statistics[11]) + 63u) / 64u;
  // Two-dimensional indirect dispatch also covers a full 2048x2048 image on
  // devices with the standard 65535 workgroups-per-dimension limit.
  atomicStore(&statistics[8], min(groups, 32768u));
  atomicStore(&statistics[9], max(1u, (groups + 32767u) / 32768u)); atomicStore(&statistics[10], 1u);
  atomicStore(&statistics[11], 0u);
}`,et=`
@group(0) @binding(0) var image: texture_2d<f32>;
@group(0) @binding(1) var moments: texture_2d<f32>;
@group(0) @binding(2) var outputImage: texture_storage_2d<rgba32float, write>;
@group(0) @binding(3) var outputMoments: texture_storage_2d<rgba32float, write>;
@compute @workgroup_size(8,8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (any(id.xy >= textureDimensions(image))) { return; }
  textureStore(outputImage, vec2i(id.xy), textureLoad(image, vec2i(id.xy), 0));
  textureStore(outputMoments, vec2i(id.xy), textureLoad(moments, vec2i(id.xy), 0));
}`,{GPUTextureUsage:ge}=globalThis;function Ae(e){return e.getInternalTexture()?._hardwareTexture?.underlyingResource??null}function tt(e){if(!e.copies.length)return;let t=[];for(let{texture:r,baseMip:a}of e.copies){let i=Ae(r),s=e.size>>a;if(!i||!(i.usage&ge.COPY_SRC)||i.format!=="rgba8unorm"&&i.format!=="rgba8unorm-srgb"||i.dimension!=="2d"||i.depthOrArrayLayers!==1||i.sampleCount!==1||i.width!==s||i.height!==s||i.mipLevelCount!==Math.floor(Math.log2(s))+1)return;t.push(i)}return t}var it=class{engine;array;linear;srgb;constructor(e,t,r){this.engine=e,this.array=e._device.createTexture({label:"yz-pt-material-mips",size:[t,t,r],mipLevelCount:Math.floor(Math.log2(t))+1,format:"rgba8unorm",viewFormats:["rgba8unorm-srgb"],usage:ge.TEXTURE_BINDING|ge.COPY_DST}),this.linear=this.view("rgba8unorm"),this.srgb=this.view("rgba8unorm-srgb")}view(e){let t=this.engine.wrapWebGPUTexture(this.array);return t._hardwareTexture.createView({dimension:"2d-array",format:e}),t.is2DArray=!0,t.depth=this.array.depthOrArrayLayers,t}update(e){this.engine.flushFramebuffer();let t=this.engine._device.createCommandEncoder({label:"yz-pt-reuse-material-mips"});for(let[r,a]of e.entries()){if(a.done)continue;let i=Ae(a.texture);for(let s=0;s<i.mipLevelCount;s++){let o=Math.max(1,i.width>>s);t.copyTextureToTexture({texture:i,mipLevel:s},{texture:this.array,mipLevel:s+a.baseMip,origin:[0,0,r]},[o,o,1])}a.done=!0}this.engine._device.queue.submit([t.finish()])}dispose(){for(let e of[this.linear,this.srgb])e._hardwareTexture?.reset(),e.dispose();this.array.destroy()}};function ve(e){let t=(r,a,i)=>Math.max(0,r*.2126+a*.7152+i*.0722);return Array.from({length:e.length/36},(r,a)=>{let i=a*36;return t(e[i+8],e[i+9],e[i+10])+(e[i+7]>.5?t(e[i],e[i+1],e[i+2]):0)})}function rt(e,t,r){let a=ve(t),i=[],s=0;if(!a.some(c=>c>0))return{textureInfo:r,offset:r.length/12,count:0,power:0};for(let c=0;c<e.triangles.length/4;c++){let h=c*4,l=a[e.triangles[h+3]];if(!(l>0))continue;let m=e.triangles[h]*8,n=e.triangles[h+1]*8,g=e.triangles[h+2]*8,f=e.vertices,y=f[n]-f[m],d=f[n+1]-f[m+1],p=f[n+2]-f[m+2],z=f[g]-f[m],T=f[g+1]-f[m+1],u=f[g+2]-f[m+2],C=.5*Math.hypot(d*u-p*T,p*z-y*u,y*T-d*z),v=C*l;if(!(!(v>0)||!Number.isFinite(v))){if(s+=v,!Number.isFinite(Math.fround(s)))throw Error("Emissive light power exceeds Float32 capacity.");i.push(s,v,c,C,0,0,0,0,0,0,0,0)}}let o=new Float32Array(r.length+i.length);return o.set(r),o.set(i,r.length),{textureInfo:o,offset:r.length/12,count:i.length/12,power:Math.fround(s)}}var at=`
struct Params {
  inverseVP: mat4x4f, previousVP: mat4x4f, previousInverseVP: mat4x4f,
  camera: vec4f, previousCamera: vec4f, settings: vec4f
};
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var current: texture_2d<f32>;
@group(0) @binding(2) var moments: texture_2d<f32>;
@group(0) @binding(3) var previousRaw: texture_2d<f32>;
@group(0) @binding(4) var previousMoments: texture_2d<f32>;
@group(0) @binding(5) var guide: texture_2d<f32>;
@group(0) @binding(6) var features: texture_2d<f32>;
@group(0) @binding(7) var history: texture_2d<f32>;
@group(0) @binding(8) var historyMoments: texture_2d<f32>;
@group(0) @binding(9) var historyGuide: texture_2d<f32>;
@group(0) @binding(10) var historyFeatures: texture_2d<f32>;
@group(0) @binding(11) var destination: texture_storage_2d<rgba32float, write>;
@group(0) @binding(12) var destinationMoments: texture_storage_2d<rgba32float, write>;
fn luminance(c: vec3f) -> f32 { return dot(c, vec3f(0.2126, 0.7152, 0.0722)); }
fn worldPoint(pixel: vec2f, distance: f32, inverse: mat4x4f, camera: vec4f, size: vec2f) -> vec3f {
  let ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);
  let n = inverse * vec4f(ndc, 0.0, 1.0); let f = inverse * vec4f(ndc, 1.0, 1.0);
  let near = n.xyz / n.w; let direction = normalize(f.xyz / f.w - near);
  return select(camera.xyz, near, camera.w > 0.5) + direction * distance;
}
@compute @workgroup_size(8,8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(current); if (any(id.xy >= size)) { return; }
  let p = vec2i(id.xy); let color = textureLoad(current, p, 0); let m = textureLoad(moments, p, 0);
  let g = textureLoad(guide, p, 0); let feature = textureLoad(features, p, 0);
  var result = color; var stats = m;
  if (params.settings.x > 0.5 && g.w > 0.0 && m.z < 64.0) {
    let world = worldPoint(vec2f(id.xy) + 0.5, g.w, params.inverseVP, params.camera, vec2f(size));
    let clip = params.previousVP * vec4f(world, 1.0);
    if (clip.w > 0.0 && clip.z >= 0.0 && clip.z <= clip.w) {
      let uv = vec2f(clip.x / clip.w * 0.5 + 0.5, 0.5 - clip.y / clip.w * 0.5);
      let point = uv * vec2f(size) - 0.5; let base = vec2i(floor(point)); let fraction = fract(point);
      var historical = vec4f(0.0); var historicalStats = vec3f(0.0); var weights = 0.0;
      let outgoing = normalize(params.camera.xyz - world); let oldOutgoing = normalize(params.previousCamera.xyz - world);
      var viewMatch = dot(outgoing, oldOutgoing);
      if (params.camera.w > 0.5) {
        let a = worldPoint(vec2f(id.xy)+0.5,0.0,params.inverseVP,params.camera,vec2f(size));
        let b = worldPoint(vec2f(id.xy)+0.5,1.0,params.inverseVP,params.camera,vec2f(size));
        let c = worldPoint(point+0.5,0.0,params.previousInverseVP,params.previousCamera,vec2f(size));
        let d = worldPoint(point+0.5,1.0,params.previousInverseVP,params.previousCamera,vec2f(size));
        viewMatch = dot(normalize(b-a),normalize(d-c));
      }
      for (var y = 0; y < 2; y++) { for (var x = 0; x < 2; x++) {
        let q = base + vec2i(x,y); if (any(q < vec2i(0)) || any(q >= vec2i(size))) { continue; }
        let oldGuide = textureLoad(historyGuide, q, 0); let oldFeature = textureLoad(historyFeatures, q, 0);
        let oldStats = textureLoad(historyMoments, q, 0); let oldColor = textureLoad(history, q, 0);
        if (oldGuide.w <= 0.0 || oldStats.z < 1.0 || dot(g.xyz, oldGuide.xyz) < 0.95
          || length(feature.rgb - oldFeature.rgb) > 0.12 * max(length(feature.rgb), 0.2)
          || abs(feature.a - oldFeature.a) > 0.08 || abs(color.a - oldColor.a) > 0.2) { continue; }
        let oldWorld = worldPoint(vec2f(q) + 0.5, oldGuide.w, params.previousInverseVP, params.previousCamera, vec2f(size));
        let delta = world - oldWorld;
        let tolerance = max(params.settings.w * 8.0, g.w * 0.004);
        if (abs(dot(delta, g.xyz)) > tolerance || length(delta) > tolerance + g.w * 8.0 / f32(min(size.x,size.y))) { continue; }
        let weight = select(1.0-fraction.x, fraction.x, x == 1) * select(1.0-fraction.y, fraction.y, y == 1);
        historical += oldColor * weight; historicalStats += oldStats.xyz * weight; weights += weight;
      } }
      if (weights > 0.05 && viewMatch > mix(0.9995, 0.94, feature.a * feature.a)) {
        historical /= weights; historicalStats /= weights;
        // A one-spp neighbourhood is not a reliable brightness bound: clipping
        // valid history to it pumps highlights on/off. Introduce the clamp as
        // actual current samples establish a less noisy neighbourhood instead.
        var mean = 0.0; var square = 0.0; var neighbours = 0.0;
        for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) {
          let q = clamp(p + vec2i(x,y), vec2i(0), vec2i(size)-1); let ng = textureLoad(guide,q,0);
          if (dot(g.xyz,ng.xyz) < 0.8 || abs(ng.w-g.w) > max(g.w*0.05,params.settings.w*8.0)) { continue; }
          let l = luminance(textureLoad(current,q,0).rgb); mean += l; square += l*l; neighbours += 1.0;
        } }
        mean /= max(neighbours,1.0);
        let sigma = sqrt(max(square / max(neighbours,1.0) - mean*mean,0.0));
        let oldLuminance = luminance(historical.rgb);
        let clipped = mix(oldLuminance,
          clamp(oldLuminance, max(0.0, mean-3.0*sigma-0.05), mean+3.0*sigma+max(0.05,mean*0.2)),
          smoothstep(1.0,8.0,m.z));
        historical = vec4f(historical.rgb * clipped / max(oldLuminance,1e-10), historical.a);
        // Remove the preceding raw batch before combining: consecutive static
        // frames share raw samples and must never count those samples twice.
        var incoming = color; var n = m.z; var incomingM2 = m.y;
        if (params.settings.y > 0.5) {
          let oldM = textureLoad(previousMoments,p,0); let oldRaw = textureLoad(previousRaw,p,0);
          n = max(0.0,m.z-oldM.z);
          if (n > 0.0) {
            incoming = (color*m.z-oldRaw*oldM.z)/n;
            let difference = luminance(incoming.rgb)-oldM.x;
            incomingM2 = max(0.0,m.y-oldM.y-difference*difference*oldM.z*n/max(m.z,1.0));
          }
        }
        // Longer history stabilizes slow motion, including glossy surfaces.
        // Limit its angular span as motion accelerates so highlights can respond.
        let roughness2 = feature.a*feature.a;
        let angle = sqrt(max(0.0,2.0*(1.0-viewMatch)));
        let cap = min(mix(8.0,24.0,roughness2),mix(0.025,0.2,roughness2)/max(angle,1e-5));
        let oldN = min(historicalStats.z,cap);
        let oldM2 = historicalStats.y * oldN / max(historicalStats.z,1.0);
        let total = oldN + n;
        result = historical;
        if (n > 0.0) { result += (incoming-historical) * (n / total); }
        let delta = luminance(incoming.rgb)-clipped;
        stats = vec4f(luminance(result.rgb),oldM2+incomingM2+delta*delta*oldN*n/max(total,1.0),total,0.0);
        // Static views transition completely to fresh raw accumulation by 64 spp.
        let fresh = smoothstep(16.0,64.0,m.z);
        result = mix(result,color,fresh); stats = mix(stats,m,fresh);
      }
    }
  }
  textureStore(destination,p,result); textureStore(destinationMoments,p,stats);
}`,st=`
@group(0) @binding(0) var guide: texture_2d<f32>;
@group(0) @binding(1) var features: texture_2d<f32>;
@group(0) @binding(2) var historyGuide: texture_storage_2d<rgba16float, write>;
@group(0) @binding(3) var historyFeatures: texture_storage_2d<rgba16float, write>;
@compute @workgroup_size(8,8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (any(id.xy >= textureDimensions(guide))) { return; }
  textureStore(historyGuide,vec2i(id.xy),textureLoad(guide,vec2i(id.xy),0));
  textureStore(historyFeatures,vec2i(id.xy),textureLoad(features,vec2i(id.xy),0));
}`,nt=class{scene;history;moments;guide;features;shader;copier;uniform;front=0;valid=!1;version=-1;previousVP=ce.Identity();previousInverseVP=ce.Identity();previousCamera=[0,0,0,0];previousDirection=new $;previousReset=-1;constructor(e,t){this.scene=e;let r=e.getEngine();this.uniform=new me(r);for(let i of["inverseVP","previousVP","previousInverseVP"])this.uniform.addUniform(i,16);for(let i of["camera","previousCamera","settings"])this.uniform.addUniform(i,4);this.uniform.create();let a=["params","current","moments","previousRaw","previousMoments","guide","features","history","historyMoments","historyGuide","historyFeatures","destination","destinationMoments"];this.shader=new ee("yz-pt-temporal",r,{computeSource:at},{bindingsMapping:Object.fromEntries(a.map((i,s)=>[i,{group:0,binding:s}]))}),this.copier=new ee("yz-pt-temporal-guides",r,{computeSource:st},{bindingsMapping:Object.fromEntries(["guide","features","historyGuide","historyFeatures"].map((i,s)=>[i,{group:0,binding:s}]))}),this.shader.onError=(i,s)=>t(s),this.copier.onError=(i,s)=>t(s),this.shader.setUniformBuffer("params",this.uniform)}invalidate(){this.valid=!1,this.version=-1}resolve(e,t,r,a,i,s,o,c,h){if(o===this.version&&this.history&&this.moments)return{image:this.history[this.front],moments:this.moments[this.front]};let{width:l,height:m}=e.getSize();if(!this.history||this.history[0].getSize().width!==l||this.history[0].getSize().height!==m){this.releaseImages();let C=(v,b=!1)=>{let x=ue.CreateRGBAStorageTexture(null,l,m,this.scene,!1,!1,j.NEAREST_SAMPLINGMODE,b?Q.TEXTURETYPE_HALF_FLOAT:Q.TEXTURETYPE_FLOAT);return x.name=v,x};this.history=[C("yz-pt-temporal-history-0"),C("yz-pt-temporal-history-1")],this.moments=[C("yz-pt-temporal-moments-0"),C("yz-pt-temporal-moments-1")],this.guide=C("yz-pt-temporal-guide",!0),this.features=C("yz-pt-temporal-features",!0)}let n=this.scene.activeCamera,g=this.scene.getTransformMatrix(),f=ce.Invert(g),y=$.TransformCoordinates(new $(0,0,0),f),d=$.TransformCoordinates(new $(0,0,1),f).subtract(y).normalize(),p=n.globalPosition,z=$.Distance(p,$.FromArray(this.previousCamera)),T=c!==this.previousReset||o===this.version+1,u=this.valid&&T&&n.mode===this.previousCamera[3]&&$.Dot(d,this.previousDirection)>.9&&z<Math.max(h*2e4,n.minZ*10);this.uniform.updateMatrix("inverseVP",f),this.uniform.updateMatrix("previousVP",this.previousVP),this.uniform.updateMatrix("previousInverseVP",this.previousInverseVP),this.uniform.updateFloat4("camera",p.x,p.y,p.z,n.mode),this.uniform.updateFloat4("previousCamera",...this.previousCamera),this.uniform.updateFloat4("settings",+u,+(c===this.previousReset),0,h),this.uniform.update();for(let[C,v]of Object.entries({current:e,moments:t,previousRaw:r,previousMoments:a,guide:i,features:s,history:this.history[this.front],historyMoments:this.moments[this.front],historyGuide:this.guide,historyFeatures:this.features}))this.shader.setTexture(C,v,!1);if(this.shader.setStorageTexture("destination",this.history[1-this.front]),this.shader.setStorageTexture("destinationMoments",this.moments[1-this.front]),this.copier.setTexture("guide",i,!1),this.copier.setTexture("features",s,!1),this.copier.setStorageTexture("historyGuide",this.guide),this.copier.setStorageTexture("historyFeatures",this.features),!(!this.shader.isReady()||!this.copier.isReady())&&this.shader.dispatch(Math.ceil(l/8),Math.ceil(m/8))&&this.copier.dispatch(Math.ceil(l/8),Math.ceil(m/8)))return this.front=1-this.front,this.version=o,this.valid=!0,this.previousReset=c,this.previousVP.copyFrom(g),this.previousInverseVP.copyFrom(f),this.previousDirection.copyFrom(d),this.previousCamera=[p.x,p.y,p.z,n.mode],{image:this.history[this.front],moments:this.moments[this.front]}}releaseImages(){this.history?.forEach(e=>e.dispose()),this.moments?.forEach(e=>e.dispose()),this.guide?.dispose(),this.features?.dispose(),this.history=void 0,this.moments=void 0,this.guide=void 0,this.features=void 0,this.invalidate()}dispose(){this.releaseImages(),this.uniform.dispose()}},ot=class{scene;inputs;options={...Se};state;engine;renderer;presenter;uniform;tracer;tracerKind="";sharpenIntensity=0;importance;importanceRows;importanceMarginal;importanceDirty=!0;gpu;worker;pendingBuild;workerUnavailable=!1;images;guide;features;moments;filtered;filters=[];filteredSamples=0;filteredFront=0;temporal;temporalPending=!1;imageVersion=0;historySceneKey="";batchSize=1;groupRow=0;rowsPerDispatch=1/0;nextBatchAt=0;nextFilterAt=0;hostBusyUntil=0;nextHostBatchAt=0;pauseStart;interactionEvents;passSamples=0;iteration=0;adaptiveFinished=!1;statistics;summary;summaryReduce;summaryUniform;copyHistory;statisticsPending=!1;statisticsIteration=0;geometryKey="";materialKey="";viewKey="";builtGeometryKey="";builtMaterialKey="";environmentKey="";forceTextureCopy=!0;imageSamples=0;firstImageReady=!1;imageMeshes=[];startedAt=0;front=0;disposed=!1;inFlight=!1;flightGeneration=0;flightEndObserver;lostObserver;restoredObserver;constructor(e,t){this.scene=e,this.inputs=t,this.engine=e.getEngine();let r=!!this.engine.isWebGPU&&!!this.engine.getCaps().supportComputeShaders;this.state={...Se,supported:r,status:"disabled",samples:0,elapsedSeconds:0,averageSamples:0,minPixelSamples:0,maxPixelSamples:0,convergedPixelRatio:0,activePixelRatio:0,lightTriangleCount:0,width:0,height:0,triangleCount:0,buildCount:0,resetCount:0,geometryBytes:0,geometryBudgetBytes:r?this.pageBytes*this.maxPages:0,geometryPages:0,bvhBuildMilliseconds:0,bvhWorker:!1,lastBatchSamples:0,batchMilliseconds:0,warnings:[]}}setOptions(e){let t=this.options.enabled,r=Ye(this.options,e),a=Object.keys(e).filter(i=>i!=="paused"&&i!=="gpuBudgetMs"&&i!=="maxSamplesPerBatch");if(this.options=r,Object.assign(this.state,r),!r.enabled){t&&(this.reset(!1),this.release(),this.removeDeviceObservers()),this.state.status="disabled",this.state.message=void 0;return}if(!this.state.supported){this.state.status="unsupported",this.state.message="渐进渲染需要 WebGPU，请用 renderingBackend: 'webgpu-preferred' 创建 Viewer。";return}if(this.lostObserver??=this.engine.onContextLostObservable.add(()=>this.fail("GPU device was lost. Recreate the Viewer to resume path tracing.")),this.restoredObserver??=this.engine.onContextRestoredObservable.add(()=>this.reset()),this.observeHostInteraction(),!a.length){this.batchSize=Math.min(this.batchSize,r.maxSamplesPerBatch),this.nextBatchAt=0,r.gpuBudgetMs||(this.rowsPerDispatch=1/0);return}a.every(i=>i==="denoise"||i==="temporalDenoise")?(this.temporal?.invalidate(),this.temporalPending=!1,this.filteredSamples=0):this.reset(!1)}observeHostInteraction(){if(!this.options.gpuBudgetMs){this.interactionEvents?.abort(),this.interactionEvents=void 0,this.hostBusyUntil=0,this.nextHostBatchAt=0;return}if(this.interactionEvents)return;let e=this.engine.getRenderingCanvas(),t=e?.ownerDocument;if(!e||!t)return;this.interactionEvents=new AbortController;let r=a=>{a.target===e||a.composedPath().includes(e)||a.type==="pointermove"&&!a.buttons||(this.hostBusyUntil=performance.now()+180)};for(let a of["pointerdown","pointermove","wheel","keydown","input","scroll"])t.addEventListener(a,r,{capture:!0,passive:!0,signal:this.interactionEvents.signal})}getState(){return{...this.state,warnings:[...this.state.warnings]}}reset(e=!0,t=!1){this.disposed||(t||this.temporal?.invalidate(),e&&(this.cancelBuild(),this.builtGeometryKey="",this.builtMaterialKey="",this.forceTextureCopy=!0,this.importanceDirty=!0),this.state.samples=0,this.state.elapsedSeconds=0,this.startedAt=0,this.passSamples=0,this.iteration=0,this.adaptiveFinished=!1,this.statisticsIteration=0,this.state.averageSamples=0,this.state.minPixelSamples=0,this.state.maxPixelSamples=0,this.state.convergedPixelRatio=0,this.state.activePixelRatio=0,this.state.completionReason=void 0,this.groupRow=0,this.rowsPerDispatch=1/0,this.nextBatchAt=0,this.nextFilterAt=0,this.pauseStart=void 0,this.batchSize=1,this.state.lastBatchSamples=0,this.state.batchMilliseconds=0,this.state.resetCount++,this.state.message=void 0,this.state.status=this.options.enabled?this.state.supported?"waiting":"unsupported":"disabled")}suspend(){this.options.enabled&&this.state.supported&&(this.reset(!1),this.state.status="paused")}get isActive(){return!this.disposed&&this.options.enabled&&this.state.supported&&this.state.status!=="error"}get canPresent(){return this.firstImageReady&&this.imageSamples>0&&!!this.presenter?.isReady()}render(e=!0){if(!this.isActive)return[];try{if(this.renderFrame(),e&&this.imageSamples&&this.presenter?.isReady()&&this.renderer)return this.renderer.render(this.presenter),this.imageMeshes}catch(t){this.fail(t instanceof Error?t.message:String(t))}return[]}renderFrame(){let e=performance.now();if(this.state.status==="error")return;if(this.options.paused){this.state.status!=="complete"&&(this.pauseStart??=e,this.state.status="paused",this.state.message="宿主已暂停采样");return}this.pauseStart!==void 0&&(this.passSamples&&(this.startedAt+=e-this.pauseStart),this.pauseStart=void 0,this.state.status="waiting",this.state.message=void 0);let t=e<this.hostBusyUntil;if(t&&e<this.nextHostBatchAt)return;let r=this.inputs(),a=this.scene.activeCamera;if(this.sharpenIntensity=r.sharpenIntensity??0,!a||!r.meshes.some(y=>y.isEnabled()&&y.isVisible&&y.visibility>0)){(this.state.samples||this.state.status!=="paused")&&this.reset(!1),this.firstImageReady=!1,this.imageSamples=0,this.imageMeshes=[],r.meshes.length||(this.cancelBuild(),this.releaseScene()),this.state.status="paused",this.state.message="显示模型后开始渐进渲染。";return}let i=Ne(r.meshes),s=De(r),o=this.scene.imageProcessingConfiguration,c=[r.environment?.uniqueId??-1,+!!r.environment?.invertZ,+!!r.environment?.isRGBD,+this.scene.useRightHandedSystem,r.environmentRotation,r.environmentIntensity,...r.environment?.isCube?[]:[r.panorama?.uniqueId??-1,...r.panorama?.getTextureMatrix().m??[]]].join(",");c!==this.environmentKey&&(this.environmentKey=c,this.importanceDirty=!0);let h=[c,r.panorama?.uniqueId??-1,...r.panorama?.getTextureMatrix().m??[],this.scene.environmentBRDFTexture?.uniqueId??-1,+!!this.scene.environmentBRDFTexture?.isReady(),+r.skyVisible,r.skyExposure,...this.scene.clearColor.asArray(),o.exposure,o.contrast,+o.toneMappingEnabled,o.toneMappingType,...this.scene.lights.flatMap(y=>[y.uniqueId,+y.isEnabled(),y.intensity,...y.diffuse.asArray(),...y instanceof ye?y.direction.asArray():[],...y instanceof be?[...y.groundColor.asArray(),...y.direction.asArray()]:[]])].join(","),l=[i,s,h,a.uniqueId,this.engine.getRenderWidth(),this.engine.getRenderHeight()].join(";"),m=[a.uniqueId,...a.getViewMatrix().m,...a.getProjectionMatrix().m,h,this.engine.getRenderWidth(),this.engine.getRenderHeight()].join(",");if(i!==this.geometryKey||s!==this.materialKey||m!==this.viewKey){let y=l===this.historySceneKey;this.geometryKey=i,this.materialKey=s,this.viewKey=m,this.historySceneKey=l,this.reset(!1,y)}if(this.inFlight)return;if(!r.meshes.every(y=>(r.material(y)?.getActiveTextures()??[]).every(d=>d.isReady()))||r.environment&&!r.environment.isReady()||r.panorama&&!r.panorama.isReady()){this.state.status="waiting",this.state.message="正在等待贴图就绪。";return}if(this.state.message=void 0,(this.pendingBuild||!this.gpu||this.builtGeometryKey!==i||this.builtMaterialKey!==s)&&(this.state.status="building",!this.prepareScene(r,i,s)))return;let n=this.gpu;n.sharedMips&&!n.atlasReady&&(n.sharedMips.update(n.copies),n.atlasReady=!0);for(let y of n.copies)if(!y.done&&y.shader){if(this.state.status="building",!y.shader.isReady())return;let d=Math.ceil(n.atlas.getSize().width/8);y.done=y.shader.dispatch(d,d);return}if(n.atlasReady||this.generateAtlasMipmaps(n),this.ensureImages(),this.ensureEffects(r),!this.tracer?.isReady()||!this.presenter?.isReady()||this.options.adaptiveSampling&&(!this.summary?.isReady()||!this.summaryReduce?.isReady()||!this.copyHistory?.isReady())){this.state.status="building";return}if(this.importanceDirty){if(this.updateUniforms(r),!this.importanceRows?.isReady()||!this.importanceMarginal?.isReady()){this.state.status="building";return}if(!this.importanceRows.dispatch(256)||!this.importanceMarginal.dispatch(1))return;this.importanceDirty=!1}this.passSamples>0&&this.state.status!=="complete"&&(this.state.elapsedSeconds=(e-this.startedAt)/1e3);let g=this.options.maxSeconds>0&&this.passSamples>0&&this.state.elapsedSeconds>=this.options.maxSeconds,f=!this.groupRow&&(this.state.minPixelSamples>=this.options.maxSamples||this.adaptiveFinished||g);if(f&&this.options.adaptiveSampling&&this.statisticsIteration<this.iteration){this.readStatistics(),this.denoiseImage();return}if(this.state.completionReason=f?g?"time-limit":this.adaptiveFinished&&this.state.convergedPixelRatio===1?"noise-target":"sample-limit":void 0,!f){if(this.passSamples&&e<this.nextBatchAt)return;let y=Math.ceil(this.state.width/8),d=Math.ceil(this.state.height/8),p=t?Math.ceil(d/3):d,z=Math.min(this.rowsPerDispatch,p,d-this.groupRow),T=Math.min(this.passSamples<4||z<d?1:this.batchSize,this.options.maxSamplesPerBatch,this.options.maxSamples-this.state.minPixelSamples);!this.passSamples&&!this.groupRow&&this.statistics.update(new Float32Array([0,0,0,0,this.state.width*this.state.height,0,0,0,0,0,0,0])),this.updateUniforms(r,T),this.tracer.setTexture("previous",this.images[this.front],!1),this.tracer.setStorageTexture("outputImage",this.images[1-this.front]),this.tracer.setStorageTexture("guide",this.guide),this.tracer.setTexture("previousMoments",this.moments[this.front],!1),this.tracer.setStorageTexture("outputMoments",this.moments[1-this.front]);let u=this.passSamples<this.options.adaptiveMinSamples,C=this.options.adaptiveSampling&&!u;if(C&&!this.groupRow&&!this.copyHistory.dispatch(y,d))return;if(C&&z===d?this.tracer.dispatchIndirect(this.statistics,32):this.tracer.dispatch(y,z)){if(this.groupRow+=z,this.groupRow>=d&&(this.groupRow=0),t&&(this.nextHostBatchAt=e+80),this.scheduleNextBatch(T,z,d),this.groupRow)return;if(this.passSamples||(this.startedAt=e),this.front=1-this.front,this.passSamples+=T,this.iteration++,this.state.lastBatchSamples=T,this.imageSamples=this.passSamples,this.imageVersion++,this.options.adaptiveSampling&&(!this.summary.dispatch(Math.ceil(this.state.width*this.state.height/256))||!this.summaryReduce.dispatch(1)))throw Error("Could not dispatch adaptive sampling summary.");(!this.options.adaptiveSampling||u)&&(this.state.samples+=T,this.state.averageSamples=this.state.samples,this.state.minPixelSamples=this.state.samples,this.state.maxPixelSamples=this.state.samples,this.state.activePixelRatio=+(this.state.samples<this.options.maxSamples)),this.iteration===1&&(this.filteredSamples=0),this.imageMeshes=n.meshes.filter(v=>v.isInFrustum(this.scene.frustumPlanes))}}this.imageSamples&&(this.state.status=f?"complete":"accumulating",(f||!this.filteredSamples||this.temporalPending||e>=this.nextFilterAt||this.state.minPixelSamples>=this.options.maxSamples)&&(this.denoiseImage(),this.nextFilterAt=e+(t?240:this.options.gpuBudgetMs?this.imageSamples<16?48:96:0)))}scheduleNextBatch(e,t,r){this.inFlight=!0;let a=++this.flightGeneration,i=this.state.resetCount;this.flightEndObserver=this.engine.onEndFrameObservable.addOnce(()=>{this.flightEndObserver=void 0;let s=performance.now();this.engine._device.queue.onSubmittedWorkDone().then(()=>{if(a===this.flightGeneration){if(this.firstImageReady=this.imageSamples>0,i===this.state.resetCount){let o=performance.now()-s;!this.groupRow&&this.options.adaptiveSampling&&!this.statisticsPending&&this.iteration%4==0&&this.readStatistics(),this.updateBatchBudget(e,t,r,o)}this.inFlight=!1}}).catch(o=>{this.disposed||a!==this.flightGeneration||(this.inFlight=!1,this.fail(String(o)))})})}updateBatchBudget(e,t,r,a){this.state.batchMilliseconds=a;let i=this.options.gpuBudgetMs,s=e*(i||20)/Math.max(a,.25);if(this.iteration>1&&i&&e===1&&t>=Math.min(r,this.rowsPerDispatch)){let c=Math.max(Math.ceil(r/24),Math.floor(t*s));a>i*1.35?this.rowsPerDispatch=c:a<i*.65&&(this.rowsPerDispatch=Math.min(r,t*2))}this.batchSize=Math.max(1,Math.min(this.options.maxSamplesPerBatch,e*2,i?Math.floor(s):Math.ceil(s)));let o=i?Math.min(66,a*(1e3/60/i-1)):0;this.nextBatchAt=performance.now()+o}get pageBytes(){return Math.floor(Math.min(Te,this.engine.currentLimits.maxStorageBufferBindingSize,this.engine.currentLimits.maxBufferSize)/32)*32}readStatistics(){if(this.statisticsPending)return;this.statisticsPending=!0;let e=this.statistics,t=this.state.resetCount,r=this.iteration;this.engine.flushFramebuffer(),e.read(0,32,new Float32Array(8),!0).then(a=>{if(this.disposed||e!==this.statistics||t!==this.state.resetCount)return;let i=new Float32Array(a.buffer,a.byteOffset,8),s=this.state.width*this.state.height;this.state.averageSamples=Math.max(this.state.averageSamples,Math.min(this.options.maxSamples,i[0]/s)),this.state.samples=Math.floor(this.state.averageSamples),this.state.minPixelSamples=Math.max(this.state.minPixelSamples,i[1]),this.state.maxPixelSamples=Math.max(this.state.maxPixelSamples,i[2]),this.state.convergedPixelRatio=i[5]/s,this.state.activePixelRatio=i[4]/s,this.adaptiveFinished=i[3]===0,this.statisticsIteration=r}).catch(a=>{!this.disposed&&e===this.statistics&&t===this.state.resetCount&&this.fail(String(a))}).finally(()=>{this.statisticsPending=!1})}get maxPages(){return Math.min(4,Math.max(1,this.engine.currentLimits.maxStorageBuffersPerShaderStage-4))}cancelBuild(){this.worker?.terminate(),this.worker=void 0,this.pendingBuild=void 0}prepareScene(e,t,r){if(this.pendingBuild&&(this.pendingBuild.meshes.length!==e.meshes.length||!this.pendingBuild.meshes.every((i,s)=>i===e.meshes[s]))&&this.cancelBuild(),this.pendingBuild?.result){let i=this.pendingBuild;return this.pendingBuild=void 0,this.uploadScene(i.data,i.result,i.meshes,!0),this.builtGeometryKey=i.geometryKey,this.builtMaterialKey=i.materialKey,this.reset(!1),!0}if(this.pendingBuild)return!1;if(this.gpu&&t===this.builtGeometryKey&&this.refreshMaterials(e,this.gpu))return this.builtMaterialKey=r,!0;let a=ke(e,this.pageBytes*this.maxPages);if(a.triangleCount>=2e5&&!this.workerUnavailable&&typeof Worker<"u"){try{this.worker??=Be()}catch{this.workerUnavailable=!0}if(this.worker){let i={data:a,geometryKey:t,materialKey:r,meshes:[...e.meshes]};return this.pendingBuild=i,this.worker.onmessage=s=>{this.pendingBuild!==i||this.disposed||(this.worker.onmessage=null,this.worker.onerror=null,s.data.error?this.fail(s.data.error):i.result=s.data)},this.worker.onerror=s=>{s.preventDefault(),this.cancelBuild(),this.workerUnavailable=!0},this.worker.postMessage({vertices:a.vertices,triangles:a.triangles},[a.vertices.buffer,a.triangles.buffer]),!1}}return this.uploadScene(a,Re(a.vertices,a.triangles),e.meshes,!1),this.builtGeometryKey=t,this.builtMaterialKey=r,!0}planMaterials(e){let t=Ue(e.textures,this.engine.getCaps().maxTextureSize,this.engine.currentLimits.maxSampledTexturesPerShaderStage),r=tt(t),a=e.textureInfo.slice();if(t.layers.length)for(let i=11;i<a.length;i+=12){let s=t.layers[a[i]];a[i]=s+(s>=0&&r?.[s%64].format==="rgba8unorm-srgb"?he:0)}return{plan:{...t,useOriginalMips:!!r},textureInfo:a}}compatibleAtlas(e,t){return!!e.sharedMips===t.useOriginalMips&&(e.atlas?.getSize().width??e.sharedMips?.linear.width??1)===t.size&&e.copies.length===t.copies.length}refreshTextures(e,t,r){e.nativeMaps=r.native,e.textures=t.textures;for(let[a,{texture:i,baseMip:s}]of r.copies.entries()){let o=e.copies[a],c=i.getInternalTexture()?.uniqueId??-1,h=this.forceTextureCopy||o.resource!==c||c<0||o.baseMip!==s;(i!==o.texture||h)&&o.shader?.setTexture("source",i,!1),o.texture=i,h&&(o.resource=c,o.baseMip!==s&&o.uniform&&(o.uniform.updateFloat4("size",r.size,r.size,a,s),o.uniform.update()),o.baseMip=s,o.done=!1,o.mipDirty=!0,e.atlasReady=!1)}}refreshMaterials(e,t){let r=Ie(e);if(!r.materialSlots.every((o,c)=>o.length===t.materialSlots[c]?.length&&o.every((h,l)=>h===t.materialSlots[c][l])))return!1;let a=ve(r.materials);if(a.length!==t.materialPower.length||a.some((o,c)=>o!==t.materialPower[c]))return!1;let{plan:i,textureInfo:s}=this.planMaterials(r);return!this.compatibleAtlas(t,i)||s.length!==t.lights[0]*12?!1:(this.refreshTextures(t,r,i),t.buffers[t.pageCount].update(r.materials),t.buffers[t.pageCount+1].update(s),this.state.warnings=r.warnings,!0)}uploadScene(e,t,r,a){let i=Fe({...t,tangents:e.tangents,colors:e.colors},this.pageBytes,this.maxPages),{plan:s,textureInfo:o}=this.planMaterials(e),c=rt(t,e.materials,o);if(c.textureInfo.byteLength>this.engine.currentLimits.maxStorageBufferBindingSize)throw Error("Emissive light table exceeds this device's storage binding limit.");e={...e,textureInfo:c.textureInfo};let h=[...i.pages,e.materials,e.textureInfo];if(this.gpu&&this.gpu.pageCount===i.pages.length&&this.compatibleAtlas(this.gpu,s)){let m=this.gpu;this.refreshTextures(m,e,s);for(let[n,g]of h.entries())m.bufferSizes[n]!==g.byteLength&&(this.engine.flushFramebuffer(),m.buffers[n].dispose(),m.buffers[n]=new pe(this.engine,g.byteLength,void 0,`yz-path-tracing-${n}`),m.bufferSizes[n]=g.byteLength),m.buffers[n].update(g)}else this.createGpuScene(e,i,s);let l=this.gpu;l.materialSlots=e.materialSlots,l.materialPower=ve(e.materials),l.lights=[c.offset,c.count,c.power,0],this.state.lightTriangleCount=c.count,l.layout=i.layout,l.tangentOffset=i.tangentOffset,l.colorOffset=i.colorOffset,l.epsilon=Math.max(Math.hypot(t.nodes[4]-t.nodes[0],t.nodes[5]-t.nodes[1],t.nodes[6]-t.nodes[2])*1e-5,1e-7),l.center=[0,1,2].map(m=>(t.nodes[m]+t.nodes[m+4])*.5),l.meshes=r.filter(m=>m.isEnabled()&&m.isVisible&&m.visibility>0),this.forceTextureCopy=!1,this.state.triangleCount=e.triangleCount,this.state.warnings=e.warnings,this.state.buildCount++,this.state.geometryBytes=i.byteLength,this.state.geometryPages=i.pages.length,this.state.bvhBuildMilliseconds=t.milliseconds,this.state.bvhWorker=a,this.state.bvhBuildStrategy=t.strategy}createGpuScene(e,t,r){this.releaseScene();let a=[];try{for(let[o,c]of[...t.pages,e.materials,e.textureInfo].entries()){let h=new pe(this.engine,c.byteLength,void 0,`yz-path-tracing-${o}`);a.push(h),h.update(c)}let i=r.copies.length&&!r.useOriginalMips?new Le(null,r.size,r.size,r.copies.length,Q.TEXTUREFORMAT_RGBA,this.scene,!0,!1,j.TRILINEAR_SAMPLINGMODE,Q.TEXTURETYPE_HALF_FLOAT,Q.TEXTURE_CREATIONFLAG_STORAGE):void 0;if(i&&(i.name="yz-path-tracing-material-atlas"),this.gpu={lights:[0,0,0,0],buffers:a,bufferSizes:[...t.pages,e.materials,e.textureInfo].map(o=>o.byteLength),pageCount:t.pages.length,layout:t.layout,tangentOffset:t.tangentOffset,colorOffset:t.colorOffset,atlas:i,nativeMaps:r.native,textures:e.textures,materialSlots:e.materialSlots,materialPower:[],atlasReady:!i,meshes:[],copies:[],epsilon:1e-5,center:[0,0,0]},r.useOriginalMips){this.gpu.sharedMips=new it(this.engine,r.size,r.copies.length),this.gpu.atlasReady=!1,this.gpu.copies=r.copies.map(({texture:o,baseMip:c})=>({texture:o,baseMip:c,resource:o.getInternalTexture().uniqueId,done:!1,mipDirty:!1}));return}let s=new oe().setParameters(0,0,0,1,j.TRILINEAR_SAMPLINGMODE);for(let[o,{texture:c,baseMip:h}]of r.copies.entries()){let l=new me(this.engine);l.addUniform("size",4),l.create(),l.updateFloat4("size",r.size,r.size,o,h),l.update();let m=new ee(`yz-pt-copy-${o}`,this.engine,{computeSource:Ge},{bindingsMapping:{sourceSampler:{group:0,binding:0},source:{group:0,binding:1},destination:{group:0,binding:2},params:{group:0,binding:3}}});m.onError=(n,g)=>this.fail(g),m.setTextureSampler("sourceSampler",s),m.setTexture("source",c,!1),m.setStorageTexture("destination",i),m.setUniformBuffer("params",l),this.gpu.copies.push({shader:m,uniform:l,texture:c,resource:c.getInternalTexture()?.uniqueId??-1,baseMip:h,done:!1,mipDirty:!0})}}catch(i){throw this.gpu||a.forEach(s=>s.dispose()),i}}generateAtlasMipmaps(e){let t=e.atlas.getInternalTexture();if(e.copies.length&&t.mipLevelCount>1){this.engine.flushFramebuffer();let r=this.engine._device.createCommandEncoder({label:"yz-pt-material-mipmaps"}),a=t._hardwareTexture;for(let[i,s]of e.copies.entries())s.mipDirty&&=(this.engine._textureHelper.generateMipmaps(a,t.mipLevelCount,i,r),!1);this.engine._device.queue.submit([r.finish()])}e.atlasReady=!0}ensureImages(){let e=Math.max(1,Math.min(2048,Math.round(this.engine.getRenderWidth()*this.options.renderScale))),t=Math.max(1,Math.min(2048,Math.round(this.engine.getRenderHeight()*this.options.renderScale)));if(this.images&&e===this.state.width&&t===this.state.height)return;this.images?.forEach(a=>a.dispose()),this.guide?.dispose(),this.features?.dispose(),this.moments?.forEach(a=>a.dispose()),this.filtered?.forEach(a=>a.dispose()),this.images=[0,1].map(a=>{let i=ue.CreateRGBAStorageTexture(null,e,t,this.scene,!1,!1,j.NEAREST_SAMPLINGMODE,Q.TEXTURETYPE_FLOAT);return i.name=`yz-pt-accumulation-${a}`,i}),this.guide=ue.CreateRGBAStorageTexture(null,e,t,this.scene,!1,!1,j.NEAREST_SAMPLINGMODE,Q.TEXTURETYPE_HALF_FLOAT),this.guide.name="yz-pt-normal-depth",this.features=ue.CreateRGBAStorageTexture(null,e,t,this.scene,!1,!1,j.NEAREST_SAMPLINGMODE,Q.TEXTURETYPE_HALF_FLOAT),this.features.name="yz-pt-albedo-roughness";let r=a=>[0,1].map(i=>{let s=ue.CreateRGBAStorageTexture(null,e,t,this.scene,!1,!1,j.NEAREST_SAMPLINGMODE,Q.TEXTURETYPE_FLOAT);return s.name=`${a}-${i}`,s});this.moments=r("yz-pt-luminance-moments"),this.filtered=r("yz-pt-filtered"),this.statistics?.dispose(),this.statistics=new pe(this.engine,(12+Math.ceil(e*t/256)*8+e*t)*4,Q.BUFFER_CREATIONFLAG_READWRITE|Q.BUFFER_CREATIONFLAG_INDIRECT,"yz-pt-sampling-statistics"),this.state.width=e,this.state.height=t,this.front=0,this.state.samples=0,this.firstImageReady=!1,this.imageSamples=0,this.imageMeshes=[],this.filteredSamples=0}denoiseImage(){if(!this.options.denoise||this.filteredSamples===this.imageSamples&&!this.temporalPending||!this.imageSamples)return;let e=this.images[this.front],t=this.moments[this.front];if(this.temporalPending=!1,this.options.temporalDenoise){this.temporal??=new nt(this.scene,a=>this.fail(a));let r=this.temporal.resolve(e,t,this.images[1-this.front],this.moments[1-this.front],this.guide,this.features,this.imageVersion,this.state.resetCount,this.gpu.epsilon);r?(e=r.image,t=r.moments):this.temporalPending=!0}for(let[r,a]of this.filters.entries()){if(r===3&&this.imageSamples>=16)break;let i=this.filtered[r%2];if(a.uniform.updateFloat4("settings",this.imageSamples,2**r,0,0),a.uniform.update(),a.shader.setTexture("source",e,!1),a.shader.setTexture("guide",this.guide,!1),a.shader.setTexture("features",this.features,!1),a.shader.setTexture("moments",t,!1),a.shader.setStorageTexture("destination",i),!a.shader.dispatch(Math.ceil(this.state.width/8),Math.ceil(this.state.height/8)))return;e=i,this.filteredFront=r%2}this.filteredSamples=this.imageSamples}ensureEffects(e){if(!this.uniform){this.uniform=new me(this.engine),this.uniform.addUniform("inverseVP",16);for(let l of["camera","size","environment","background","sky","sunDirection","sunColor","fill","ground","panoramaU","panoramaV","geometry","sampling","adaptive","lights","sequence","fillDirection","geometryExtras","environmentEnergy","cameraRight","cameraUp","region"])this.uniform.addUniform(l,4);this.uniform.create()}let t=e.environment?.isCube?"cube":e.panorama?"panorama":"none",r=t==="cube"&&!!e.panorama,a=this.scene.environmentBRDFTexture,i=!!a?.isReady(),{nativeMaps:s,sharedMips:o}=this.gpu,c=`${t}:${this.gpu.pageCount}:${r}:${i}:${s.length}:${!!o}`;if((!this.tracer||this.tracerKind!==c)&&(this.importance??=new pe(this.engine,$e,void 0,"yz-pt-environment-cdf"),this.tracer=new ee("yz-progressive-path-tracer",this.engine,{computeSource:de(t,this.gpu.pageCount,r,i,s.length,!!o)},{bindingsMapping:{params:{group:0,binding:0},...Object.fromEntries([1,2,13,14].slice(0,this.gpu.pageCount).map((l,m)=>[`geometry${m}`,{group:0,binding:l}])),materials:{group:0,binding:3},textureInfo:{group:0,binding:4},atlasSampler:{group:0,binding:5},atlas:{group:0,binding:6},previous:{group:0,binding:7},outputImage:{group:0,binding:8},guide:{group:0,binding:9},features:{group:0,binding:15},previousMoments:{group:0,binding:16},outputMoments:{group:0,binding:17},statistics:{group:0,binding:18},importance:{group:0,binding:12},...t==="none"?{}:{environmentSampler:{group:0,binding:10},environmentMap:{group:0,binding:11}},...r?{backgroundSampler:{group:0,binding:19},backgroundMap:{group:0,binding:20}}:{},...i?{brdfMap:{group:0,binding:21}}:{},atlasRepeatU:{group:0,binding:22},atlasRepeatV:{group:0,binding:23},atlasRepeatUV:{group:0,binding:24},...o?{atlasSRGB:{group:0,binding:28}}:{},...Object.fromEntries(s.map((l,m)=>[`nativeMap${m}`,{group:0,binding:25+m}]))}}),this.tracer.setTextureSampler("atlasSampler",new oe().setParameters(0,0,0,1,j.TRILINEAR_SAMPLINGMODE)),this.tracer.setTextureSampler("atlasRepeatU",new oe().setParameters(1,0,0,1,j.TRILINEAR_SAMPLINGMODE)),this.tracer.setTextureSampler("atlasRepeatV",new oe().setParameters(0,1,0,1,j.TRILINEAR_SAMPLINGMODE)),this.tracer.setTextureSampler("atlasRepeatUV",new oe().setParameters(1,1,0,1,j.TRILINEAR_SAMPLINGMODE)),this.tracerKind=c,this.tracer.onError=(l,m)=>this.fail(m),this.importanceRows=new ee("yz-pt-environment-rows",this.engine,{computeSource:We(t)},{bindingsMapping:{params:{group:0,binding:0},importance:{group:0,binding:12},...t==="none"?{}:{environmentSampler:{group:0,binding:10},environmentMap:{group:0,binding:11}}}}),this.importanceMarginal=new ee("yz-pt-environment-marginal",this.engine,{computeSource:He},{bindingsMapping:{importance:{group:0,binding:12}}}),this.importanceRows.onError=(l,m)=>this.fail(m),this.importanceMarginal.onError=(l,m)=>this.fail(m),this.importanceRows.setStorageBuffer("importance",this.importance),this.importanceMarginal.setStorageBuffer("importance",this.importance),this.importanceDirty=!0),this.tracer.setUniformBuffer("params",this.uniform),this.tracer.setStorageBuffer("statistics",this.statistics),!this.summary){let l=de("none"),m=l.slice(l.indexOf("struct Params"),l.indexOf("struct Triangle"));this.summary=new ee("yz-pt-sampling-summary",this.engine,{computeSource:Je(m)},{bindingsMapping:{params:{group:0,binding:0},moments:{group:0,binding:1},statistics:{group:0,binding:3}}}),this.summaryReduce=new ee("yz-pt-sampling-reduce",this.engine,{computeSource:Qe},{bindingsMapping:{statistics:{group:0,binding:0},params:{group:0,binding:1}}}),this.summaryUniform=new me(this.engine),this.summaryUniform.addUniform("groups",4),this.summaryUniform.create(),this.summaryReduce.setUniformBuffer("params",this.summaryUniform),this.copyHistory=new ee("yz-pt-copy-history",this.engine,{computeSource:et},{bindingsMapping:{image:{group:0,binding:0},moments:{group:0,binding:1},outputImage:{group:0,binding:2},outputMoments:{group:0,binding:3}}}),this.copyHistory.onError=(n,g)=>this.fail(g),this.summary.onError=(n,g)=>this.fail(g),this.summaryReduce.onError=(n,g)=>this.fail(g)}this.summary.setUniformBuffer("params",this.uniform),this.summary.setTexture("moments",this.moments[1-this.front],!1),this.summary.setStorageBuffer("statistics",this.statistics),this.summaryReduce.setStorageBuffer("statistics",this.statistics),this.summaryUniform.updateUInt4("groups",Math.ceil(this.state.width*this.state.height/256),0,0,0),this.summaryUniform.update(),this.copyHistory.setTexture("image",this.images[this.front],!1),this.copyHistory.setTexture("moments",this.moments[this.front],!1),this.copyHistory.setStorageTexture("outputImage",this.images[1-this.front]),this.copyHistory.setStorageTexture("outputMoments",this.moments[1-this.front]),this.importanceRows.setUniformBuffer("params",this.uniform),this.tracer.setStorageBuffer("importance",this.importance);let h=this.gpu;for(let l=0;l<h.pageCount;l++)this.tracer.setStorageBuffer(`geometry${l}`,h.buffers[l]);if(this.tracer.setStorageBuffer("materials",h.buffers[h.pageCount]),this.tracer.setStorageBuffer("textureInfo",h.buffers[h.pageCount+1]),this.gpu.atlas?this.tracer.setTexture("atlas",this.gpu.atlas,!1):this.tracer.setInternalTexture("atlas",o?.linear??this.engine.emptyTexture2DArray),o&&this.tracer.setInternalTexture("atlasSRGB",o.srgb),s.forEach((l,m)=>this.tracer.setTexture(`nativeMap${m}`,l,!1)),i&&this.tracer.setTexture("brdfMap",a,!1),this.tracer.setTexture("previous",this.images[this.front],!1),this.tracer.setStorageTexture("outputImage",this.images[1-this.front]),this.tracer.setStorageTexture("guide",this.guide),this.tracer.setStorageTexture("features",this.features),this.tracer.setTexture("previousMoments",this.moments[this.front],!1),this.tracer.setStorageTexture("outputMoments",this.moments[1-this.front]),t!=="none"){let l=new oe().setParameters(1,0,0,1,t==="cube"?j.TRILINEAR_SAMPLINGMODE:j.BILINEAR_SAMPLINGMODE),m=t==="cube"?e.environment:e.panorama;this.tracer.setTextureSampler("environmentSampler",l),this.tracer.setTexture("environmentMap",m,!1),this.importanceRows.setTextureSampler("environmentSampler",l),this.importanceRows.setTexture("environmentMap",m,!1),r&&(this.tracer.setTextureSampler("backgroundSampler",l),this.tracer.setTexture("backgroundMap",e.panorama,!1))}if(this.renderer||=new Ee(this.engine),!this.filters.length)for(let l=0;l<4;l++){let m=new me(this.engine);m.addUniform("settings",4),m.create();let n=new ee(`yz-pt-denoise-${l}`,this.engine,{computeSource:Ke},{bindingsMapping:{params:{group:0,binding:0},source:{group:0,binding:1},guide:{group:0,binding:2},features:{group:0,binding:3},moments:{group:0,binding:4},destination:{group:0,binding:5}}});n.onError=(g,f)=>this.fail(f),n.setUniformBuffer("params",m),n.setTexture("source",this.images[this.front],!1),n.setTexture("guide",this.guide,!1),n.setTexture("features",this.features,!1),n.setTexture("moments",this.moments[this.front],!1),n.setStorageTexture("destination",this.filtered[l%2]),this.filters.push({shader:n,uniform:m})}this.presenter||(this.presenter=new Pe({name:"yz-path-tracing-present",engine:this.engine,vertexShader:je,fragmentShader:Xe,shaderLanguage:Ce.WGSL,uniformNames:["settings","tone"],samplerNames:["image"]}),this.presenter.onApplyObservable.add(()=>{let l=this.presenter.effect,m=this.scene.imageProcessingConfiguration,n=this.options.denoise&&this.filteredSamples>0;l.setTexture("image",n?this.filtered[this.filteredFront]:this.images[this.front]),l.setFloat4("settings",this.imageSamples,+this.options.denoise,m.exposure,m.toneMappingEnabled?m.toneMappingType+1:0);let g=this.state.width===this.engine.getRenderWidth()&&this.state.height===this.engine.getRenderHeight();l.setFloat4("tone",m.contrast,n&&g?this.sharpenIntensity:0,0,0)}))}updateUniforms(e,t=1){let r=this.scene.activeCamera,a=this.uniform;a.updateMatrix("inverseVP",ce.Invert(this.scene.getTransformMatrix())),a.updateFloat4("camera",r.globalPosition.x,r.globalPosition.y,r.globalPosition.z,+(r.mode===1)),a.updateFloat4("size",this.state.width,this.state.height,this.passSamples,this.options.maxBounces),a.updateUInt4("region",this.groupRow,0,0,0),a.updateUInt4("geometry",...this.gpu.layout);let i=this.state.width===this.engine.getRenderWidth()&&this.state.height===this.engine.getRenderHeight();a.updateUInt4("geometryExtras",this.gpu.tangentOffset,+!!this.scene.environmentBRDFTexture?.isRGBD,this.gpu.colorOffset,+i),a.updateFloat4("sampling",t,this.iteration,Math.min(256,this.options.maxSamplesPerBatch*16),+(this.options.adaptiveSampling&&this.passSamples>=this.options.adaptiveMinSamples)),a.updateFloat4("adaptive",+this.options.adaptiveSampling,this.options.adaptiveMinSamples,this.options.adaptiveThreshold,this.options.maxSamples),a.updateFloat4("lights",...this.gpu.lights);let s=r.getViewMatrix().m,o=r.getProjectionMatrix().m;a.updateFloat4("cameraRight",s[0],s[4],s[8],2/(Math.abs(o[0])*this.state.width)),a.updateFloat4("cameraUp",s[1],s[5],s[9],2/(Math.abs(o[5])*this.state.height));let c=256/(this.gpu.epsilon*1e5),h=r.globalPosition,l=this.gpu.center;a.updateFloat4("sequence",(h.x-l[0])*c+s[6]*128,(h.y-l[1])*c+s[10]*128,(h.z-l[2])*c+s[2]*128,(s[0]+s[5]+s[10])*128+(o[0]+o[5])*32);let m=this.scene.useRightHandedSystem?!e.environment?.invertZ:!!e.environment?.invertZ;a.updateFloat4("environment",e.environmentIntensity,e.environmentRotation,+!!e.environment?.isRGBD,m?-1:1),a.updateFloat4("background",...this.scene.clearColor.asArray());let n=e.environment&&"forcedExtension"in e.environment&&e.environment.forcedExtension===".env",g=e.environment?.getClassName()==="EXRCubeTexture"||e.environment?.getClassName()==="HDRCubeTexture";a.updateFloat4("sky",+e.skyVisible,e.skyExposure,n?1:g?2:0,this.gpu.epsilon);let f=n?e.environment?.sphericalPolynomial:null,y=f?((f.xx.x+f.yy.x+f.zz.x)*.2126+(f.xx.y+f.yy.y+f.zz.y)*.7152+(f.xx.z+f.yy.z+f.zz.z)*.0722)/3:0;a.updateFloat4("environmentEnergy",y*e.environmentIntensity*4*Math.PI,0,0,0);let d=e.panorama?.getTextureMatrix().m;a.updateFloat4("panoramaU",d?.[0]??1,d?.[4]??0,d?.[8]??0,0),a.updateFloat4("panoramaV",d?.[1]??0,d?.[5]??1,d?.[9]??0,0);let p=this.scene.lights.find(u=>u instanceof ye&&u.isEnabled());a.updateFloat4("sunDirection",p?.direction.x??0,p?.direction.y??-1,p?.direction.z??0,0),a.updateFloat4("sunColor",(p?.diffuse.r??0)*(p?.intensity??0),(p?.diffuse.g??0)*(p?.intensity??0),(p?.diffuse.b??0)*(p?.intensity??0),+!!p);let z=this.scene.lights.find(u=>u instanceof be&&u.isEnabled()),T=z?.direction.clone().normalize();a.updateFloat4("fillDirection",T?.x??0,T?.y??1,T?.z??0,0),a.updateFloat4("fill",(z?.diffuse.r??0)*(z?.intensity??0),(z?.diffuse.g??0)*(z?.intensity??0),(z?.diffuse.b??0)*(z?.intensity??0),0),a.updateFloat4("ground",(z?.groundColor.r??0)*(z?.intensity??0),(z?.groundColor.g??0)*(z?.intensity??0),(z?.groundColor.b??0)*(z?.intensity??0),0),a.update()}fail(e){this.cancelBuild(),this.state.status="error",this.state.message=e,this.state.samples=0}releaseScene(){this.gpu&&=(this.engine.flushFramebuffer(),this.gpu.buffers.forEach(e=>e.dispose()),this.gpu.atlas?.dispose(),this.gpu.sharedMips?.dispose(),this.gpu.copies.forEach(e=>e.uniform?.dispose()),void 0),this.tracer=void 0,this.tracerKind="",this.importanceRows=void 0,this.importanceMarginal=void 0}release(){this.interactionEvents?.abort(),this.interactionEvents=void 0,this.hostBusyUntil=0,this.nextHostBatchAt=0,this.pauseStart=void 0,this.cancelBuild(),this.flightGeneration++,this.inFlight=!1,this.flightEndObserver&&this.engine.onEndFrameObservable.remove(this.flightEndObserver),this.flightEndObserver=void 0,this.releaseScene(),this.importance?.dispose(),this.importance=void 0,this.statistics?.dispose(),this.statistics=void 0,this.summary=void 0,this.summaryReduce=void 0,this.summaryUniform?.dispose(),this.summaryUniform=void 0,this.copyHistory=void 0,this.images?.forEach(e=>e.dispose()),this.images=void 0,this.guide?.dispose(),this.guide=void 0,this.uniform?.dispose(),this.uniform=void 0,this.features?.dispose(),this.features=void 0,this.moments?.forEach(e=>e.dispose()),this.moments=void 0,this.filtered?.forEach(e=>e.dispose()),this.filtered=void 0,this.filters.forEach(e=>e.uniform.dispose()),this.filters=[],this.filteredSamples=0,this.presenter?.dispose(),this.presenter=void 0,this.renderer?.dispose(),this.renderer=void 0,this.builtGeometryKey="",this.builtMaterialKey="",this.forceTextureCopy=!0,this.firstImageReady=!1,this.imageSamples=0,this.imageMeshes=[],this.temporal?.dispose(),this.temporal=void 0,this.temporalPending=!1,this.state.geometryBytes=0,this.state.geometryPages=0,this.state.lightTriangleCount=0}removeDeviceObservers(){this.lostObserver&&this.engine.onContextLostObservable.remove(this.lostObserver),this.restoredObserver&&this.engine.onContextRestoredObservable.remove(this.restoredObserver),this.lostObserver=void 0,this.restoredObserver=void 0}dispose(){this.disposed||=(this.removeDeviceObservers(),this.release(),!0)}},lt="0.2.0-beta.1";if(!G)throw Error("Load the matching full Viewer SDK before its path tracing extension.");G.install(3,lt,(e,t)=>new ot(e,t));export{lt as SDK_VERSION};
