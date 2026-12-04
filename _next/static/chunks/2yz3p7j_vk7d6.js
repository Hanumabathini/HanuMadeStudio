(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,74604,a=>{"use strict";let b,c;var d=a.i(43476),e=a.i(71645),f=a.i(61786),g=a.i(75056),h=a.i(90072),i=a.i(98903),j=a.i(38408);a.i(46471);var k=a.i(52374),l=a.i(43824),l=l,m=a.i(57722),n=a.i(31067),o=h,p=h;let q=new p.VQ,r=new p.cE;class s extends p.Kx{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new p.ki([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new p.ki([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(a){let b=this.attributes.instanceStart,c=this.attributes.instanceEnd;return void 0!==b&&(b.applyMatrix4(a),c.applyMatrix4(a),b.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(a){let b;a instanceof Float32Array?b=a:Array.isArray(a)&&(b=new Float32Array(a));let c=new p.hC(b,6,1);return this.setAttribute("instanceStart",new p.Zq(c,3,0)),this.setAttribute("instanceEnd",new p.Zq(c,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(a,b=3){let c;a instanceof Float32Array?c=a:Array.isArray(a)&&(c=new Float32Array(a));let d=new p.hC(c,2*b,1);return this.setAttribute("instanceColorStart",new p.Zq(d,b,0)),this.setAttribute("instanceColorEnd",new p.Zq(d,b,b)),this}fromWireframeGeometry(a){return this.setPositions(a.attributes.position.array),this}fromEdgesGeometry(a){return this.setPositions(a.attributes.position.array),this}fromMesh(a){return this.fromWireframeGeometry(new p.nw(a.geometry)),this}fromLineSegments(a){let b=a.geometry;return this.setPositions(b.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new p.VQ);let a=this.attributes.instanceStart,b=this.attributes.instanceEnd;void 0!==a&&void 0!==b&&(this.boundingBox.setFromBufferAttribute(a),q.setFromBufferAttribute(b),this.boundingBox.union(q))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new p.L0),null===this.boundingBox&&this.computeBoundingBox();let a=this.attributes.instanceStart,b=this.attributes.instanceEnd;if(void 0!==a&&void 0!==b){let c=this.boundingSphere.center;this.boundingBox.getCenter(c);let d=0;for(let e=0,f=a.count;e<f;e++)r.fromBufferAttribute(a,e),d=Math.max(d,c.distanceToSquared(r)),r.fromBufferAttribute(b,e),d=Math.max(d,c.distanceToSquared(r));this.boundingSphere.radius=Math.sqrt(d),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(a){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(a)}}var t=h,u=a.i(8560),v=a.i(31497);class w extends t.Zg{constructor(a){super({type:"LineMaterial",uniforms:t.SP.clone(t.SP.merge([u.O.common,u.O.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new t.wq(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${v.f>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(a){this.uniforms.diffuse.value=a}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(a){!0===a?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(a){this.uniforms.linewidth.value=a}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(a){!!a!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===a?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(a){this.uniforms.dashScale.value=a}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(a){this.uniforms.dashSize.value=a}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(a){this.uniforms.dashOffset.value=a}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(a){this.uniforms.gapSize.value=a}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(a){this.uniforms.opacity.value=a}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(a){this.uniforms.resolution.value.copy(a)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(a){!!a!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===a?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(a)}}let x=v.f>=125?"uv1":"uv2",y=new o.$i,z=new o.cE,A=new o.cE,B=new o.$i,C=new o.$i,D=new o.$i,E=new o.cE,F=new o.nd,G=new o._i,H=new o.cE,I=new o.VQ,J=new o.L0,K=new o.$i;function L(a,b,d){return K.set(0,0,-b,1).applyMatrix4(a.projectionMatrix),K.multiplyScalar(1/K.w),K.x=c/d.width,K.y=c/d.height,K.applyMatrix4(a.projectionMatrixInverse),K.multiplyScalar(1/K.w),Math.abs(Math.max(K.x,K.y))}class M extends o.kE{constructor(a=new s,b=new w({color:0xffffff*Math.random()})){super(a,b),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let a=this.geometry,b=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=new Float32Array(2*b.count);for(let a=0,e=0,f=b.count;a<f;a++,e+=2)z.fromBufferAttribute(b,a),A.fromBufferAttribute(c,a),d[e]=0===e?0:d[e-1],d[e+1]=d[e]+z.distanceTo(A);let e=new o.hC(d,2,1);return a.setAttribute("instanceDistanceStart",new o.Zq(e,1,0)),a.setAttribute("instanceDistanceEnd",new o.Zq(e,1,1)),this}raycast(a,d){let e,f,g=this.material.worldUnits,h=a.camera;null!==h||g||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let i=void 0!==a.params.Line2&&a.params.Line2.threshold||0;b=a.ray;let j=this.matrixWorld,k=this.geometry,l=this.material;if(c=l.linewidth+i,null===k.boundingSphere&&k.computeBoundingSphere(),J.copy(k.boundingSphere).applyMatrix4(j),g)e=.5*c;else{let a=Math.max(h.near,J.distanceToPoint(b.origin));e=L(h,a,l.resolution)}if(J.radius+=e,!1!==b.intersectsSphere(J)){if(null===k.boundingBox&&k.computeBoundingBox(),I.copy(k.boundingBox).applyMatrix4(j),g)f=.5*c;else{let a=Math.max(h.near,I.distanceToPoint(b.origin));f=L(h,a,l.resolution)}I.expandByScalar(f),!1!==b.intersectsBox(I)&&(g?function(a,d){let e=a.matrixWorld,f=a.geometry,g=f.attributes.instanceStart,h=f.attributes.instanceEnd,i=Math.min(f.instanceCount,g.count);for(let f=0;f<i;f++){G.start.fromBufferAttribute(g,f),G.end.fromBufferAttribute(h,f),G.applyMatrix4(e);let i=new o.cE,j=new o.cE;b.distanceSqToSegment(G.start,G.end,j,i),j.distanceTo(i)<.5*c&&d.push({point:j,pointOnLine:i,distance:b.origin.distanceTo(j),object:a,face:null,faceIndex:f,uv:null,[x]:null})}}(this,d):function(a,d,e){let f=d.projectionMatrix,g=a.material.resolution,h=a.matrixWorld,i=a.geometry,j=i.attributes.instanceStart,k=i.attributes.instanceEnd,l=Math.min(i.instanceCount,j.count),m=-d.near;b.at(1,D),D.w=1,D.applyMatrix4(d.matrixWorldInverse),D.applyMatrix4(f),D.multiplyScalar(1/D.w),D.x*=g.x/2,D.y*=g.y/2,D.z=0,E.copy(D),F.multiplyMatrices(d.matrixWorldInverse,h);for(let d=0;d<l;d++){if(B.fromBufferAttribute(j,d),C.fromBufferAttribute(k,d),B.w=1,C.w=1,B.applyMatrix4(F),C.applyMatrix4(F),B.z>m&&C.z>m)continue;if(B.z>m){let a=B.z-C.z,b=(B.z-m)/a;B.lerp(C,b)}else if(C.z>m){let a=C.z-B.z,b=(C.z-m)/a;C.lerp(B,b)}B.applyMatrix4(f),C.applyMatrix4(f),B.multiplyScalar(1/B.w),C.multiplyScalar(1/C.w),B.x*=g.x/2,B.y*=g.y/2,C.x*=g.x/2,C.y*=g.y/2,G.start.copy(B),G.start.z=0,G.end.copy(C),G.end.z=0;let i=G.closestPointToPointParameter(E,!0);G.at(i,H);let l=o.rB.lerp(B.z,C.z,i),n=l>=-1&&l<=1,p=E.distanceTo(H)<.5*c;if(n&&p){G.start.fromBufferAttribute(j,d),G.end.fromBufferAttribute(k,d),G.start.applyMatrix4(h),G.end.applyMatrix4(h);let c=new o.cE,f=new o.cE;b.distanceSqToSegment(G.start,G.end,f,c),e.push({point:f,pointOnLine:c,distance:b.origin.distanceTo(f),object:a,face:null,faceIndex:d,uv:null,[x]:null})}}}(this,h,d))}}onBeforeRender(a){let b=this.material.uniforms;b&&b.resolution&&(a.getViewport(y),this.material.uniforms.resolution.value.set(y.z,y.w))}}class N extends s{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(a){let b=a.length-3,c=new Float32Array(2*b);for(let d=0;d<b;d+=3)c[2*d]=a[d],c[2*d+1]=a[d+1],c[2*d+2]=a[d+2],c[2*d+3]=a[d+3],c[2*d+4]=a[d+4],c[2*d+5]=a[d+5];return super.setPositions(c),this}setColors(a,b=3){let c=a.length-b,d=new Float32Array(2*c);if(3===b)for(let e=0;e<c;e+=b)d[2*e]=a[e],d[2*e+1]=a[e+1],d[2*e+2]=a[e+2],d[2*e+3]=a[e+3],d[2*e+4]=a[e+4],d[2*e+5]=a[e+5];else for(let e=0;e<c;e+=b)d[2*e]=a[e],d[2*e+1]=a[e+1],d[2*e+2]=a[e+2],d[2*e+3]=a[e+3],d[2*e+4]=a[e+4],d[2*e+5]=a[e+5],d[2*e+6]=a[e+6],d[2*e+7]=a[e+7];return super.setColors(d,b),this}fromLine(a){let b=a.geometry;return this.setPositions(b.attributes.position.array),this}}class O extends M{constructor(a=new N,b=new w({color:0xffffff*Math.random()})){super(a,b),this.isLine2=!0,this.type="Line2"}}let P=e.forwardRef(function({points:a,color:b=0xffffff,vertexColors:c,linewidth:d,lineWidth:f,segments:g,dashed:i,...k},l){var m,o;let p=(0,j.f)(a=>a.size),q=e.useMemo(()=>g?new M:new O,[g]),[r]=e.useState(()=>new w),t=(null==c||null==(m=c[0])?void 0:m.length)===4?4:3,u=e.useMemo(()=>{let d=g?new s:new N,e=a.map(a=>{let b=Array.isArray(a);return a instanceof h.cE||a instanceof h.$i?[a.x,a.y,a.z]:a instanceof h.wq?[a.x,a.y,0]:b&&3===a.length?[a[0],a[1],a[2]]:b&&2===a.length?[a[0],a[1],0]:a});if(d.setPositions(e.flat()),c){b=0xffffff;let a=c.map(a=>a instanceof h.Es?a.toArray():a);d.setColors(a.flat(),t)}return d},[a,g,c,t]);return e.useLayoutEffect(()=>{q.computeLineDistances()},[a,q]),e.useLayoutEffect(()=>{i?r.defines.USE_DASH="":delete r.defines.USE_DASH,r.needsUpdate=!0},[i,r]),e.useEffect(()=>()=>{u.dispose(),r.dispose()},[u]),e.createElement("primitive",(0,n.f)({object:q,ref:l},k),e.createElement("primitive",{object:u,attach:"geometry"}),e.createElement("primitive",(0,n.f)({object:r,attach:"material",color:b,vertexColors:!!c,resolution:[p.width,p.height],linewidth:null!=(o=null!=d?d:f)?o:1,dashed:i,transparent:4===t},k)))});var Q=a.i(15638),R=a.i(10369),S=a.i(82325);let T=2.5*Math.PI/180;function U({showPaths:a=!1}){let b=(0,j.f)(a=>a.camera),c=(0,j.f)(a=>a.size),f=Math.round(c.width/Math.max(1,c.height)*10)/10,g=(0,e.useSyncExternalStore)(R.T.subscribe,R.T.get,R.T.get),{posCurve:n,tgtCurve:o,shots:p}=(0,e.useMemo)(()=>{let a=(0,Q.C)(f);return{shots:a,posCurve:new h.$7(a.map(a=>new h.cE(...a.position)),!1,"centripetal"),tgtCurve:new h.$7(a.map(a=>new h.cE(...a.target)),!1,"centripetal")}},[f]),q=(0,e.useMemo)(()=>n.getPoints(200),[n]),r=(0,e.useMemo)(()=>o.getPoints(200),[o]),s=(0,e.useRef)(new h.cE),t=(0,e.useRef)(new h.cE),u=(0,e.useRef)(new h.cE(...Q.J[0].target)),v=(0,e.useRef)(new h.wq),w=(0,e.useRef)(!1);return((0,i.f)((a,c)=>{let d=Math.min(c,.05),e=(0,Q.N)(S.$.progress,p);if(n.getPoint(e,s.current),o.getPoint(e,t.current),R.n.o>0){let a=R.n.o,b=f<.8;s.current.x-=(b?.4:.55)*a,s.current.z+=(b?1.3:.6)*a,t.current.x-=.45*a,b&&(t.current.y+=.75*a)}w.current||(b.position.copy(s.current),u.current.copy(t.current),w.current=!0);let h=(0,Q.b)((0,Q.p)(S.$.progress,p));if(g){b.position.copy(s.current),u.current.copy(t.current),b.lookAt(u.current),b.fov!==h&&(b.fov=h,b.updateProjectionMatrix());return}(0,m.f)(b.position,s.current,.35,d),(0,m.f)(u.current,t.current,.4,d),b.lookAt(u.current),(0,l.j)(v.current,[a.pointer.x,a.pointer.y],.6,d),b.rotateY(-v.current.x*T),b.rotateX(v.current.y*T*.6),(0,k.f)(b,"fov",h,.4,d)&&b.updateProjectionMatrix()}),a)?(0,d.jsxs)("group",{children:[(0,d.jsx)(P,{points:q,color:"#d9a441",lineWidth:1,transparent:!0,opacity:.6}),(0,d.jsx)(P,{points:r,color:"#6fa8dc",lineWidth:1,transparent:!0,opacity:.6}),p.map((a,b)=>(0,d.jsxs)("mesh",{position:a.position,children:[(0,d.jsx)("sphereGeometry",{args:[.06,8,8]}),(0,d.jsx)("meshBasicMaterial",{color:"#d9a441"})]},b))]}):null}var V=a.i(78967),W=a.i(16985),X=a.i(33172),Y=a.i(31162),Z=a.i(85435),$=a.i(63219);function _(){let a=(0,X.S)(),b=V.Y.centerY+V.Y.height/2,c=b-V.Y.floorY+.06,e=(b+V.Y.floorY)/2+.03;return(0,d.jsxs)("group",{children:[(0,d.jsx)("mesh",{position:[0,e,V.Y.backZ-.01],material:a.linen,receiveShadow:!0,children:(0,d.jsx)("boxGeometry",{args:[V.Y.width,c,.03]})}),[-V.Y.width/2,0,V.Y.width/2].map((b,f)=>(0,d.jsx)($.f,{args:[1===f?.06:.09,c,V.Y.depth],radius:.012,smoothness:2,position:[b,e,-.1],material:a.walnutVert,castShadow:!0,receiveShadow:!0},f)),V.P.map((b,c)=>(0,d.jsx)($.f,{args:[V.Y.width,.06,V.Y.depth],radius:.012,smoothness:2,position:[0,b-.03,-.1],material:a.walnut,castShadow:!0,receiveShadow:!0},c)),(0,d.jsx)($.f,{args:[V.Y.width+.16,.09,V.Y.depth+.1],radius:.02,smoothness:3,position:[0,b+.045,-.07],material:a.walnut,castShadow:!0,receiveShadow:!0}),(0,d.jsx)("mesh",{position:[0,(V.Y.floorY+V.P[2]-.06)/2,-.16],material:a.walnut,receiveShadow:!0,children:(0,d.jsx)("boxGeometry",{args:[V.Y.width-.12,V.P[2]-.06-V.Y.floorY,V.Y.depth-.12]})}),V.W.filter(a=>a.faceOut).map(b=>(0,d.jsx)($.f,{args:[.98,.07,.035],radius:.01,smoothness:2,position:[b.position[0],V.P[b.row]+.035,.2],material:a.walnut,castShadow:!0},b.edition.id)),V.P.flatMap((b,c)=>V.e.map((e,f)=>{let g=Math.min(V.q[c][f]+.008,V.e[f]+V.z-.1);return(0,d.jsxs)("group",{position:[g,b,-.12],children:[(0,d.jsx)("mesh",{material:a.brass,position:[0,.27,0],castShadow:!0,children:(0,d.jsx)("boxGeometry",{args:[.012,.54,.36]})}),(0,d.jsx)("mesh",{material:a.brass,position:[-.09,.003,0],castShadow:!0,children:(0,d.jsx)("boxGeometry",{args:[.18,.006,.36]})})]},`${c}-${f}`)}))]})}function aa(){let a=(0,X.S)(),[b,c,f]=V.y.table.position,[g,i,j]=V.y.table.size,k=c+i/2,l=k-i-V.Y.floorY,m=(0,e.useMemo)(()=>{let a=new h.cE(...V.y.book.position),b=new h.FS(V.y.book.rotation[0],0,0),c=new h.cE(0,0,-1).applyEuler(b),d=new h.cE(0,1,0).applyEuler(b),e=a.clone().addScaledVector(c,.06),f=a.clone().addScaledVector(d,-.52).addScaledVector(c,-.02),g=e.clone().addScaledVector(d,.3).addScaledVector(c,.012),i=new h.cE(g.x,k,g.z-.38),j=i.clone().sub(g),l=new h.as().setFromUnitVectors(new h.cE(0,1,0),j.clone().normalize());return{board:e,ledge:f,strutMid:g.clone().add(i).multiplyScalar(.5),strutLen:j.length(),strutQ:l}},[k]),n=(0,e.useMemo)(()=>{let a=new h.cE(...V.y.lamp.base),b=new h.cE(...V.y.lamp.shade),c=new h.cE(a.x,b.y+.2,a.z),d=b.clone().add(new h.cE(0,.1,0)).sub(c),e=new h.as().setFromUnitVectors(new h.cE(0,1,0),d.clone().normalize()),f=new h.cE(...V.y.book.position).sub(b).normalize(),g=new h.as().setFromUnitVectors(new h.cE(0,-1,0),f);return{base:a,shade:b,elbow:c,armMid:c.clone().addScaledVector(d,.5),armLen:d.length(),armQ:e,shadeQ:g}},[]),o=(0,e.useMemo)(()=>new h.aV({color:"#fff3dc",emissive:"#ffcf8a",emissiveIntensity:4,roughness:.4}),[]);return(0,e.useEffect)(()=>()=>o.dispose(),[o]),(0,d.jsxs)("group",{children:[(0,d.jsx)($.f,{args:[g,i,j],radius:.015,smoothness:3,position:[b,c,f],material:a.walnut,castShadow:!0,receiveShadow:!0}),[-1,1].flatMap(c=>[-1,1].map(e=>(0,d.jsx)("mesh",{position:[b+c*(g/2-.12),V.Y.floorY+l/2,f+e*(j/2-.1)],material:a.walnutVert,castShadow:!0,children:(0,d.jsx)("cylinderGeometry",{args:[.028,.018,l,16]})},`${c}${e}`))),(0,d.jsx)($.f,{args:[.62,.86,.022],radius:.008,smoothness:2,position:m.board,rotation:[V.y.book.rotation[0],0,0],material:a.walnut,castShadow:!0,receiveShadow:!0}),(0,d.jsx)($.f,{args:[.68,.035,.11],radius:.008,smoothness:2,position:m.ledge,rotation:[V.y.book.rotation[0],0,0],material:a.walnut,castShadow:!0}),(0,d.jsx)("mesh",{position:m.strutMid,quaternion:m.strutQ,material:a.walnutVert,castShadow:!0,children:(0,d.jsx)("cylinderGeometry",{args:[.012,.012,m.strutLen,10]})}),(0,d.jsx)("mesh",{position:[n.base.x,k+.012,n.base.z],material:a.brass,castShadow:!0,children:(0,d.jsx)("cylinderGeometry",{args:[.1,.11,.024,40]})}),(0,d.jsx)("mesh",{position:[n.base.x,(k+n.elbow.y)/2,n.base.z],material:a.brass,castShadow:!0,children:(0,d.jsx)("cylinderGeometry",{args:[.009,.009,n.elbow.y-k,12]})}),(0,d.jsx)("mesh",{position:n.armMid,quaternion:n.armQ,material:a.brass,castShadow:!0,children:(0,d.jsx)("cylinderGeometry",{args:[.008,.008,n.armLen,12]})}),(0,d.jsx)("mesh",{position:n.elbow,material:a.brass,children:(0,d.jsx)("sphereGeometry",{args:[.016,16,12]})}),(0,d.jsxs)("group",{position:n.shade,quaternion:n.shadeQ,children:[(0,d.jsx)("mesh",{material:a.brass,children:(0,d.jsx)("cylinderGeometry",{args:[.055,.16,.2,48,1,!0]})}),(0,d.jsx)("mesh",{position:[0,.1,0],material:a.brass,children:(0,d.jsx)("cylinderGeometry",{args:[.055,.055,.01,32]})}),(0,d.jsx)("mesh",{position:[0,-.02,0],material:o,children:(0,d.jsx)("sphereGeometry",{args:[.032,20,14]})})]})]})}var ab=a.i(43257),ac=a.i(48455);let ad=(0,R.p)()?1024:2048;function ae(){let a=(0,e.useRef)(null),b=(0,e.useRef)(null);return(0,e.useEffect)(()=>{let c=a.current;c.target.position.set(.4,.2,0),c.parent?.add(c.target);let d=b.current,e=new h.t;return e.position.set(...V.y.book.position),d.parent?.add(e),d.target=e,()=>{c.target.removeFromParent(),e.removeFromParent()}},[]),(0,i.f)(()=>{let c=S.$.progress;if(a.current){let b=-1.25+1.9*(0,S.j)(c,.18,.46);a.current.position.set(10*Math.sin(b),6.5-1.5*(0,S.j)(c,.18,.46),10*Math.cos(b)),a.current.intensity=2.6-.9*(0,S.j)(c,.5,.62)+.9*(0,S.j)(c,.9,1)-.6*(0,S.j)(c,.72,.8)*(1-(0,S.j)(c,.88,.95))}b.current&&(b.current.intensity=1.5+6.5*(0,S.j)(c,.7,.8)-3*(0,S.j)(c,.9,1))}),(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(ab.f,{resolution:256,frames:1,environmentIntensity:.85,children:[(0,d.jsx)(ac.f,{form:"rect",intensity:2.2,color:"#fff1df",position:[-6,5,7],scale:[9,5,1],target:[0,0,0]}),(0,d.jsx)(ac.f,{form:"rect",intensity:.5,color:"#d5e4e6",position:[2,-1,10],scale:[12,1.5,1],target:[0,0,0]}),(0,d.jsx)(ac.f,{form:"rect",intensity:3,color:"#ffe6c7",position:[-5,2,-5],scale:[.6,9,1],target:[0,0,0]}),(0,d.jsx)(ac.f,{form:"rect",intensity:3,color:"#ffe6c7",position:[6,2,-4],scale:[.6,9,1],target:[0,0,0]}),(0,d.jsx)(ac.f,{form:"circle",intensity:4,color:"#f2b35e",position:[5,3,5],scale:1.6,target:[0,0,0]}),(0,d.jsx)(ac.f,{form:"rect",intensity:.35,color:"#f6f2ea",position:[0,9,2],"rotation-x":Math.PI/2,scale:[14,8,1]})]}),(0,d.jsx)("directionalLight",{ref:a,color:"#ffe9cf",intensity:2.6,position:[-9,6.5,3],castShadow:!0,"shadow-mapSize":[ad,ad],"shadow-bias":-4e-4,"shadow-normalBias":.025,"shadow-camera-left":-7,"shadow-camera-right":7,"shadow-camera-top":6,"shadow-camera-bottom":-4,"shadow-camera-near":1,"shadow-camera-far":30}),(0,d.jsx)("spotLight",{ref:b,position:V.y.lamp.shade,color:"#ffc77d",intensity:3,angle:.75,penumbra:.85,distance:7,decay:2,castShadow:!0,"shadow-mapSize":[ad/2,ad/2],"shadow-bias":-6e-4})]})}let af=`
  float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vnoise(vec3 x){
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++){ s += a * vnoise(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }
`,ag=`
  varying vec2 vUv; varying vec3 vWorld; varying vec3 vNormalW; varying vec3 vViewDir;
  void main(){
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - w.xyz);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,ah=`
  uniform float uTime, uProgress, uVelocity, uIntensity;
  uniform vec3 uColor;
  varying vec2 vUv; varying vec3 vWorld; varying vec3 vNormalW; varying vec3 vViewDir;
  ${af}
  void main(){
    float facing = abs(dot(normalize(vNormalW), normalize(vViewDir)));
    float core = pow(facing, 2.4);
    float along = vUv.y;
    float fall = smoothstep(0.0, 0.08, along) * (1.0 - smoothstep(0.62, 1.0, along)) * mix(1.0, 0.5, along);
    vec3 q = vWorld * 0.55 + vec3(uProgress * 2.4, uTime * 0.035, -uTime * 0.02);
    q.y += uVelocity * 1.2;
    float haze = fbm(q);
    float streak = smoothstep(0.35, 0.95, vnoise(vec3(vUv.x * 26.0, along * 2.0 - uTime * 0.05, uProgress * 3.0)));
    float density = (0.45 + 1.0 * haze) * (0.7 + 0.4 * streak);
    float a = core * fall * density * uIntensity * (1.0 + abs(uVelocity) * 0.6);
    gl_FragColor = vec4(uColor * a, 1.0);
  }
`,ai=`
  attribute float aSeed;
  uniform float uTime, uProgress, uVelocity, uPixelRatio, uSize;
  uniform vec3 uBoxMin, uBoxSize;
  uniform vec3 uShaftO[2]; uniform vec3 uShaftD[2]; uniform vec4 uShaftP[2];
  varying float vLight; varying float vTwinkle;

  float shaftLight(vec3 p, vec3 o, vec3 d, vec4 s){
    vec3 op = p - o;
    float t = dot(op, d);
    float r = mix(s.y, s.z, clamp(t / s.x, 0.0, 1.0));
    float dist = length(op - d * t);
    return (1.0 - smoothstep(r * 0.5, r, dist)) * step(0.0, t) * step(t, s.x) * s.w;
  }

  void main(){
    vec3 p = position;
    float t = uTime * (0.08 + 0.08 * aSeed);
    p.x += sin(t + aSeed * 40.0) * 0.4;
    p.z += cos(t * 0.8 + aSeed * 23.0) * 0.3;
    // Slow settle, wrapped in the room box; a scroll flick kicks the air.
    float drop = uTime * 0.025 * (0.3 + aSeed) + uVelocity * 0.5 * aSeed + uProgress * 1.5;
    p.y = uBoxMin.y + mod(p.y - uBoxMin.y - drop, uBoxSize.y);

    vLight = 0.035 + shaftLight(p, uShaftO[0], uShaftD[0], uShaftP[0]) + shaftLight(p, uShaftO[1], uShaftD[1], uShaftP[1]);
    vTwinkle = 0.55 + 0.45 * sin(uTime * (0.8 + aSeed * 2.5) + aSeed * 50.0);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.4 + aSeed) * uPixelRatio * (1.0 + abs(uVelocity) * 0.5) / max(0.5, -mv.z);
  }
`,aj=`
  uniform vec3 uColor;
  varying float vLight; varying float vTwinkle;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vLight * vTwinkle;
    if (a < 0.003) discard;
    gl_FragColor = vec4(uColor * a, 1.0);
  }
`;function ak(a){let b=new h.o1(a.rFar,a.rNear,a.length,48,24,!0);b.translate(0,a.length/2,0),b.rotateX(Math.PI/2);let c=new h.Zg({vertexShader:ag,fragmentShader:ah,uniforms:{uTime:{value:0},uProgress:{value:0},uVelocity:{value:0},uIntensity:{value:0},uColor:{value:new h.Es(a.color)}},transparent:!0,depthWrite:!1,blending:h.tq}),d=new h.kE(b,c);return d.position.copy(a.origin),d.lookAt(a.origin.clone().add(a.dir)),d.renderOrder=10,d}function al(){let a=(0,j.f)(a=>a.gl),{window:b,lamp:c,dust:f,dispose:g}=(0,e.useMemo)(()=>{let a=new h.cE(-8.5,8.5,6.5),b=new h.cE(.8,-.6,0),c=new h.cE(...V.y.lamp.shade),d=new h.cE(...V.y.book.position).add(new h.cE(0,-.4,0)),e={origin:a,dir:b.clone().sub(a).normalize(),length:b.distanceTo(a)+2,rNear:.9,rFar:3.4,color:"#ffdcae"},f={origin:c,dir:d.clone().sub(c).normalize(),length:d.distanceTo(c)+.3,rNear:.1,rFar:.62,color:"#ffc070"},g=ak(e),i=ak(f),j=(0,R.p)()?900:1800,k=new h.cE(-6.5,-2.6,-.4),l=new h.cE(13.5,7.5,8.5),m=new Float32Array(3*j),n=new Float32Array(j);for(let a=0;a<j;a++)m[3*a]=k.x+Math.random()*l.x,m[3*a+1]=k.y+Math.random()*l.y,m[3*a+2]=k.z+Math.random()*l.z,n[a]=Math.random();let o=new h.ld;o.setAttribute("position",new h.f5(m,3)),o.setAttribute("aSeed",new h.f5(n,1));let p=new h.Zg({vertexShader:ai,fragmentShader:aj,uniforms:{uTime:{value:0},uProgress:{value:0},uVelocity:{value:0},uPixelRatio:{value:1},uSize:{value:22},uBoxMin:{value:k},uBoxSize:{value:l},uShaftO:{value:[e.origin,f.origin]},uShaftD:{value:[e.dir,f.dir]},uShaftP:{value:[new h.$i(e.length,e.rNear,e.rFar,1),new h.$i(f.length,f.rNear,f.rFar,0)]},uColor:{value:new h.Es("#ffe2b8")}},transparent:!0,depthWrite:!1,blending:h.tq});return o.boundingSphere=null,o.computeBoundingSphere(),o.boundingSphere.radius+=4,{window:g,lamp:i,dust:{geometry:o,material:p},dispose:()=>{[g,i].forEach(a=>{a.geometry.dispose(),a.material.dispose()}),o.dispose(),p.dispose()}}},[]);return(0,e.useEffect)(()=>g,[g]),(0,i.f)(()=>{let d=S.$.progress,e=(.5+.3*(0,S.j)(d,0,.2))*(1-.8*(0,S.j)(d,.38,.56))+.32*(0,S.j)(d,.9,1),g=.08+.85*(0,S.j)(d,.7,.8)-.4*(0,S.j)(d,.9,1);for(let[a,f]of[[b,e],[c,g]]){let b=a.material.uniforms;b.uTime.value=S.$.time,b.uProgress.value=d,b.uVelocity.value=S.$.velocity,b.uIntensity.value=f}let h=f.material.uniforms;h.uTime.value=S.$.time,h.uProgress.value=d,h.uVelocity.value=S.$.velocity,h.uPixelRatio.value=a.getPixelRatio(),h.uShaftP.value[0].w=1.6*e,h.uShaftP.value[1].w=2*g}),(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("primitive",{object:b}),(0,d.jsx)("primitive",{object:c}),(0,d.jsx)("points",{geometry:f.geometry,material:f.material,renderOrder:11,frustumCulled:!1})]})}function am(){return(0,d.jsxs)(X.e,{children:[(0,d.jsx)(ae,{}),(0,d.jsx)(ao,{}),(0,d.jsx)(_,{}),(0,d.jsx)(ap,{}),(0,d.jsx)(aa,{}),(0,d.jsx)(al,{}),(0,d.jsx)(an,{})]})}function an(){let{gl:a,scene:b,camera:c}=(0,j.f)();return(0,e.useEffect)(()=>{R.i.set(.7);let d=!1;return a.compileAsync(b,c).catch(()=>void 0).then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>!d&&R.i.set(1)))),()=>{d=!0}},[a,b,c]),null}function ao(){let a=(0,X.S)();return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("mesh",{"rotation-x":-Math.PI/2,"position-y":V.Y.floorY,material:a.floor,receiveShadow:!0,children:(0,d.jsx)("planeGeometry",{args:[40,40]})}),(0,d.jsx)("mesh",{position:[0,4,-6],material:a.plaster,receiveShadow:!0,children:(0,d.jsx)("planeGeometry",{args:[60,20]})})]})}function ap(){let a=(0,e.useRef)([]),b=(0,e.useSyncExternalStore)(R.P.subscribe,R.P.get,R.P.get),c=(0,e.useMemo)(()=>V.W.filter(a=>a.edition.category===V.o&&!a.faceOut),[]),f=(0,e.useMemo)(()=>V.W.filter(a=>!c.includes(a)),[c]);return(0,i.f)(()=>{let b=S.$.progress,d=(0,S.j)(b,.7,.78),e=(c.length-1)/2;c.forEach((c,f)=>{let g=a.current[f];if(!g)return;let h=(0,S.j)(b,.47+.025*f,.59+.025*f)*(1-d),i=h*h*(3-2*h),j=f-e;g.position.set(c.position[0]+.3*j*i,c.position[1]+.1*i-.03*Math.abs(j)*i,c.position[2]+(.8+.1*f)*i),g.rotation.set(0,-.42*j*i,.05*j*i)})}),(0,d.jsxs)(d.Fragment,{children:[f.map(a=>(0,d.jsx)(Z.f,{edition:a.edition,position:a.position,rotation:a.rotation,visible:a.edition.id!==b},a.edition.id)),c.map((c,e)=>(0,d.jsx)(Z.f,{edition:c.edition,position:c.position,visible:c.edition.id!==b,ref:b=>{a.current[e]=b;let d=`macro-${e}`,f=c.size[1]/2+.05;b?R.a.set(d,{object:b,offset:new h.cE(0,f,0)}):R.a.delete(d)}},c.edition.id)),(0,d.jsx)(at,{id:b},b)]})}let aq=!0,ar=new h.cE(...V.y.book.position),as=new h.as().setFromEuler(new h.FS(...V.y.book.rotation));function at({id:a}){let b=(0,e.useRef)(null),c=W.O.find(b=>b.id===a),f=(0,e.useMemo)(()=>{let b=V.W.find(b=>b.edition.id===a),c=new h.cE(...b.position).add(new h.cE(0,.05,.75)),d=ar.clone(),e=c.clone().lerp(d,.5).add(new h.cE(0,1.1,1));return{p0:c,p1:e,p2:d,q0:new h.as().setFromEuler(new h.FS(...b.rotation))}},[a]),g=(0,e.useRef)({x:aq||R.T.get()?1:0,v:0});(0,e.useEffect)(()=>{aq=!1},[]);let j=(0,e.useMemo)(()=>({a:new h.cE,b:new h.cE,q:new h.as,wob:new h.as,axis:new h.cE(1,0,0)}),[]);return(0,i.f)((a,c)=>{let d=b.current;if(!d)return;let e=g.current,h=Math.min(c,1/30),i=1.1*Math.sqrt(34);for(let a=0;a<2;a++)e.v+=(-34*(e.x-1)-i*e.v)*(h/2),e.x+=e.v*(h/2);let k=Math.min(Math.max(e.x,0),1),{p0:l,p1:m,p2:n,q0:o}=f;j.a.copy(l).multiplyScalar((1-k)*(1-k)),j.b.copy(m).multiplyScalar(2*(1-k)*k),d.position.copy(j.a).add(j.b).add(j.b.copy(n).multiplyScalar(k*k)),j.q.slerpQuaternions(o,as,k*k*(3-2*k));let p=e.x-1;j.wob.setFromAxisAngle(j.axis,-(.9*p)+.012*Math.sin(.4*S.$.time)),d.quaternion.copy(j.wob).multiply(j.q)}),(0,d.jsxs)("group",{ref:b,children:[(0,d.jsx)(Z.f,{edition:c}),(0,d.jsx)(Y.f,{edition:c})]})}function au(){let a=(0,j.f)(a=>a.camera),b=(0,j.f)(a=>a.size),c=(0,e.useMemo)(()=>new h.cE,[]);return(0,i.f)(()=>{let d=S.$.progress,e=(0,S.j)(d,.55,.6)*(1-(0,S.j)(d,.67,.7));R.a.forEach((d,f)=>{let g=R.Z.get(f);if(!g)return;c.copy(d.offset),d.object.localToWorld(c),c.project(a);let h=c.z>1,i=(.5*c.x+.5)*b.width,j=(-(.5*c.y)+.5)*b.height;g.style.transform=`translate3d(${i.toFixed(1)}px, ${j.toFixed(1)}px, 0)`,g.style.opacity=h?"0":e.toFixed(3),g.style.visibility=e>.001&&!h?"visible":"hidden"})}),null}var av=a.i(53983);a.s(["default",0,function({debug:a}){let b=function(){let[a,b]=(0,e.useState)(!1);return(0,e.useEffect)(()=>{let a=getComputedStyle(document.documentElement),c=a.getPropertyValue("--font-instrument-serif").trim(),d=a.getPropertyValue("--font-jetbrains-mono").trim();Promise.all([document.fonts.load(`48px ${c}`),document.fonts.load(`500 24px ${d}`)]).catch(()=>void 0).then(()=>document.fonts.ready).then(()=>{R.i.set(.25),b(!0)})},[]),a}(),[c]=(0,e.useState)(R.p),[i,j]=(0,e.useState)(c?1.5:2);return(0,d.jsx)("div",{className:"fixed inset-0 pointer-events-none","aria-hidden":!0,children:(0,d.jsxs)(g.f,{dpr:i,eventSource:"u">typeof document?document.body:void 0,eventPrefix:"client",shadows:"percentage",gl:{antialias:!0,toneMapping:h.c2,toneMappingExposure:1.15,outputColorSpace:h.nj},camera:{position:Q.J[0].position,fov:(0,Q.b)(Q.J[0].lens),near:.1,far:120},children:[(0,d.jsx)("color",{attach:"background",args:["#0c1517"]}),(0,d.jsx)("fog",{attach:"fog",args:["#0c1517",18,48]}),b&&(0,d.jsx)(am,{}),(0,d.jsx)(U,{showPaths:a}),(0,d.jsx)(au,{}),(0,d.jsx)(f.f,{bounds:()=>[45,58],flipflops:3,onDecline:()=>j(a=>Math.max(1,a-.5)),onIncline:()=>j(a=>Math.min(c?1.5:2,a+.5)),onFallback:()=>j(1)}),b&&(0,d.jsx)(av.f,{multisampling:4*!c}),a&&(0,d.jsx)("gridHelper",{args:[80,40,"#2c2c30","#232326"],"position-y":-2.59})]})})}],74604)},9735,function(a){a.n(a.i(74604))}]);