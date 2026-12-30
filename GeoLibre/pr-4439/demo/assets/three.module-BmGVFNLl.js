import{$n as Ii,An as yi,Ar as Ut,At as Oi,Bn as Fi,C as Nt,Cr as at,D as ot,Dr as Ze,Er as Bi,Fn as Gi,Fr as It,H as In,I as yt,It as Hi,L as Ot,Lt as st,Mr as mn,Mt as Vi,N as Wi,Nn as ki,Nr as zi,Nt as Ft,O as qn,On as lt,Or as ct,P as Bt,Pn as Xi,Pr as ke,Qt as Ki,R as Gt,Rt as Yi,S as qi,Sr as Cn,St as yn,Tr as Zi,Tt as $i,Un as Fn,Vn as ft,Zt as Ht,_r as Ke,ar as Qi,b as Vt,bt as Ne,c as Ji,cr as Wn,d as dt,dt as ji,fr as Zn,ft as Wt,gr as _n,hr as er,i as nr,jr as kt,jt as On,k as kn,kn as tr,kr as zt,l as Xt,lt as ut,m as Je,mr as ir,nt as rr,or as ar,p as $e,pr as or,qt as sr,s as pt,sr as lr,st as bn,ur as ht,ut as cr,vr as vn,w as fr,wr as mt,wt as dr,x as Kt,xr as Yt,xt as Bn,y as _t,z as ur,zt as qt}from"./three.core-vHt6kCov.js";function Zt(){let e=null,t=!1,n=null,i=null;function d(l,u){i=e.requestAnimationFrame(d),n(l,u)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(d),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(l){n=l},setContext:function(l){e=l}}}function pr(e){const t=new WeakMap;function n(C,w){const I=C.array,O=C.usage,v=I.byteLength,b=e.createBuffer();e.bindBuffer(w,b),e.bufferData(w,I,O),C.onUploadCallback();let T;if(I instanceof Float32Array)T=e.FLOAT;else if(typeof Float16Array<"u"&&I instanceof Float16Array)T=e.HALF_FLOAT;else if(I instanceof Uint16Array)T=e.UNSIGNED_SHORT;else if(I instanceof Int16Array)T=e.SHORT;else if(I instanceof Uint32Array)T=e.UNSIGNED_INT;else if(I instanceof Int32Array)T=e.INT;else if(I instanceof Int8Array)T=e.BYTE;else if(I instanceof Uint8Array)T=e.UNSIGNED_BYTE;else if(I instanceof Uint8ClampedArray)T=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+I);return{buffer:b,type:T,bytesPerElement:I.BYTES_PER_ELEMENT,version:C.version,size:v}}function i(C,w,I){const O=w.array,v=w.updateRanges;if(e.bindBuffer(I,C),v.length===0)e.bufferSubData(I,0,O);else{v.sort(d);let b=0;for(let T=1;T<v.length;T++){const G=v[b],c=v[T];c.start<=G.start+G.count+1?G.count=Math.max(G.count,c.start+c.count-G.start):(++b,v[b]=c)}v.length=b+1;for(let T=0,G=v.length;T<G;T++){const c=v[T];e.bufferSubData(I,c.start*O.BYTES_PER_ELEMENT,O,c.start,c.count)}w.clearUpdateRanges()}w.onUploadCallback()}function d(C,w){return C.start-w.start}function l(C){return C.isInterleavedBufferAttribute&&(C=C.data),t.get(C)}function u(C){C.isInterleavedBufferAttribute&&(C=C.data);const w=t.get(C);w&&(e.deleteBuffer(w.buffer),t.delete(C))}function A(C,w){if(C.isInterleavedBufferAttribute&&(C=C.data),C.isGLBufferAttribute){const O=t.get(C);(!O||O.version<C.version)&&t.set(C,{buffer:C.buffer,type:C.type,bytesPerElement:C.elementSize,version:C.version});return}const I=t.get(C);if(I===void 0)t.set(C,n(C,w));else if(I.version<C.version){if(I.size!==C.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(I.buffer,C,w),I.version=C.version}}return{get:l,remove:u,update:A}}var we={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},$n=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Kt(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pt(5,5,5),d=new Fn({name:"CubemapFromEquirect",uniforms:mt(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});d.uniforms.tEquirect.value=t;const l=new yn(i,d),u=t.minFilter;return t.minFilter===1008&&(t.minFilter=bn),new _t(1,10,this).update(e,l),t.minFilter=u,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const d=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,i);e.setRenderTarget(d)}},$t=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _t(1,10,null),this._boxMesh=new yn(new pt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jt(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qt(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const i=this._boxMesh,d=this._cubeCamera;i.material=n,d.renderTarget=e,d.activeMipmapLevel=t;const l=e.width>>t;e.viewport.set(0,0,l,l),d.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jt(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qt(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Qn(e,t,n){return new $n(e,{minFilter:ut,generateMipmaps:t,type:In,colorSpace:ji,depthBuffer:n})}function Gn(e,t,n){return new Fn({name:e,uniforms:t,vertexShader:we.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Qt(e){return Gn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Jt(e){return Gn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hr=256,jt=256,mr=512,_r=class{constructor(e){this._cubeMapGenerator=new $t(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const i=t*9-1,d=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,l=Math.min(Math.max(ct(6/d),16),hr),u=Math.min(2*l,jt),A=2/u,C=2/l,w=Math.max(Math.sqrt(Math.max(d*d-C*C/3-A*A/6,0)),.25*C);n!==null&&n.width!==l&&(n.dispose(),n=null),n===null&&(n=Qn(l,!1,!1),n.texture.minFilter=bn);const I=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vr());const O=this._blurMaterial.uniforms;return O.envMap.value=I.texture,O.falloff.value=-.5/(w*w),O.level.value=Math.log2(I.width/u),O.sourceSize.value=u,O.radius.value=l>16?Math.ceil(4*w/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,i=Math.min(Math.max(ct(n),jt),mr);return this._sourceTarget!==null&&this._sourceTarget.width!==i&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qn(i,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function vr(){return Gn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ce={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new _n(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new _n(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Ln={basic:{uniforms:mn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:mn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:mn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:mn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:mn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new $e(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:mn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:mn([ce.points,ce.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:mn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:mn([ce.common,ce.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:mn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:mn([ce.sprite,ce.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:mn([ce.common,ce.displacementmap,{referencePosition:{value:new Ke},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:mn([ce.lights,ce.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Ln.physical={uniforms:mn([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new _n(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new _n},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new _n},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Jn={r:0,b:0,g:0},gr=new Bn,ei=new Ne;ei.set(-1,0,0,0,1,0,0,0,1);function Sr(e,t,n,i,d,l){const u=new $e(0);let A=d===!0?0:1,C,w,I=null,O=0,v=null,b=new WeakMap,T=null;function G(R){let g=R.isScene===!0?R.background:null;if(g&&g.isTexture){const r=g.mapping;(r===301||r===302||r===303||r===304)&&R.backgroundBlurriness>0&&g.isPMREMTexture===!1?g=c(R):g=t.get(g)}return g}function c(R){const g=R.background;let r=b.get(R);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener("dispose",r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},b.set(R,r));const h=R.backgroundBlurriness;if(r.texture!==g||r.version!==g.pmremVersion||r.blurriness!==h){const D=g.image;if(!(D&&(g.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;T===null&&(T=new _r(e)),r.renderTarget=T.fromTexture(g,h,r.renderTarget),r.texture!==g&&(r.texture!==null&&r.texture.removeEventListener("dispose",r.onTextureDispose),g.addEventListener("dispose",r.onTextureDispose),r.texture=g),r.version=g.pmremVersion,r.blurriness=h}return r.renderTarget.texture}function s(R){let g=!1;const r=G(R);r===null?F(u,A):r&&r.isColor&&(F(r,1),g=!0);const h=e.xr.getEnvironmentBlendMode();h==="additive"?n.buffers.color.setClear(0,0,0,1,l):h==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,l),(e.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(R,g){const r=G(g);r&&r.isCubeTexture?(w===void 0&&(w=new yn(new pt(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:mt(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),w.geometry.deleteAttribute("normal"),w.geometry.deleteAttribute("uv"),w.onBeforeRender=function(h,D,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(w.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(w)),w.material.uniforms.envMap.value=r,w.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,w.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,w.material.uniforms.backgroundRotation.value.setFromMatrix4(gr.makeRotationFromEuler(g.backgroundRotation)).transpose(),r.isRenderTargetTexture===!1&&w.material.uniforms.backgroundRotation.value.premultiply(ei),w.material.toneMapped=Je.getTransfer(r.colorSpace)!==ft,(I!==r||O!==r.version||v!==e.toneMapping)&&(w.material.needsUpdate=!0,I=r,O=r.version,v=e.toneMapping),w.layers.enableAll(),R.unshift(w,w.geometry,w.material,0,0,null)):r&&r.isTexture&&(C===void 0&&(C=new yn(new qt(2,2),new Fn({name:"BackgroundMaterial",uniforms:mt(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),C.geometry.deleteAttribute("normal"),Object.defineProperty(C.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(C)),C.material.uniforms.t2D.value=r,C.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,C.material.toneMapped=Je.getTransfer(r.colorSpace)!==ft,r.matrixAutoUpdate===!0&&r.updateMatrix(),C.material.uniforms.uvTransform.value.copy(r.matrix),(I!==r||O!==r.version||v!==e.toneMapping)&&(C.material.needsUpdate=!0,I=r,O=r.version,v=e.toneMapping),C.layers.enableAll(),R.unshift(C,C.geometry,C.material,0,0,null))}function F(R,g){R.getRGB(Jn,Ut(e)),n.buffers.color.setClear(Jn.r,Jn.g,Jn.b,g,l)}function S(){w!==void 0&&(w.geometry.dispose(),w.material.dispose(),w=void 0),C!==void 0&&(C.geometry.dispose(),C.material.dispose(),C=void 0),b=new WeakMap,T!==null&&(T.dispose(),T=null)}return{getClearColor:function(){return u},setClearColor:function(R,g=1){u.set(R),A=g,F(u,A)},getClearAlpha:function(){return A},setClearAlpha:function(R){A=R,F(u,A)},render:s,addToRenderList:M,dispose:S}}function Er(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},d=v(null);let l=d,u=!1;function A(y,W,N,V,Y){let j=!1;const B=O(y,V,N,W);l!==B&&(l=B,w(l.object)),j=b(y,V,N,Y),j&&T(y,V,N,Y),Y!==null&&t.update(Y,e.ELEMENT_ARRAY_BUFFER),(j||u)&&(u=!1,S(y,W,N,V),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function C(){return e.createVertexArray()}function w(y){return e.bindVertexArray(y)}function I(y){return e.deleteVertexArray(y)}function O(y,W,N,V){const Y=V.wireframe===!0;let j=i[W.id];j===void 0&&(j={},i[W.id]=j);const B=y.isInstancedMesh===!0?y.id:0;let ee=j[B];ee===void 0&&(ee={},j[B]=ee);let z=ee[N.id];z===void 0&&(z={},ee[N.id]=z);let Q=z[Y];return Q===void 0&&(Q=v(C()),z[Y]=Q),Q}function v(y){const W=[],N=[],V=[];for(let Y=0;Y<n;Y++)W[Y]=0,N[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:N,attributeDivisors:V,object:y,attributes:{},index:null}}function b(y,W,N,V){const Y=l.attributes,j=W.attributes;let B=0;const ee=N.getAttributes();for(const z in ee)if(ee[z].location>=0){const Q=Y[z];let xe=j[z];if(xe===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(xe=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(xe=y.instanceColor)),Q===void 0||Q.attribute!==xe||xe&&Q.data!==xe.data)return!0;B++}return l.attributesNum!==B||l.index!==V}function T(y,W,N,V){const Y={},j=W.attributes;let B=0;const ee=N.getAttributes();for(const z in ee)if(ee[z].location>=0){let Q=j[z];Q===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));const xe={};xe.attribute=Q,Q&&Q.data&&(xe.data=Q.data),Y[z]=xe,B++}l.attributes=Y,l.attributesNum=B,l.index=V}function G(){const y=l.newAttributes;for(let W=0,N=y.length;W<N;W++)y[W]=0}function c(y){s(y,0)}function s(y,W){const N=l.newAttributes,V=l.enabledAttributes,Y=l.attributeDivisors;N[y]=1,V[y]===0&&(e.enableVertexAttribArray(y),V[y]=1),Y[y]!==W&&(e.vertexAttribDivisor(y,W),Y[y]=W)}function M(){const y=l.newAttributes,W=l.enabledAttributes;for(let N=0,V=W.length;N<V;N++)W[N]!==y[N]&&(e.disableVertexAttribArray(N),W[N]=0)}function F(y,W,N,V,Y,j,B){B===!0?e.vertexAttribIPointer(y,W,N,Y,j):e.vertexAttribPointer(y,W,N,V,Y,j)}function S(y,W,N,V){G();const Y=V.attributes,j=N.getAttributes(),B=W.defaultAttributeValues;for(const ee in j){const z=j[ee];if(z.location>=0){let Q=Y[ee];if(Q===void 0&&(ee==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),ee==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){const xe=Q.normalized,be=Q.itemSize,J=t.get(Q);if(J===void 0)continue;const ne=J.buffer,ve=J.type,Te=J.bytesPerElement,Le=ve===e.INT||ve===e.UNSIGNED_INT||Q.gpuType===1013;if(Q.isInterleavedBufferAttribute){const ue=Q.data,Fe=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Ve=Q.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ce=0;Ce<z.locationSize;Ce++)s(z.location+Ce,ue.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ce=0;Ce<z.locationSize;Ce++)c(z.location+Ce);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let Ce=0;Ce<z.locationSize;Ce++)F(z.location+Ce,be/z.locationSize,ve,xe,Fe*Te,(Ve+be/z.locationSize*Ce)*Te,Le)}else{if(Q.isInstancedBufferAttribute){for(let ue=0;ue<z.locationSize;ue++)s(z.location+ue,Q.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ue=0;ue<z.locationSize;ue++)c(z.location+ue);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let ue=0;ue<z.locationSize;ue++)F(z.location+ue,be/z.locationSize,ve,xe,be*Te,be/z.locationSize*ue*Te,Le)}}else if(B!==void 0){const xe=B[ee];if(xe!==void 0)switch(xe.length){case 2:e.vertexAttrib2fv(z.location,xe);break;case 3:e.vertexAttrib3fv(z.location,xe);break;case 4:e.vertexAttrib4fv(z.location,xe);break;default:e.vertexAttrib1fv(z.location,xe)}}}}M()}function R(){D();for(const y in i){const W=i[y];for(const N in W){const V=W[N];for(const Y in V){const j=V[Y];for(const B in j)I(j[B].object),delete j[B];delete V[Y]}}delete i[y]}}function g(y){if(i[y.id]===void 0)return;const W=i[y.id];for(const N in W){const V=W[N];for(const Y in V){const j=V[Y];for(const B in j)I(j[B].object),delete j[B];delete V[Y]}}delete i[y.id]}function r(y){for(const W in i){const N=i[W];for(const V in N){const Y=N[V];if(Y[y.id]===void 0)continue;const j=Y[y.id];for(const B in j)I(j[B].object),delete j[B];delete Y[y.id]}}}function h(y){for(const W in i){const N=i[W],V=y.isInstancedMesh===!0?y.id:0,Y=N[V];if(Y!==void 0){for(const j in Y){const B=Y[j];for(const ee in B)I(B[ee].object),delete B[ee];delete Y[j]}delete N[V],Object.keys(N).length===0&&delete i[W]}}}function D(){H(),u=!0,l!==d&&(l=d,w(l.object))}function H(){d.geometry=null,d.program=null,d.wireframe=!1}return{setup:A,reset:D,resetDefaultState:H,dispose:R,releaseStatesOfGeometry:g,releaseStatesOfObject:h,releaseStatesOfProgram:r,initAttributes:G,enableAttribute:c,disableUnusedAttributes:M}}function Mr(e,t,n){let i;function d(C){i=C}function l(C,w){e.drawArrays(i,C,w),n.update(w,i,1)}function u(C,w,I){I!==0&&(e.drawArraysInstanced(i,C,w,I),n.update(w,i,I))}function A(C,w,I){if(I===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,C,0,w,0,I);let O=0;for(let v=0;v<I;v++)O+=w[v];n.update(O,i,1)}this.setMode=d,this.render=l,this.renderInstances=u,this.renderMultiDraw=A}function Tr(e,t,n,i){let d;function l(){if(d!==void 0)return d;if(t.has("EXT_texture_filter_anisotropic")===!0){const r=t.get("EXT_texture_filter_anisotropic");d=e.getParameter(r.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else d=0;return d}function u(r){return!(r!==1023&&i.convert(r)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function A(r){const h=r===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(r!==1009&&r!==1015&&!h&&i.convert(r)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function C(r){if(r==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";r="mediump"}return r==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let w=n.precision!==void 0?n.precision:"highp";const I=C(w);I!==w&&(ke("WebGLRenderer:",w,"not supported, using",I,"instead."),w=I);const O=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),v=n.logarithmicDepthBuffer===!0&&O===!1;n.reversedDepthBuffer===!0&&O===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&O===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const b=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),G=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),s=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),F=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),g=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:C,textureFormatReadable:u,textureTypeReadable:A,precision:w,logarithmicDepthBuffer:v,reversedDepthBuffer:O,maxTextures:b,maxVertexTextures:T,maxTextureSize:G,maxCubemapSize:c,maxAttributes:s,maxVertexUniforms:M,maxVaryings:F,maxFragmentUniforms:S,maxSamples:R,samples:g}}function Rr(e){const t=this;let n=null,i=0,d=!1,l=!1;const u=new Yi,A=new Ne,C={value:null,needsUpdate:!1};this.uniform=C,this.numPlanes=0,this.numIntersection=0,this.init=function(O,v){const b=O.length!==0||v||i!==0||d;return d=v,i=O.length,b},this.beginShadows=function(){l=!0,I(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(O,v){n=I(O,v,0)},this.setState=function(O,v,b){const T=O.clippingPlanes,G=O.clipIntersection,c=O.clipShadows,s=e.get(O);if(!d||T===null||T.length===0||l&&!c)l?I(null):w();else{const M=l?0:i,F=M*4;let S=s.clippingState||null;C.value=S,S=I(T,v,F,b);for(let R=0;R!==F;++R)S[R]=n[R];s.clippingState=S,this.numIntersection=G?this.numPlanes:0,this.numPlanes+=M}};function w(){C.value!==n&&(C.value=n,C.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function I(O,v,b,T){const G=O!==null?O.length:0;let c=null;if(G!==0){if(c=C.value,T!==!0||c===null){const s=b+G*4,M=v.matrixWorldInverse;A.getNormalMatrix(M),(c===null||c.length<s)&&(c=new Float32Array(s));for(let F=0,S=b;F!==G;++F,S+=4)u.copy(O[F]).applyMatrix4(M,A),u.normal.toArray(c,S),c[S+3]=u.constant}C.value=c,C.needsUpdate=!0}return t.numPlanes=G,t.numIntersection=0,c}}var ni=256,Ar=3,xr=20,ti=256,ii=16,Cr=3,Lr=new Ke,Pr=new $e,vt=class Pi{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $t(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,d=100,l={}){const{size:u=256,position:A=Lr}=l,C=this._renderer;this._setSize(u);const w=this._allocateTarget(),I=this._getSourceTarget(!0);n>0&&(I.texture.mipmapsAutoUpdate=!1);const O=C.autoClear,v=C.autoClearColor,b=C.autoClearDepth,T=C.autoClearStencil,G=t.background;C.autoClear=!0,C.autoClearColor=!0,C.autoClearDepth=!0,C.autoClearStencil=!0,G===null&&(t.background=C.getClearColor(Pr));const c=new _t(i,d,I);return c.position.copy(A),c.update(C,t),C.autoClear=O,C.autoClearColor=v,C.autoClearDepth=b,C.autoClearStencil=T,t.background=G,n>0&&(I.texture.mipmapsAutoUpdate=!0,this._blur(w,n)),this._applyPMREM(w),w}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(ni,ct(t))}_fromTexture(t,n){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?ni:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,n=Qn(t,!1,!1),i=Math.log2(t)-Ar;for(let d=0;d<=i;d++)n.texture.mipmaps.push({width:t>>d,height:t>>d});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qn(n,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=br(),this._integrationMaterial=wr());const n=this._cubeSize,i=t.texture.mipmaps.length-1,d=this._ggxMaterial.uniforms;d.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(n/ii);for(let u=0;u<=i;u++){const A=Pi.lodToRoughness(u,i);if(u>i-Cr)l.roughness.value=A,this._cubeMapGenerator.render(t,u,this._integrationMaterial);else{const C=A>0?Math.log2(n)+.5*Math.log2(6/(ti*Math.pow(A,4)))+.5:0;d.roughness.value=A,d.lodBias.value=C,this._cubeMapGenerator.render(t,u,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=Dr());const i=this._blurMaterial,d=i.uniforms,l=this._sourceTarget;d.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,d.envMap.value=l.texture,this._cubeMapGenerator.render(t,0,i),d.envMap.value=t.texture,this._cubeMapGenerator.render(l,0,i)}};function br(){return Gn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ti}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wr(){return Gn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ii}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dr(){return Gn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xr}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ur(e){let t=new WeakMap,n=new WeakMap,i=null;function d(v,b=!1){return v==null?null:b?u(v):l(v)}function l(v){if(v&&v.isTexture){const b=v.mapping;if(b===303||b===304){if(t.has(v))return A(t.get(v).texture,v.mapping);{const T=v.image;if(T&&T.height>0){const G=new $n(T.height);return G.fromEquirectangularTexture(e,v),t.set(v,G),v.addEventListener("dispose",w),A(G.texture,v.mapping)}else return null}}}return v}function u(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const b=v.mapping,T=b===303||b===304,G=b===301||b===302;if(T||G){let c=n.get(v);const s=c!==void 0?c.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==s)return i===null&&(i=new vt(e)),c=T?i.fromEquirectangular(v,c):i.fromCubemap(v,c),c.texture.pmremVersion=v.pmremVersion,n.set(v,c),c.texture;if(c!==void 0)return c.texture;{const M=v.image;return T&&M&&M.height>0||G&&M&&C(M)?(i===null&&(i=new vt(e)),c=T?i.fromEquirectangular(v):i.fromCubemap(v),c.texture.pmremVersion=v.pmremVersion,n.set(v,c),v.addEventListener("dispose",I),c.texture):null}}}return v}function A(v,b){return b===303?v.mapping=301:b===304&&(v.mapping=302),v}function C(v){let b=0;const T=6;for(let G=0;G<T;G++)v[G]!==void 0&&b++;return b===T}function w(v){const b=v.target;b.removeEventListener("dispose",w);const T=t.get(b);T!==void 0&&(t.delete(b),T.dispose())}function I(v){const b=v.target;b.removeEventListener("dispose",I);const T=n.get(b);T!==void 0&&(n.delete(b),T.dispose())}function O(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:d,dispose:O}}function Nr(e){const t={};function n(i){if(t[i]!==void 0)return t[i];const d=e.getExtension(i);return t[i]=d,d}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const d=n(i);return d===null&&It("WebGLRenderer: "+i+" extension not supported."),d}}}function Ir(e,t,n,i){const d={},l=new WeakMap,u=new FinalizationRegistry(T=>delete d[T]);function A(T){C(T.target)}function C(T){T.index!==null&&t.remove(T.index);for(const c in T.attributes)t.remove(T.attributes[c]);T.removeEventListener("dispose",A),delete d[T.id],u.unregister(T);const G=l.get(T);G&&(t.remove(G),l.delete(T)),i.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,n.memory.geometries--}function w(T,G){return d[G.id]!==void 0||(G.addEventListener("dispose",A),d[G.id]=new WeakRef(G),u.register(G,G.id,G),n.memory.geometries++),G}function I(T){const G=T.attributes;for(const c in G)t.update(G[c],e.ARRAY_BUFFER)}function O(T){const G=T.index,c=T.attributes.position;let s=0;if(c===void 0)return;const M=G!==null?G.count:c.count-1,F=new(c.count>=65535?ar:Qi)(Math.ceil(M/3)*6,1),S=F.array;if(G!==null){const g=G.array;s=G.version;for(let r=0,h=0;r<M;r+=3){const D=g[r+0],H=g[r+1],y=g[r+2];S[h++]=D,S[h++]=H,S[h++]=H,S[h++]=y,S[h++]=y,S[h++]=D}}else{s=c.version;for(let g=0,r=0;g<M;g+=3){const h=g+0,D=g+1,H=g+2;S[r++]=h,S[r++]=D,S[r++]=D,S[r++]=H,S[r++]=H,S[r++]=h}}F.version=s;const R=l.get(T);R&&t.remove(R),l.set(T,F)}function v(T){const G=l.get(T);if(G){const c=T.index;c!==null&&G.version<c.version&&O(T)}else O(T);return l.get(T)}function b(){for(const T in d){const G=d[T].deref();G!==void 0&&C(G)}}return{get:w,update:I,getWireframeAttribute:v,dispose:b}}function yr(e,t,n){let i;function d(O){i=O}let l,u;function A(O){l=O.type,u=O.bytesPerElement}function C(O,v){e.drawElements(i,v,l,O*u),n.update(v,i,1)}function w(O,v,b){b!==0&&(e.drawElementsInstanced(i,v,l,O*u,b),n.update(v,i,b))}function I(O,v,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,l,O,0,b);let T=0;for(let G=0;G<b;G++)T+=v[G];n.update(T,i,1)}this.setMode=d,this.setIndex=A,this.render=C,this.renderInstances=w,this.renderMultiDraw=I}function Or(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(l,u,A){switch(n.calls++,u){case e.TRIANGLES:n.triangles+=A*(l/3);break;case e.LINES:n.lines+=A*(l/2);break;case e.LINE_STRIP:n.lines+=A*(l-1);break;case e.LINE_LOOP:n.lines+=A*l;break;case e.POINTS:n.points+=A*l;break;default:Ze("WebGLInfo: Unknown draw mode:",u)}}function d(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:d,update:i}}function Fr(e,t,n){const i=new WeakMap,d=new vn;function l(u,A,C){const w=u.morphTargetInfluences,I=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,O=I!==void 0?I.length:0;let v=i.get(A);if(v===void 0||v.count!==O){let D=function(){r.dispose(),i.delete(A),A.removeEventListener("dispose",D)};v!==void 0&&v.texture.dispose();const b=A.morphAttributes.position!==void 0,T=A.morphAttributes.normal!==void 0,G=A.morphAttributes.color!==void 0,c=A.morphAttributes.position||[],s=A.morphAttributes.normal||[],M=A.morphAttributes.color||[];let F=0;b===!0&&(F=1),T===!0&&(F=2),G===!0&&(F=3);let S=A.attributes.position.count*F,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const g=new Float32Array(S*R*4*O),r=new Nt(g,S,R,O);r.type=Ot,r.needsUpdate=!0;const h=F*4;for(let H=0;H<O;H++){const y=c[H],W=s[H],N=M[H],V=S*R*4*H;for(let Y=0;Y<y.count;Y++){const j=Y*h;b===!0&&(d.fromBufferAttribute(y,Y),g[V+j+0]=d.x,g[V+j+1]=d.y,g[V+j+2]=d.z,g[V+j+3]=0),T===!0&&(d.fromBufferAttribute(W,Y),g[V+j+4]=d.x,g[V+j+5]=d.y,g[V+j+6]=d.z,g[V+j+7]=0),G===!0&&(d.fromBufferAttribute(N,Y),g[V+j+8]=d.x,g[V+j+9]=d.y,g[V+j+10]=d.z,g[V+j+11]=N.itemSize===4?d.w:1)}}v={count:O,texture:r,size:new _n(S,R)},i.set(A,v),A.addEventListener("dispose",D)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)C.getUniforms().setValue(e,"morphTexture",u.morphTexture,n);else{let b=0;for(let G=0;G<w.length;G++)b+=w[G];const T=A.morphTargetsRelative?1:1-b;C.getUniforms().setValue(e,"morphTargetBaseInfluence",T),C.getUniforms().setValue(e,"morphTargetInfluences",w)}C.getUniforms().setValue(e,"morphTargetsTexture",v.texture,n),C.getUniforms().setValue(e,"morphTargetsTextureSize",v.size)}return{update:l}}function Br(e,t,n,i,d){let l=new WeakMap;function u(w){const I=d.render.frame,O=w.geometry,v=t.get(w,O);if(l.get(v)!==I&&(t.update(v),l.set(v,I)),w.isInstancedMesh&&(w.hasEventListener("dispose",C)===!1&&w.addEventListener("dispose",C),l.get(w)!==I&&(n.update(w.instanceMatrix,e.ARRAY_BUFFER),w.instanceColor!==null&&n.update(w.instanceColor,e.ARRAY_BUFFER),l.set(w,I))),w.isSkinnedMesh){const b=w.skeleton;l.get(b)!==I&&(b.update(),l.set(b,I))}return v}function A(){l=new WeakMap}function C(w){const I=w.target;I.removeEventListener("dispose",C),i.releaseStatesOfObject(I),n.remove(I.instanceMatrix),I.instanceColor!==null&&n.remove(I.instanceColor)}return{update:u,dispose:A}}var Gr={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function Hr(e,t,n,i,d,l){const u=new Cn(t,n,{type:e,depthBuffer:d,stencilBuffer:l,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let A=null,C=null,w=null;const I=new Xt;I.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),I.setAttribute("uv",new yt([0,2,0,0,2,0],2));const O=new yi({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),v=new yn(I,O),b=new Hi(-1,1,1,-1,0,1);let T=null,G=null,c=!1,s,M=null,F=[],S=!1,R=performance.now();this.setSize=function(g,r){u.setSize(g,r),A!==null&&A.setSize(g,r),C!==null&&C.setSize(g,r);for(let h=0;h<F.length;h++){const D=F[h];D.setSize&&D.setSize(g,r)}},this.setEffects=function(g){F=g,S=F.length>0&&F[0].isRenderPass===!0;const r=u.width,h=u.height;F.length>0&&A===null&&(A=new Cn(r,h,{type:In,depthBuffer:!1,stencilBuffer:!1}),C=new Cn(r,h,{type:In,depthBuffer:!1,stencilBuffer:!1}));const D=d===!0&&F.some(H=>H.needsDepthTexture===!0);D!==(u.depthTexture!==null)&&(D===!0&&w===null&&(w=new kn(r,h),l===!0&&(w.format=qn,w.type=ht)),u.dispose(),u.depthTexture=D?w:null,u.resolveDepthBuffer=D,u.storeMultisampledDepthBuffer=D);for(let H=0;H<F.length;H++){const y=F[H];y.setSize&&y.setSize(r,h),D&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(w)}},this.begin=function(g,r){if(c||g.toneMapping===0&&F.length===0)return!1;if(M=r,r!==null){const h=r.width,D=r.height;(u.width!==h||u.height!==D)&&this.setSize(h,D)}return S===!1&&g.setRenderTarget(u),s=g.toneMapping,g.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(g){g.toneMapping=s,c=!0;const r=performance.now(),h=(r-R)/1e3;R=r;let D=u,H=A;for(let y=0;y<F.length;y++){const W=F[y];W.enabled!==!1&&(W.render(g,H,D,h),W.needsSwap!==!1&&(D=H,H=H===A?C:A))}if(T!==g.outputColorSpace||G!==g.toneMapping){T=g.outputColorSpace,G=g.toneMapping,O.defines={},Je.getTransfer(T)==="srgb"&&(O.defines.SRGB_TRANSFER="");const y=Gr[G];y&&(O.defines[y]=""),O.needsUpdate=!0}O.uniforms.tDiffuse.value=D.texture,g.setRenderTarget(M),g.render(v,b),M=null,c=!1},this.isCompositing=function(){return c},this.dispose=function(){u.dispose(),A!==null&&A.dispose(),C!==null&&C.dispose(),w!==null&&w.dispose(),I.dispose(),O.dispose()}}var ri=new Ii,ai=new kn(1,1),oi=new Vt(1),si=new Nt,li=new qi,ci=new Kt,fi=[],di=[],ui=new Float32Array(16),pi=new Float32Array(9),hi=new Float32Array(4);function Hn(e,t,n){const i=e[0];if(i<=0||i>0)return e;const d=t*n;let l=fi[d];if(l===void 0&&(l=new Float32Array(d),fi[d]=l),t!==0){i.toArray(l,0);for(let u=1,A=0;u!==t;++u)A+=n,e[u].toArray(l,A)}return l}function nn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function tn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function jn(e,t){let n=di[t];n===void 0&&(n=new Int32Array(t),di[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Vr(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Wr(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2fv(this.addr,t),tn(n,t)}}function kr(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(nn(n,t))return;e.uniform3fv(this.addr,t),tn(n,t)}}function zr(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4fv(this.addr,t),tn(n,t)}}function Xr(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tn(n,t)}else{if(nn(n,i))return;hi.set(i),e.uniformMatrix2fv(this.addr,!1,hi),tn(n,i)}}function Kr(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tn(n,t)}else{if(nn(n,i))return;pi.set(i),e.uniformMatrix3fv(this.addr,!1,pi),tn(n,i)}}function Yr(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tn(n,t)}else{if(nn(n,i))return;ui.set(i),e.uniformMatrix4fv(this.addr,!1,ui),tn(n,i)}}function qr(e,t){const n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Zr(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2iv(this.addr,t),tn(n,t)}}function $r(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3iv(this.addr,t),tn(n,t)}}function Qr(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4iv(this.addr,t),tn(n,t)}}function Jr(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function jr(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2uiv(this.addr,t),tn(n,t)}}function ea(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3uiv(this.addr,t),tn(n,t)}}function na(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4uiv(this.addr,t),tn(n,t)}}function et(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ta(e,t,n){const i=this.cache,d=n.allocateTextureUnit();i[0]!==d&&(e.uniform1i(this.addr,d),i[0]=d);let l;this.type===e.SAMPLER_2D_SHADOW?l=et(ai):l=ri,n.setTexture2D(t||l,d)}function ia(e,t,n){const i=this.cache,d=n.allocateTextureUnit();i[0]!==d&&(e.uniform1i(this.addr,d),i[0]=d),n.setTexture3D(t||li,d)}function ra(e,t,n){const i=this.cache,d=n.allocateTextureUnit();i[0]!==d&&(e.uniform1i(this.addr,d),i[0]=d);let l;this.type===e.SAMPLER_CUBE_SHADOW?l=et(oi):l=ci,n.setTextureCube(t||l,d)}function aa(e,t,n){const i=this.cache,d=n.allocateTextureUnit();i[0]!==d&&(e.uniform1i(this.addr,d),i[0]=d),n.setTexture2DArray(t||si,d)}function oa(e){switch(e){case 5126:return Vr;case 35664:return Wr;case 35665:return kr;case 35666:return zr;case 35674:return Xr;case 35675:return Kr;case 35676:return Yr;case 5124:case 35670:return qr;case 35667:case 35671:return Zr;case 35668:case 35672:return $r;case 35669:case 35673:return Qr;case 5125:return Jr;case 36294:return jr;case 36295:return ea;case 36296:return na;case 35678:case 36198:case 36298:case 36306:case 35682:return ta;case 35679:case 36299:case 36307:return ia;case 35680:case 36300:case 36308:case 36293:return ra;case 36289:case 36303:case 36311:case 36292:return aa}}function sa(e,t){e.uniform1fv(this.addr,t)}function la(e,t){const n=Hn(t,this.size,2);e.uniform2fv(this.addr,n)}function ca(e,t){const n=Hn(t,this.size,3);e.uniform3fv(this.addr,n)}function fa(e,t){const n=Hn(t,this.size,4);e.uniform4fv(this.addr,n)}function da(e,t){const n=Hn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ua(e,t){const n=Hn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pa(e,t){const n=Hn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ha(e,t){e.uniform1iv(this.addr,t)}function ma(e,t){e.uniform2iv(this.addr,t)}function _a(e,t){e.uniform3iv(this.addr,t)}function va(e,t){e.uniform4iv(this.addr,t)}function ga(e,t){e.uniform1uiv(this.addr,t)}function Sa(e,t){e.uniform2uiv(this.addr,t)}function Ea(e,t){e.uniform3uiv(this.addr,t)}function Ma(e,t){e.uniform4uiv(this.addr,t)}function Ta(e,t,n){const i=this.cache,d=t.length,l=jn(n,d);nn(i,l)||(e.uniform1iv(this.addr,l),tn(i,l));let u;this.type===e.SAMPLER_2D_SHADOW?u=et(ai):u=ri;for(let A=0;A!==d;++A)n.setTexture2D(t[A]||u,l[A])}function Ra(e,t,n){const i=this.cache,d=t.length,l=jn(n,d);nn(i,l)||(e.uniform1iv(this.addr,l),tn(i,l));for(let u=0;u!==d;++u)n.setTexture3D(t[u]||li,l[u])}function Aa(e,t,n){const i=this.cache,d=t.length,l=jn(n,d);nn(i,l)||(e.uniform1iv(this.addr,l),tn(i,l));let u;this.type===e.SAMPLER_CUBE_SHADOW?u=et(oi):u=ci;for(let A=0;A!==d;++A)n.setTextureCube(t[A]||u,l[A])}function xa(e,t,n){const i=this.cache,d=t.length,l=jn(n,d);nn(i,l)||(e.uniform1iv(this.addr,l),tn(i,l));for(let u=0;u!==d;++u)n.setTexture2DArray(t[u]||si,l[u])}function Ca(e){switch(e){case 5126:return sa;case 35664:return la;case 35665:return ca;case 35666:return fa;case 35674:return da;case 35675:return ua;case 35676:return pa;case 5124:case 35670:return ha;case 35667:case 35671:return ma;case 35668:case 35672:return _a;case 35669:case 35673:return va;case 5125:return ga;case 36294:return Sa;case 36295:return Ea;case 36296:return Ma;case 35678:case 36198:case 36298:case 36306:case 35682:return Ta;case 35679:case 36299:case 36307:return Ra;case 35680:case 36300:case 36308:case 36293:return Aa;case 36289:case 36303:case 36311:case 36292:return xa}}var La=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=oa(t.type)}},Pa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ca(t.type)}},ba=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let d=0,l=i.length;d!==l;++d){const u=i[d];u.setValue(e,t[u.id],n)}}},gt=/(\w+)(\])?(\[|\.)?/g;function mi(e,t){e.seq.push(t),e.map[t.id]=t}function wa(e,t,n){const i=e.name,d=i.length;for(gt.lastIndex=0;;){const l=gt.exec(i),u=gt.lastIndex;let A=l[1];const C=l[2]==="]",w=l[3];if(C&&(A=A|0),w===void 0||w==="["&&u+2===d){mi(n,w===void 0?new La(A,e,t):new Pa(A,e,t));break}else{let I=n.map[A];I===void 0&&(I=new ba(A),mi(n,I)),n=I}}}var nt=class{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){const u=e.getActiveUniform(t,l);wa(u,e.getUniformLocation(t,u.name),this)}const i=[],d=[];for(const l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(l):d.push(l);i.length>0&&(this.seq=i.concat(d))}setValue(e,t,n,i){const d=this.map[t];d!==void 0&&d.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let d=0,l=t.length;d!==l;++d){const u=t[d],A=n[u.id];A.needsUpdate!==!1&&u.setValue(e,A.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,d=e.length;i!==d;++i){const l=e[i];l.id in t&&n.push(l)}return n}};function _i(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Da=37297,Ua=0;function Na(e,t){const n=e.split(`
`),i=[],d=Math.max(t-6,0),l=Math.min(t+6,n.length);for(let u=d;u<l;u++){const A=u+1;i.push(`${A===t?">":" "} ${A}: ${n[u]}`)}return i.join(`
`)}var vi=new Ne;function Ia(e){Je._getMatrix(vi,Je.workingColorSpace,e);const t=`mat3( ${vi.elements.map(n=>n.toFixed(4))} )`;switch(Je.getTransfer(e)){case Wt:return[t,"LinearTransferOETF"];case ft:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function gi(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),d=(e.getShaderInfoLog(t)||"").trim();if(i&&d==="")return"";const l=/ERROR: 0:(\d+)/.exec(d);if(l){const u=parseInt(l[1]);return n.toUpperCase()+`

`+d+`

`+Na(e.getShaderSource(t),u)}else return d}function ya(e,t){const n=Ia(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Oa={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Fa(e,t){const n=Oa[t];return n===void 0?(ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var tt=new Ke;function Ba(){return Je.getLuminanceCoefficients(tt),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${tt.x.toFixed(4)}, ${tt.y.toFixed(4)}, ${tt.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ga(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zn).join(`
`)}function Ha(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Va(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let d=0;d<i;d++){const l=e.getActiveAttrib(t,d),u=l.name;let A=1;l.type===e.FLOAT_MAT2&&(A=2),l.type===e.FLOAT_MAT3&&(A=3),l.type===e.FLOAT_MAT4&&(A=4),n[u]={type:l.type,location:e.getAttribLocation(t,u),locationSize:A}}return n}function zn(e){return e!==""}function Si(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ei(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wa=/^[ \t]*#include +<([\w\d./]+)>/gm;function St(e){return e.replace(Wa,ka)}function ka(e,t){const n=we[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return St(n)}var za=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mi(e){return e.replace(za,Xa)}function Xa(e,t,n,i){let d="";for(let l=parseInt(t);l<parseInt(n);l++)d+=i.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return d}function Ti(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ka={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function Ya(e){return Ka[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qa={302:"ENVMAP_MODE_REFRACTION"};function Za(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":qa[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $a={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function Qa(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":$a[e.combine]||"ENVMAP_BLENDING_NONE"}function Ja(e,t,n,i){const d=e.getContext(),l=n.defines;let u=n.vertexShader,A=n.fragmentShader;const C=Ya(n),w=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",I=Za(n),O=Qa(n),v=Ga(n),b=Ha(l),T=d.createProgram();let G,c,s=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(G=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(zn).join(`
`),G.length>0&&(G+=`
`),c=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(zn).join(`
`),c.length>0&&(c+=`
`)):(G=[Ti(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+I:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+C:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zn).join(`
`),c=[Ti(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+w:"",n.envMap?"#define "+I:"",n.envMap?"#define "+O:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+C:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==0?"#define TONE_MAPPING":"",n.toneMapping!==0?we.tonemapping_pars_fragment:"",n.toneMapping!==0?Fa("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,ya("linearToOutputTexel",n.outputColorSpace),Ba(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(zn).join(`
`)),u=St(u),u=Si(u,n),u=Ei(u,n),A=St(A),A=Si(A,n),A=Ei(A,n),u=Mi(u),A=Mi(A),n.isRawShaderMaterial!==!0&&(s=`#version 300 es
`,G=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+G,c=["#define varying in",n.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const M=s+G+u,F=s+c+A,S=_i(d,d.VERTEX_SHADER,M),R=_i(d,d.FRAGMENT_SHADER,F);d.attachShader(T,S),d.attachShader(T,R),n.index0AttributeName!==void 0?d.bindAttribLocation(T,0,n.index0AttributeName):n.hasPositionAttribute===!0&&d.bindAttribLocation(T,0,"position"),d.linkProgram(T);function g(H){if(e.debug.checkShaderErrors){const y=d.getProgramInfoLog(T)||"",W=d.getShaderInfoLog(S)||"",N=d.getShaderInfoLog(R)||"",V=y.trim(),Y=W.trim(),j=N.trim();let B=!0,ee=!0;if(d.getProgramParameter(T,d.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(d,T,S,R);else{const z=gi(d,S,"vertex"),Q=gi(d,R,"fragment");Ze("WebGLProgram: Shader Error "+d.getError()+" - VALIDATE_STATUS "+d.getProgramParameter(T,d.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+V+`
`+z+`
`+Q)}else V!==""?ke("WebGLProgram: Program Info Log:",V):(Y===""||j==="")&&(ee=!1);ee&&(H.diagnostics={runnable:B,programLog:V,vertexShader:{log:Y,prefix:G},fragmentShader:{log:j,prefix:c}})}d.deleteShader(S),d.deleteShader(R),r=new nt(d,T),h=Va(d,T)}let r;this.getUniforms=function(){return r===void 0&&g(this),r};let h;this.getAttributes=function(){return h===void 0&&g(this),h};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=d.getProgramParameter(T,Da)),D},this.destroy=function(){i.releaseStatesOfProgram(this),d.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ua++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=S,this.fragmentShader=R,this}var ja=0,eo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new no(e),t.set(e,n)),n}},no=class{constructor(e){this.id=ja++,this.code=e,this.usedTimes=0}};function to(e){return e===1030||e===37490||e===36285}function io(e,t,n,i,d,l){const u=new rr,A=new eo,C=new Set,w=[],I=new Map,O=i.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(r){return C.add(r),r===0?"uv":`uv${r}`}function T(r,h,D,H,y,W){const N=H.fog,V=y.geometry,Y=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?H.environment:null,j=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,B=t.get(r.envMap||Y,j),ee=v[r.type];let z=i.precision;r.precision!==null&&(z=i.getMaxPrecision(r.precision),z!==r.precision&&ke("WebGLProgram.getParameters:",r.precision,"not supported, using",z,"instead."));const Q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xe=Q!==void 0?Q.length:0;let be=0;V.morphAttributes.position!==void 0&&(be=1),V.morphAttributes.normal!==void 0&&(be=2),V.morphAttributes.color!==void 0&&(be=3);let J,ne,ve,Te;if(ee){const de=Ln[ee];J=de.vertexShader,ne=de.fragmentShader}else{J=r.vertexShader,ne=r.fragmentShader;const de=A.getVertexShaderStage(r),Ie=A.getFragmentShaderStage(r);A.update(r,de,Ie),ve=de.id,Te=Ie.id}const Le=e.getRenderTarget(),ue=e.state.buffers.depth.getReversed(),Fe=y.isInstancedMesh===!0,Ve=y.isBatchedMesh===!0,Ce=!!r.map,on=!!r.matcap,En=!!B,sn=En&&B.isPMREMTexture===!0,en=!!r.aoMap,ln=!!r.lightMap,Mn=!!r.bumpMap&&r.wireframe===!1,je=!!r.normalMap,cn=!!r.displacementMap,gn=!!r.emissiveMap,hn=!!r.metalnessMap,Tn=!!r.roughnessMap,E=r.anisotropy>0,Rn=r.clearcoat>0,We=r.diffuseRoughness>0,rn=r.dispersion>0,oe=r.retroreflectivity>0,Ye=r.iridescence>0,Re=r.sheen>0,Pe=r.transmission>0,fn=E&&!!r.anisotropyMap,f=Rn&&!!r.clearcoatMap,a=Rn&&!!r.clearcoatNormalMap,L=Rn&&!!r.clearcoatRoughnessMap,q=We&&!!r.diffuseRoughnessMap,k=Ye&&!!r.iridescenceMap,re=Ye&&!!r.iridescenceThicknessMap,ae=Re&&!!r.sheenColorMap,_=Re&&!!r.sheenRoughnessMap,$=!!r.specularMap,me=!!r.specularColorMap,Ee=!!r.specularIntensityMap,p=Pe&&!!r.transmissionMap,Z=Pe&&!!r.thicknessMap,X=!!r.gradientMap,ie=!!r.alphaMap,pe=r.alphaTest>0,fe=!!r.alphaHash,K=!!r.extensions;let Se=0;r.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(Se=e.toneMapping);const Ue=sn?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Me={shaderID:ee,shaderType:r.type,shaderName:r.name,vertexShader:J,fragmentShader:ne,defines:r.defines,customVertexShaderID:ve,customFragmentShaderID:Te,isRawShaderMaterial:r.isRawShaderMaterial===!0,glslVersion:r.glslVersion,precision:z,batching:Ve,batchingColor:Ve&&y._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&y.instanceColor!==null,instancingMorph:Fe&&y.morphTexture!==null,outputColorSpace:Le===null?e.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!r.alphaToCoverage,map:Ce,matcap:on,envMap:En,envMapMode:En&&B.mapping,envMapPMREM:sn,envMapMaxLod:sn?Ue.length-1:null,envMapSize:sn?Ue[0].width:null,aoMap:en,lightMap:ln,bumpMap:Mn,normalMap:je,displacementMap:cn,emissiveMap:gn,normalMapObjectSpace:je&&r.normalMapType===1,normalMapTangentSpace:je&&r.normalMapType===0,packedNormalMap:je&&r.normalMapType===0&&to(r.normalMap.format),metalnessMap:hn,roughnessMap:Tn,anisotropy:E,anisotropyMap:fn,clearcoat:Rn,clearcoatMap:f,clearcoatNormalMap:a,clearcoatRoughnessMap:L,diffuseRoughness:We,diffuseRoughnessMap:q,dispersion:rn,retroreflection:oe,iridescence:Ye,iridescenceMap:k,iridescenceThicknessMap:re,sheen:Re,sheenColorMap:ae,sheenRoughnessMap:_,specularMap:$,specularColorMap:me,specularIntensityMap:Ee,transmission:Pe,transmissionMap:p,thicknessMap:Z,gradientMap:X,opaque:r.transparent===!1&&r.blending===1&&r.alphaToCoverage===!1,alphaMap:ie,alphaTest:pe,alphaHash:fe,combine:r.combine,mapUv:Ce&&b(r.map.channel),aoMapUv:en&&b(r.aoMap.channel),lightMapUv:ln&&b(r.lightMap.channel),bumpMapUv:Mn&&b(r.bumpMap.channel),normalMapUv:je&&b(r.normalMap.channel),displacementMapUv:cn&&b(r.displacementMap.channel),emissiveMapUv:gn&&b(r.emissiveMap.channel),metalnessMapUv:hn&&b(r.metalnessMap.channel),roughnessMapUv:Tn&&b(r.roughnessMap.channel),anisotropyMapUv:fn&&b(r.anisotropyMap.channel),clearcoatMapUv:f&&b(r.clearcoatMap.channel),clearcoatNormalMapUv:a&&b(r.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&b(r.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:q&&b(r.diffuseRoughnessMap.channel),iridescenceMapUv:k&&b(r.iridescenceMap.channel),iridescenceThicknessMapUv:re&&b(r.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&b(r.sheenColorMap.channel),sheenRoughnessMapUv:_&&b(r.sheenRoughnessMap.channel),specularMapUv:$&&b(r.specularMap.channel),specularColorMapUv:me&&b(r.specularColorMap.channel),specularIntensityMapUv:Ee&&b(r.specularIntensityMap.channel),transmissionMapUv:p&&b(r.transmissionMap.channel),thicknessMapUv:Z&&b(r.thicknessMap.channel),alphaMapUv:ie&&b(r.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(je||E),vertexNormals:!!V.attributes.normal,vertexColors:r.vertexColors,vertexAlphas:r.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!V.attributes.uv&&(Ce||ie),fog:!!N,useFog:r.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:r.wireframe===!1&&(r.flatShading===!0||V.attributes.normal===void 0&&je===!1&&(r.isMeshLambertMaterial||r.isMeshPhongMaterial||r.isMeshStandardMaterial||r.isMeshPhysicalMaterial)),sizeAttenuation:r.sizeAttenuation===!0,logarithmicDepthBuffer:O,reversedDepthBuffer:ue,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:be,numSunLights:h.sun.length,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numSunLightShadows:h.sunShadowMap.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(de=>de.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:r.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:Se,decodeVideoTexture:Ce&&r.map.isVideoTexture===!0&&Je.getTransfer(r.map.colorSpace)==="srgb",decodeVideoTextureEmissive:gn&&r.emissiveMap.isVideoTexture===!0&&Je.getTransfer(r.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:r.premultipliedAlpha,doubleSided:r.side===2,flipSided:r.side===1,useDepthPacking:r.depthPacking>=0,depthPacking:r.depthPacking||0,index0AttributeName:r.index0AttributeName,extensionClipCullDistance:K&&r.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(K&&r.extensions.multiDraw===!0||Ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:r.customProgramCacheKey()};return Me.vertexUv1s=C.has(1),Me.vertexUv2s=C.has(2),Me.vertexUv3s=C.has(3),C.clear(),Me}function G(r){const h=[];if(r.shaderID?h.push(r.shaderID):(h.push(r.customVertexShaderID),h.push(r.customFragmentShaderID)),r.defines!==void 0)for(const D in r.defines)h.push(D),h.push(r.defines[D]);return r.isRawShaderMaterial===!1&&(c(h,r),s(h,r)),h.push(r.customProgramCacheKey),h.join()}function c(r,h){r.push(h.precision),r.push(h.outputColorSpace),r.push(h.envMapMode),r.push(h.envMapPMREM),r.push(h.envMapMaxLod),r.push(h.envMapSize),r.push(h.mapUv),r.push(h.alphaMapUv),r.push(h.lightMapUv),r.push(h.aoMapUv),r.push(h.bumpMapUv),r.push(h.normalMapUv),r.push(h.displacementMapUv),r.push(h.emissiveMapUv),r.push(h.metalnessMapUv),r.push(h.roughnessMapUv),r.push(h.anisotropyMapUv),r.push(h.clearcoatMapUv),r.push(h.clearcoatNormalMapUv),r.push(h.clearcoatRoughnessMapUv),r.push(h.diffuseRoughnessMapUv),r.push(h.iridescenceMapUv),r.push(h.iridescenceThicknessMapUv),r.push(h.sheenColorMapUv),r.push(h.sheenRoughnessMapUv),r.push(h.specularMapUv),r.push(h.specularColorMapUv),r.push(h.specularIntensityMapUv),r.push(h.transmissionMapUv),r.push(h.thicknessMapUv),r.push(h.combine),r.push(h.fogExp2),r.push(h.sizeAttenuation),r.push(h.morphTargetsCount),r.push(h.numSunLights),r.push(h.numDirLights),r.push(h.numPointLights),r.push(h.numSpotLights),r.push(h.numSpotLightMaps),r.push(h.numHemiLights),r.push(h.numRectAreaLights),r.push(h.numSunLightShadows),r.push(h.numDirLightShadows),r.push(h.numPointLightShadows),r.push(h.numSpotLightShadows),r.push(h.numSpotLightShadowsWithMaps),r.push(h.numLightProbeGrids),r.push(h.shadowMapType),r.push(h.toneMapping),r.push(h.numClippingPlanes),r.push(h.numClipIntersection),r.push(h.depthPacking)}function s(r,h){u.disableAll(),h.instancing&&u.enable(0),h.instancingColor&&u.enable(1),h.instancingMorph&&u.enable(2),h.matcap&&u.enable(3),h.envMap&&u.enable(4),h.normalMapObjectSpace&&u.enable(5),h.normalMapTangentSpace&&u.enable(6),h.clearcoat&&u.enable(7),h.iridescence&&u.enable(8),h.alphaTest&&u.enable(9),h.vertexColors&&u.enable(10),h.vertexAlphas&&u.enable(11),h.vertexUv1s&&u.enable(12),h.vertexUv2s&&u.enable(13),h.vertexUv3s&&u.enable(14),h.vertexTangents&&u.enable(15),h.anisotropy&&u.enable(16),h.alphaHash&&u.enable(17),h.batching&&u.enable(18),h.dispersion&&u.enable(19),h.retroreflection&&u.enable(24),h.diffuseRoughness&&u.enable(25),h.batchingColor&&u.enable(20),h.gradientMap&&u.enable(21),h.packedNormalMap&&u.enable(22),h.vertexNormals&&u.enable(23),r.push(u.mask),u.disableAll(),h.fog&&u.enable(0),h.useFog&&u.enable(1),h.flatShading&&u.enable(2),h.logarithmicDepthBuffer&&u.enable(3),h.reversedDepthBuffer&&u.enable(4),h.skinning&&u.enable(5),h.morphTargets&&u.enable(6),h.morphNormals&&u.enable(7),h.morphColors&&u.enable(8),h.premultipliedAlpha&&u.enable(9),h.shadowMapEnabled&&u.enable(10),h.doubleSided&&u.enable(11),h.flipSided&&u.enable(12),h.useDepthPacking&&u.enable(13),h.dithering&&u.enable(14),h.transmission&&u.enable(15),h.sheen&&u.enable(16),h.opaque&&u.enable(17),h.pointsUvs&&u.enable(18),h.decodeVideoTexture&&u.enable(19),h.decodeVideoTextureEmissive&&u.enable(20),h.alphaToCoverage&&u.enable(21),h.numLightProbeGrids>0&&u.enable(22),h.hasPositionAttribute&&u.enable(23),r.push(u.mask)}function M(r){const h=v[r.type];let D;if(h){const H=Ln[h];D=lr.clone(H.uniforms)}else D=r.uniforms;return D}function F(r,h){let D=I.get(h);return D!==void 0?++D.usedTimes:(D=new Ja(e,h,r,d),w.push(D),I.set(h,D)),D}function S(r){if(--r.usedTimes===0){const h=w.indexOf(r);w[h]=w[w.length-1],w.pop(),I.delete(r.cacheKey),r.destroy()}}function R(r){A.remove(r)}function g(){A.dispose()}return{getParameters:T,getProgramCacheKey:G,getUniforms:M,acquireProgram:F,releaseProgram:S,releaseShaderCache:R,programs:w,dispose:g}}function ro(){let e=new WeakMap;function t(u){return e.has(u)}function n(u){let A=e.get(u);return A===void 0&&(A={},e.set(u,A)),A}function i(u){e.delete(u)}function d(u,A,C){e.get(u)[A]=C}function l(){e=new WeakMap}return{has:t,get:n,remove:i,update:d,dispose:l}}function ao(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Ri(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ai(){const e=[];let t=0;const n=[],i=[],d=[];function l(){t=0,n.length=0,i.length=0,d.length=0}function u(v){let b=0;return v.isInstancedMesh&&(b+=2),v.isSkinnedMesh&&(b+=1),b}function A(v,b,T,G,c,s){let M=e[t];return M===void 0?(M={id:v.id,object:v,geometry:b,material:T,materialVariant:u(v),groupOrder:G,renderOrder:v.renderOrder,z:c,group:s},e[t]=M):(M.id=v.id,M.object=v,M.geometry=b,M.material=T,M.materialVariant=u(v),M.groupOrder=G,M.renderOrder=v.renderOrder,M.z=c,M.group=s),t++,M}function C(v,b,T,G,c,s,M){M.reversedDepth===!0&&(c=-c);const F=A(v,b,T,G,c,s);T.transmission>0?i.push(F):T.transparent===!0?d.push(F):n.push(F)}function w(v,b,T,G,c,s){const M=A(v,b,T,G,c,s);T.transmission>0?i.unshift(M):T.transparent===!0?d.unshift(M):n.unshift(M)}function I(v,b){n.length>1&&n.sort(v||ao),i.length>1&&i.sort(b||Ri),d.length>1&&d.sort(b||Ri)}function O(){for(let v=t,b=e.length;v<b;v++){const T=e[v];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:n,transmissive:i,transparent:d,init:l,push:C,unshift:w,finish:O,sort:I}}function oo(){let e=new WeakMap;function t(i,d){const l=e.get(i);let u;return l===void 0?(u=new Ai,e.set(i,[u])):d>=l.length?(u=new Ai,l.push(u)):u=l[d],u}function n(){e=new WeakMap}return{get:t,dispose:n}}function so(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new Ke,color:new $e};break;case"SpotLight":n={position:new Ke,direction:new Ke,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Ke,color:new $e,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Ke,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":n={color:new $e,position:new Ke,halfWidth:new Ke,halfHeight:new Ke}}return e[t.id]=n,n}}}function lo(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _n};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _n};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _n,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var co=0;function fo(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function uo(e){const t=new so,n=lo(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},d=new Ke,l=new Bn,u=new Bn;function A(w){let I=0,O=0,v=0,b=0,T=0,G=0,c=0,s=0,M=0,F=0,S=0,R=0,g=0,r=0,h=0,D=0;w.sort(fo);for(let y=0,W=w.length;y<W;y++){const N=w[y],V=N.color,Y=N.intensity,j=N.distance;let B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===1030?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)I+=V.r*Y,O+=V.g*Y,v+=V.b*Y;else if(N.isSunLight){const ee=t.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const z=N.shadow,Q=n.get(N);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[T]=Q,i.sunShadowMap[T]=B;const xe=z.getViewportCount();for(let be=0;be<xe;be++)i.sunShadowMatrix[G+be]=z.getMatrix(be),i.sunShadowCascade[G+be]=z._cascadeData[be];G+=xe,T++}i.sun[b]=ee,b++}else if(N.isDirectionalLight){const ee=t.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const z=N.shadow,Q=n.get(N);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,i.directionalShadow[c]=Q,i.directionalShadowMap[c]=B,i.directionalShadowMatrix[c]=N.shadow.matrix,R++}i.directional[c]=ee,c++}else if(N.isSpotLight){const ee=t.get(N);ee.position.setFromMatrixPosition(N.matrixWorld),ee.color.copy(V).multiplyScalar(Y),ee.distance=j,ee.coneCos=Math.cos(N.angle),ee.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ee.decay=N.decay,i.spot[M]=ee;const z=N.shadow;if(N.map&&(i.spotLightMap[h]=N.map,h++,z.updateMatrices(N),N.castShadow&&D++),i.spotLightMatrix[M]=z.matrix,N.castShadow){const Q=n.get(N);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,i.spotShadow[M]=Q,i.spotShadowMap[M]=B,r++}M++}else if(N.isRectAreaLight){const ee=t.get(N);ee.color.copy(V).multiplyScalar(Y),ee.halfWidth.set(N.width*.5,0,0),ee.halfHeight.set(0,N.height*.5,0),i.rectArea[F]=ee,F++}else if(N.isPointLight){const ee=t.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),ee.distance=N.distance,ee.decay=N.decay,N.castShadow){const z=N.shadow,Q=n.get(N);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,Q.shadowCameraNear=z.camera.near,Q.shadowCameraFar=z.camera.far,i.pointShadow[s]=Q,i.pointShadowMap[s]=B,i.pointShadowMatrix[s]=N.shadow.matrix,g++}i.point[s]=ee,s++}else if(N.isHemisphereLight){const ee=t.get(N);ee.skyColor.copy(N.color).multiplyScalar(Y),ee.groundColor.copy(N.groundColor).multiplyScalar(Y),i.hemi[S]=ee,S++}}F>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=I,i.ambient[1]=O,i.ambient[2]=v;const H=i.hash;(H.sunLength!==b||H.directionalLength!==c||H.pointLength!==s||H.spotLength!==M||H.rectAreaLength!==F||H.hemiLength!==S||H.numSunShadows!==T||H.numDirectionalShadows!==R||H.numPointShadows!==g||H.numSpotShadows!==r||H.numSpotMaps!==h)&&(i.sun.length=b,i.directional.length=c,i.spot.length=M,i.rectArea.length=F,i.point.length=s,i.hemi.length=S,i.sunShadow.length=T,i.sunShadowMap.length=T,i.sunShadowMatrix.length=G,i.sunShadowCascade.length=G,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=g,i.pointShadowMap.length=g,i.pointShadowMatrix.length=g,i.spotShadow.length=r,i.spotShadowMap.length=r,i.spotLightMatrix.length=r+h-D,i.spotLightMap.length=h,i.numSpotLightShadowsWithMaps=D,H.sunLength=b,H.directionalLength=c,H.pointLength=s,H.spotLength=M,H.rectAreaLength=F,H.hemiLength=S,H.numSunShadows=T,H.numDirectionalShadows=R,H.numPointShadows=g,H.numSpotShadows=r,H.numSpotMaps=h,i.version=co++)}function C(w,I){let O=0,v=0,b=0,T=0,G=0,c=0;const s=I.matrixWorldInverse;for(let M=0,F=w.length;M<F;M++){const S=w[M];if(S.isSunLight){const R=i.sun[O];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(s),O++}else if(S.isDirectionalLight){const R=i.directional[v];R.direction.setFromMatrixPosition(S.matrixWorld),d.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(d),R.direction.transformDirection(s),v++}else if(S.isSpotLight){const R=i.spot[T];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(s),R.direction.setFromMatrixPosition(S.matrixWorld),d.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(d),R.direction.transformDirection(s),T++}else if(S.isRectAreaLight){const R=i.rectArea[G];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(s),u.identity(),l.copy(S.matrixWorld),l.premultiply(s),u.extractRotation(l),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(u),R.halfHeight.applyMatrix4(u),G++}else if(S.isPointLight){const R=i.point[b];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(s),b++}else if(S.isHemisphereLight){const R=i.hemi[c];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(s),c++}}}return{setup:A,setupView:C,state:i}}function xi(e){const t=new uo(e),n=[],i=[],d=[];function l(O){I.camera=O,n.length=0,i.length=0,d.length=0}function u(O){O.isLightProbeGrid?d.push(O):n.push(O)}function A(O){i.push(O)}function C(){t.setup(n),d.sort((O,v)=>O.priority-v.priority||O.id-v.id)}function w(O){t.setupView(n,O)}const I={lightsArray:n,shadowsArray:i,lightProbeGridArray:d,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:I,setupLights:C,setupLightsView:w,pushLight:u,pushShadow:A}}function po(e){let t=new WeakMap;function n(d,l=0){const u=t.get(d);let A;return u===void 0?(A=new xi(e),t.set(d,[A])):l>=u.length?(A=new xi(e),u.push(A)):A=u[l],A}function i(){t=new WeakMap}return{get:n,dispose:i}}var ho=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mo=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_o=[new Ke(1,0,0),new Ke(-1,0,0),new Ke(0,1,0),new Ke(0,-1,0),new Ke(0,0,1),new Ke(0,0,-1)],vo=[new Ke(0,-1,0),new Ke(0,-1,0),new Ke(0,0,1),new Ke(0,0,-1),new Ke(0,-1,0),new Ke(0,-1,0)],Ci=new Bn,Xn=new Ke,Et=new Ke;function go(e,t,n){let i=new Gt;const d=new _n,l=new _n,u=new vn,A=new dr,C=new $i,w={},I=n.maxTextureSize,O={0:1,1:0,2:2},v=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _n},radius:{value:4}},vertexShader:ho,fragmentShader:mo}),b=v.clone();b.defines.HORIZONTAL_PASS=1;const T=new Xt;T.setAttribute("position",new Ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const G=new yn(T,v),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let s=this.type;this.render=function(g,r,h){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||g.length===0)return;this.type===2&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const D=e.getRenderTarget(),H=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),W=e.state;W.setBlending(0),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const N=s!==this.type;N&&r.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Y=>Y.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Y=g.length;V<Y;V++){const j=g[V],B=j.shadow;if(B===void 0){ke("WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;d.copy(B.mapSize);const ee=B.getFrameExtents();d.multiply(ee),l.copy(B.mapSize),(d.x>I||d.y>I)&&(d.x>I&&(l.x=Math.floor(I/ee.x),d.x=l.x*ee.x,B.mapSize.x=l.x),d.y>I&&(l.y=Math.floor(I/ee.y),d.y=l.y*ee.y,B.mapSize.y=l.y));const z=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=z,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===3){if(j.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Cn(d.x,d.y,{format:lt,type:In,minFilter:bn,magFilter:bn,generateMipmaps:!1}),B.map.texture.name=j.name+".shadowMap",B.map.depthTexture=new kn(d.x,d.y,Ot),B.map.depthTexture.name=j.name+".shadowMapDepth",B.map.depthTexture.format=ot,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=On,B.map.depthTexture.magFilter=On}else j.isPointLight?(B.map=new $n(d.x),B.map.depthTexture=new Vt(d.x,Zn)):(B.map=new Cn(d.x,d.y),B.map.depthTexture=new kn(d.x,d.y,Zn)),B.map.depthTexture.name=j.name+".shadowMap",B.map.depthTexture.format=ot,this.type===1?(B.map.depthTexture.compareFunction=z?518:515,B.map.depthTexture.minFilter=bn,B.map.depthTexture.magFilter=bn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=On,B.map.depthTexture.magFilter=On);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==d.x||B.map.height!==d.y)&&B.map.setSize(d.x,d.y);const Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();j.isPointLight!==!0&&B.updateMatrices(j,h);const xe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:h.layers;for(let be=0;be<Q;be++){const J=B.getCamera(be);if(j.isPointLight){const ne=B.camera,ve=B.matrix,Te=j.distance||ne.far;Te!==ne.far&&(ne.far=Te,ne.updateProjectionMatrix()),Xn.setFromMatrixPosition(j.matrixWorld),ne.position.copy(Xn),Et.copy(ne.position),Et.add(_o[be]),ne.up.copy(vo[be]),ne.lookAt(Et),ne.updateMatrixWorld(),ve.makeTranslation(-Xn.x,-Xn.y,-Xn.z),Ci.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ci,ne.coordinateSystem,ne.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,be),e.clear();else{be===0&&(e.setRenderTarget(B.map),e.clear());const ne=B.getViewport(be);u.set(l.x*ne.x,l.y*ne.y,l.x*ne.z,l.y*ne.w),W.viewport(u)}i=B.getFrustum(be),S(r,h,J,j,xe,this.type)}B.isPointLightShadow!==!0&&this.type===3&&M(B,h),B.needsUpdate=!1}s=this.type,c.needsUpdate=!1,e.setRenderTarget(D,H,y)};function M(g,r){const h=t.update(G);v.defines.VSM_SAMPLES!==g.blurSamples&&(v.defines.VSM_SAMPLES=g.blurSamples,b.defines.VSM_SAMPLES=g.blurSamples,v.needsUpdate=!0,b.needsUpdate=!0),g.mapPass===null?g.mapPass=new Cn(d.x,d.y,{format:lt,type:In}):(g.mapPass.width!==g.map.width||g.mapPass.height!==g.map.height)&&g.mapPass.setSize(g.map.width,g.map.height),v.uniforms.shadow_pass.value=g.map.depthTexture,v.uniforms.resolution.value.set(g.map.width,g.map.height),v.uniforms.radius.value=g.radius,e.setRenderTarget(g.mapPass),e.clear(),e.renderBufferDirect(r,null,h,v,G,null),b.uniforms.shadow_pass.value=g.mapPass.texture,b.uniforms.resolution.value.set(g.map.width,g.map.height),b.uniforms.radius.value=g.radius,e.setRenderTarget(g.map),e.clear(),e.renderBufferDirect(r,null,h,b,G,null)}function F(g,r,h,D){let H=null;const y=h.isPointLight===!0?g.customDistanceMaterial:g.customDepthMaterial;if(y!==void 0)H=y;else if(H=h.isPointLight===!0?C:A,e.localClippingEnabled&&r.clipShadows===!0&&Array.isArray(r.clippingPlanes)&&r.clippingPlanes.length!==0||r.displacementMap&&r.displacementScale!==0||r.alphaMap&&r.alphaTest>0||r.map&&r.alphaTest>0||r.alphaToCoverage===!0){const W=H.uuid,N=r.uuid;let V=w[W];V===void 0&&(V={},w[W]=V);let Y=V[N];Y===void 0&&(Y=H.clone(),V[N]=Y,r.addEventListener("dispose",R)),H=Y}if(H.visible=r.visible,H.wireframe=r.wireframe,D===3?H.side=r.shadowSide!==null?r.shadowSide:r.side:H.side=r.shadowSide!==null?r.shadowSide:O[r.side],H.alphaMap=r.alphaMap,H.alphaTest=r.alphaToCoverage===!0?.5:r.alphaTest,H.map=r.map,H.clipShadows=r.clipShadows,H.clippingPlanes=r.clippingPlanes,H.clipIntersection=r.clipIntersection,H.displacementMap=r.displacementMap,H.displacementScale=r.displacementScale,H.displacementBias=r.displacementBias,H.wireframeLinewidth=r.wireframeLinewidth,H.linewidth=r.linewidth,h.isPointLight===!0&&H.isMeshDistanceMaterial===!0){const W=e.properties.get(H);W.light=h}return H}function S(g,r,h,D,H,y){if(g.visible===!1)return;if(g.layers.test(H)&&(g.isMesh||g.isLine||g.isPoints)&&(g.castShadow||g.receiveShadow&&y===3)&&(!g.frustumCulled||g.intersectsFrustum(i))){g.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,g.matrixWorld);const N=t.update(g),V=g.material;if(Array.isArray(V)){const Y=N.groups;for(let j=0,B=Y.length;j<B;j++){const ee=Y[j],z=V[ee.materialIndex];if(z&&z.visible){const Q=F(g,z,D,y);g.onBeforeShadow(e,g,r,h,N,Q,ee),e.renderBufferDirect(h,null,N,Q,g,ee),g.onAfterShadow(e,g,r,h,N,Q,ee)}}}else if(V.visible){const Y=F(g,V,D,y);g.onBeforeShadow(e,g,r,h,N,Y,null),e.renderBufferDirect(h,null,N,Y,g,null),g.onAfterShadow(e,g,r,h,N,Y,null)}}const W=g.children;for(let N=0,V=W.length;N<V;N++)S(W[N],r,h,D,H,y)}function R(g){g.target.removeEventListener("dispose",R);for(const r in w){const h=w[r],D=g.target.uuid;D in h&&(h[D].dispose(),delete h[D])}}}function So(e,t){function n(){let p=!1;const Z=new vn;let X=null;const ie=new vn(0,0,0,0);return{setMask:function(pe){X!==pe&&!p&&(e.colorMask(pe,pe,pe,pe),X=pe)},setLocked:function(pe){p=pe},setClear:function(pe,fe,K,Se,Ue){Ue===!0&&(pe*=Se,fe*=Se,K*=Se),Z.set(pe,fe,K,Se),ie.equals(Z)===!1&&(e.clearColor(pe,fe,K,Se),ie.copy(Z))},reset:function(){p=!1,X=null,ie.set(-1,0,0,0)}}}function i(){let p=!1,Z=!1,X=null,ie=null,pe=null;return{setReversed:function(fe){if(Z!==fe){const K=t.get("EXT_clip_control");fe?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),Z=fe;const Se=pe;pe=null,this.setClear(Se)}},getReversed:function(){return Z},setTest:function(fe){fe?ue(e.DEPTH_TEST):Fe(e.DEPTH_TEST)},setMask:function(fe){X!==fe&&!p&&(e.depthMask(fe),X=fe)},setFunc:function(fe){if(Z&&(fe=Gi[fe]),ie!==fe){switch(fe){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ie=fe}},setLocked:function(fe){p=fe},setClear:function(fe){pe!==fe&&(pe=fe,Z&&(fe=1-fe),e.clearDepth(fe))},reset:function(){p=!1,X=null,ie=null,pe=null,Z=!1}}}function d(){let p=!1,Z=null,X=null,ie=null,pe=null,fe=null,K=null,Se=null,Ue=null;return{setTest:function(Me){p||(Me?ue(e.STENCIL_TEST):Fe(e.STENCIL_TEST))},setMask:function(Me){Z!==Me&&!p&&(e.stencilMask(Me),Z=Me)},setFunc:function(Me,de,Ie){(X!==Me||ie!==de||pe!==Ie)&&(e.stencilFunc(Me,de,Ie),X=Me,ie=de,pe=Ie)},setOp:function(Me,de,Ie){(fe!==Me||K!==de||Se!==Ie)&&(e.stencilOp(Me,de,Ie),fe=Me,K=de,Se=Ie)},setLocked:function(Me){p=Me},setClear:function(Me){Ue!==Me&&(e.clearStencil(Me),Ue=Me)},reset:function(){p=!1,Z=null,X=null,ie=null,pe=null,fe=null,K=null,Se=null,Ue=null}}}const l=new n,u=new i,A=new d;let C={};const w=new WeakMap;let I={},O={},v={},b=new WeakMap,T=[],G=null,c=!1,s=null,M=null,F=null,S=null,R=null,g=null,r=null,h=new $e(0,0,0),D=0,H=!1,y=null,W=null,N=null,V=null,Y=null;const j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,ee=0;const z=e.getParameter(e.VERSION);z.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=ee>=1):z.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=ee>=2);let Q=null,xe={};const be=e.getParameter(e.SCISSOR_BOX),J=e.getParameter(e.VIEWPORT),ne=new vn().fromArray(be),ve=new vn().fromArray(J);function Te(p,Z,X,ie){const pe=new Uint8Array(4),fe=e.createTexture();e.bindTexture(p,fe),e.texParameteri(p,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(p,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let K=0;K<X;K++)p===e.TEXTURE_3D||p===e.TEXTURE_2D_ARRAY?e.texImage3D(Z,0,e.RGBA,1,1,ie,0,e.RGBA,e.UNSIGNED_BYTE,pe):e.texImage2D(Z+K,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,pe);return fe}const Le={};Le[e.TEXTURE_2D]=Te(e.TEXTURE_2D,e.TEXTURE_2D,1),Le[e.TEXTURE_CUBE_MAP]=Te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[e.TEXTURE_2D_ARRAY]=Te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Le[e.TEXTURE_3D]=Te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),A.setClear(0),ue(e.DEPTH_TEST),u.setFunc(3),je(!1),cn(1),ue(e.CULL_FACE),ln(0);function ue(p){I[p]!==!0&&(e.enable(p),I[p]=!0)}function Fe(p){I[p]!==!1&&(e.disable(p),I[p]=!1)}function Ve(p,Z){return p===e.FRAMEBUFFER?v[e.DRAW_FRAMEBUFFER]===Z&&v[e.READ_FRAMEBUFFER]===Z?!1:(e.bindFramebuffer(e.FRAMEBUFFER,Z),v[e.DRAW_FRAMEBUFFER]=Z,v[e.READ_FRAMEBUFFER]=Z,!0):v[p]===Z?!1:(e.bindFramebuffer(p,Z),v[p]=Z,!0)}function Ce(p){return p===e.FRAMEBUFFER&&(p=e.DRAW_FRAMEBUFFER),v[p]||null}function on(p,Z){let X=T,ie=!1;if(p){X=b.get(Z),X===void 0&&(X=[],b.set(Z,X));const pe=p.textures;if(X.length!==pe.length||X[0]!==e.COLOR_ATTACHMENT0){for(let fe=0,K=pe.length;fe<K;fe++)X[fe]=e.COLOR_ATTACHMENT0+fe;X.length=pe.length,ie=!0}}else X[0]!==e.BACK&&(X[0]=e.BACK,ie=!0);ie&&e.drawBuffers(X)}function En(p){return G!==p?(e.useProgram(p),G=p,!0):!1}const sn={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};sn[103]=e.MIN,sn[104]=e.MAX;const en={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ln(p,Z,X,ie,pe,fe,K,Se,Ue,Me){if(p===0){c===!0&&(Fe(e.BLEND),c=!1);return}if(c===!1&&(ue(e.BLEND),c=!0),p!==5){if(p!==s||Me!==H){if((M!==100||R!==100)&&(e.blendEquation(e.FUNC_ADD),M=100,R=100),Me)switch(p){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ze("WebGLState: Invalid blending: ",p)}else switch(p){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",p)}F=null,S=null,g=null,r=null,h.set(0,0,0),D=0,s=p,H=Me}return}pe=pe||Z,fe=fe||X,K=K||ie,(Z!==M||pe!==R)&&(e.blendEquationSeparate(sn[Z],sn[pe]),M=Z,R=pe),(X!==F||ie!==S||fe!==g||K!==r)&&(e.blendFuncSeparate(en[X],en[ie],en[fe],en[K]),F=X,S=ie,g=fe,r=K),(Se.equals(h)===!1||Ue!==D)&&(e.blendColor(Se.r,Se.g,Se.b,Ue),h.copy(Se),D=Ue),s=p,H=!1}function Mn(p,Z){p.side===2?Fe(e.CULL_FACE):ue(e.CULL_FACE);let X=p.side===1;Z&&(X=!X),je(X),p.blending===1&&p.transparent===!1?ln(0):ln(p.blending,p.blendEquation,p.blendSrc,p.blendDst,p.blendEquationAlpha,p.blendSrcAlpha,p.blendDstAlpha,p.blendColor,p.blendAlpha,p.premultipliedAlpha),u.setFunc(p.depthFunc),u.setTest(p.depthTest),u.setMask(p.depthWrite),l.setMask(p.colorWrite);const ie=p.stencilWrite;A.setTest(ie),ie&&(A.setMask(p.stencilWriteMask),A.setFunc(p.stencilFunc,p.stencilRef,p.stencilFuncMask),A.setOp(p.stencilFail,p.stencilZFail,p.stencilZPass)),hn(p.polygonOffset,p.polygonOffsetFactor,p.polygonOffsetUnits),p.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):Fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function je(p){y!==p&&(p?e.frontFace(e.CW):e.frontFace(e.CCW),y=p)}function cn(p){p!==0?(ue(e.CULL_FACE),p!==W&&(p===1?e.cullFace(e.BACK):p===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Fe(e.CULL_FACE),W=p}function gn(p){p!==N&&(B&&e.lineWidth(p),N=p)}function hn(p,Z,X){p?(ue(e.POLYGON_OFFSET_FILL),(V!==Z||Y!==X)&&(V=Z,Y=X,u.getReversed()&&(Z=-Z,X=-X),e.polygonOffset(Z,X))):Fe(e.POLYGON_OFFSET_FILL)}function Tn(p){p?ue(e.SCISSOR_TEST):Fe(e.SCISSOR_TEST)}function E(p){p===void 0&&(p=e.TEXTURE0+j-1),Q!==p&&(e.activeTexture(p),Q=p)}function Rn(p,Z,X){X===void 0&&(Q===null?X=e.TEXTURE0+j-1:X=Q);let ie=xe[X];ie===void 0&&(ie={type:void 0,texture:void 0},xe[X]=ie),(ie.type!==p||ie.texture!==Z)&&(Q!==X&&(e.activeTexture(X),Q=X),e.bindTexture(p,Z||Le[p]),ie.type=p,ie.texture=Z)}function We(){const p=xe[Q];p!==void 0&&p.type!==void 0&&(e.bindTexture(p.type,null),p.type=void 0,p.texture=void 0)}function rn(){try{e.compressedTexImage2D(...arguments)}catch(p){Ze("WebGLState:",p)}}function oe(){try{e.compressedTexImage3D(...arguments)}catch(p){Ze("WebGLState:",p)}}function Ye(){try{e.texSubImage2D(...arguments)}catch(p){Ze("WebGLState:",p)}}function Re(){try{e.texSubImage3D(...arguments)}catch(p){Ze("WebGLState:",p)}}function Pe(){try{e.compressedTexSubImage2D(...arguments)}catch(p){Ze("WebGLState:",p)}}function fn(){try{e.compressedTexSubImage3D(...arguments)}catch(p){Ze("WebGLState:",p)}}function f(){try{e.texStorage2D(...arguments)}catch(p){Ze("WebGLState:",p)}}function a(){try{e.texStorage3D(...arguments)}catch(p){Ze("WebGLState:",p)}}function L(){try{e.texImage2D(...arguments)}catch(p){Ze("WebGLState:",p)}}function q(){try{e.texImage3D(...arguments)}catch(p){Ze("WebGLState:",p)}}function k(p){return O[p]!==void 0?O[p]:e.getParameter(p)}function re(p,Z){O[p]!==Z&&(e.pixelStorei(p,Z),O[p]=Z)}function ae(p){ne.equals(p)===!1&&(e.scissor(p.x,p.y,p.z,p.w),ne.copy(p))}function _(p){ve.equals(p)===!1&&(e.viewport(p.x,p.y,p.z,p.w),ve.copy(p))}function $(p,Z){let X=w.get(Z);X===void 0&&(X=new WeakMap,w.set(Z,X));let ie=X.get(p);ie===void 0&&(ie=e.getUniformBlockIndex(Z,p.name),e.uniformBlockBinding(Z,ie,ie),X.set(p,ie))}function me(p,Z,X){const ie=w.get(Z).get(p);C[ie]!==X&&(e.bindBufferBase(e.UNIFORM_BUFFER,ie,X),C[ie]=X)}function Ee(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),u.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),I={},O={},Q=null,xe={},v={},C={},b=new WeakMap,T=[],G=null,c=!1,s=null,M=null,F=null,S=null,R=null,g=null,r=null,h=new $e(0,0,0),D=0,H=!1,y=null,W=null,N=null,V=null,Y=null,ne.set(0,0,e.canvas.width,e.canvas.height),ve.set(0,0,e.canvas.width,e.canvas.height),l.reset(),u.reset(),A.reset()}return{buffers:{color:l,depth:u,stencil:A},enable:ue,disable:Fe,bindFramebuffer:Ve,getBoundFramebuffer:Ce,drawBuffers:on,useProgram:En,setBlending:ln,setMaterial:Mn,setFlipSided:je,setCullFace:cn,setLineWidth:gn,setPolygonOffset:hn,setScissorTest:Tn,activeTexture:E,bindTexture:Rn,unbindTexture:We,compressedTexImage2D:rn,compressedTexImage3D:oe,texImage2D:L,texImage3D:q,pixelStorei:re,getParameter:k,updateUBOMapping:$,uniformBlockBinding:me,texStorage2D:f,texStorage3D:a,texSubImage2D:Ye,texSubImage3D:Re,compressedTexSubImage2D:Pe,compressedTexSubImage3D:fn,scissor:ae,viewport:_,reset:Ee}}function Eo(e,t,n,i,d,l,u){const A=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,C=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),w=new _n,I=new WeakMap,O=new Set;let v;const b=new WeakMap,T=new Set,G=new FinalizationRegistry(f=>T.delete(f));let c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function s(f,a){return c?new OffscreenCanvas(f,a):Bi("canvas")}function M(f,a,L){let q=1;const k=fn(f);if((k.width>L||k.height>L)&&(q=L/Math.max(k.width,k.height)),q<1)if(typeof HTMLImageElement<"u"&&f instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&f instanceof ImageBitmap||typeof VideoFrame<"u"&&f instanceof VideoFrame){const re=Math.floor(q*k.width),ae=Math.floor(q*k.height);v===void 0&&(v=s(re,ae));const _=a?s(re,ae):v;return _.width=re,_.height=ae,_.getContext("2d").drawImage(f,0,0,re,ae),ke("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+re+"x"+ae+")."),_}else return"data"in f&&ke("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),f;return f}function F(f){return f.type===1015&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:f.generateMipmaps}function S(f){e.generateMipmap(f)}function R(f){return f.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:f.isWebGL3DRenderTarget?e.TEXTURE_3D:f.isWebGLArrayRenderTarget||f.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function g(f,a,L,q,k,re=!1){if(f!==null){if(e[f]!==void 0)return e[f];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+f+"'")}let ae;q&&(ae=t.get("EXT_texture_norm16"),ae||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _=a;if(a===e.RED&&(L===e.FLOAT&&(_=e.R32F),L===e.HALF_FLOAT&&(_=e.R16F),L===e.UNSIGNED_BYTE&&(_=e.R8),L===e.UNSIGNED_SHORT&&ae&&(_=ae.R16_EXT),L===e.SHORT&&ae&&(_=ae.R16_SNORM_EXT)),a===e.RED_INTEGER&&(L===e.UNSIGNED_BYTE&&(_=e.R8UI),L===e.UNSIGNED_SHORT&&(_=e.R16UI),L===e.UNSIGNED_INT&&(_=e.R32UI),L===e.BYTE&&(_=e.R8I),L===e.SHORT&&(_=e.R16I),L===e.INT&&(_=e.R32I)),a===e.RG&&(L===e.FLOAT&&(_=e.RG32F),L===e.HALF_FLOAT&&(_=e.RG16F),L===e.UNSIGNED_BYTE&&(_=e.RG8),L===e.UNSIGNED_SHORT&&ae&&(_=ae.RG16_EXT),L===e.SHORT&&ae&&(_=ae.RG16_SNORM_EXT)),a===e.RG_INTEGER&&(L===e.UNSIGNED_BYTE&&(_=e.RG8UI),L===e.UNSIGNED_SHORT&&(_=e.RG16UI),L===e.UNSIGNED_INT&&(_=e.RG32UI),L===e.BYTE&&(_=e.RG8I),L===e.SHORT&&(_=e.RG16I),L===e.INT&&(_=e.RG32I)),a===e.RGB_INTEGER&&(L===e.UNSIGNED_BYTE&&(_=e.RGB8UI),L===e.UNSIGNED_SHORT&&(_=e.RGB16UI),L===e.UNSIGNED_INT&&(_=e.RGB32UI),L===e.BYTE&&(_=e.RGB8I),L===e.SHORT&&(_=e.RGB16I),L===e.INT&&(_=e.RGB32I)),a===e.RGBA_INTEGER&&(L===e.UNSIGNED_BYTE&&(_=e.RGBA8UI),L===e.UNSIGNED_SHORT&&(_=e.RGBA16UI),L===e.UNSIGNED_INT&&(_=e.RGBA32UI),L===e.BYTE&&(_=e.RGBA8I),L===e.SHORT&&(_=e.RGBA16I),L===e.INT&&(_=e.RGBA32I)),a===e.RGB&&(L===e.UNSIGNED_SHORT&&ae&&(_=ae.RGB16_EXT),L===e.SHORT&&ae&&(_=ae.RGB16_SNORM_EXT),L===e.UNSIGNED_INT_5_9_9_9_REV&&(_=e.RGB9_E5),L===e.UNSIGNED_INT_10F_11F_11F_REV&&(_=e.R11F_G11F_B10F)),a===e.RGBA){const $=re?Wt:Je.getTransfer(k);L===e.FLOAT&&(_=e.RGBA32F),L===e.HALF_FLOAT&&(_=e.RGBA16F),L===e.UNSIGNED_BYTE&&(_=$==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),L===e.UNSIGNED_SHORT&&ae&&(_=ae.RGBA16_EXT),L===e.SHORT&&ae&&(_=ae.RGBA16_SNORM_EXT),L===e.UNSIGNED_SHORT_4_4_4_4&&(_=e.RGBA4),L===e.UNSIGNED_SHORT_5_5_5_1&&(_=e.RGB5_A1)}return(_===e.R16F||_===e.R32F||_===e.RG16F||_===e.RG32F||_===e.RGBA16F||_===e.RGBA32F)&&t.get("EXT_color_buffer_float"),_}function r(f,a){let L;return f?a===null||a===1014||a===1020?L=e.DEPTH24_STENCIL8:a===1015?L=e.DEPTH32F_STENCIL8:a===1012&&(L=e.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===1014||a===1020?L=e.DEPTH_COMPONENT24:a===1015?L=e.DEPTH_COMPONENT32F:a===1012&&(L=e.DEPTH_COMPONENT16),L}function h(f,a){return F(f)===!0||f.isFramebufferTexture&&f.minFilter!==1003&&f.minFilter!==1006?Math.log2(Math.max(a.width,a.height))+1:f.mipmaps.length>0?f.mipmaps.length:f.isCompressedTexture&&Array.isArray(f.image)?a.mipmaps.length:1}function D(f){const a=new WeakRef(f);i.get(f).__ref=a,T.add(a),G.register(f,a,a)}function H(f){const a=i.get(f).__ref;a!==void 0&&(T.delete(a),G.unregister(a))}function y(f){N(f.target)}function W(f){V(f.target)}function N(f){f.removeEventListener("dispose",y),H(f),j(f),f.isVideoTexture&&I.delete(f),f.isHTMLTexture&&O.delete(f)}function V(f){f.removeEventListener("dispose",W),H(f),ee(f)}function Y(){for(const f of T){const a=f.deref();a!==void 0&&(a.isRenderTarget===!0?V(a):N(a))}T.clear(),O.clear()}function j(f){const a=i.get(f);if(a.__webglInit===void 0)return;const L=f.source,q=b.get(L);if(q){const k=q[a.__cacheKey];k.usedTimes--,k.usedTimes===0&&B(f),Object.keys(q).length===0&&b.delete(L)}i.remove(f)}function B(f){const a=i.get(f);e.deleteTexture(a.__webglTexture);const L=f.source,q=b.get(L);delete q[a.__cacheKey],u.memory.textures--}function ee(f){const a=i.get(f);a.__depthDisposeCallback&&a.__depthDisposeCallback();const L=f.depthTexture;if(L&&L.renderTarget===f&&N(L),f.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(a.__webglFramebuffer[k]))for(let re=0;re<a.__webglFramebuffer[k].length;re++)e.deleteFramebuffer(a.__webglFramebuffer[k][re]);else e.deleteFramebuffer(a.__webglFramebuffer[k]);a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer[k])}else{if(Array.isArray(a.__webglFramebuffer))for(let k=0;k<a.__webglFramebuffer.length;k++)e.deleteFramebuffer(a.__webglFramebuffer[k]);else e.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&e.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let k=0;k<a.__webglColorRenderbuffer.length;k++)a.__webglColorRenderbuffer[k]&&e.deleteRenderbuffer(a.__webglColorRenderbuffer[k]);a.__webglDepthRenderbuffer&&e.deleteRenderbuffer(a.__webglDepthRenderbuffer)}const q=f.textures;for(let k=0,re=q.length;k<re;k++){const ae=i.get(q[k]);ae.__webglTexture&&(e.deleteTexture(ae.__webglTexture),u.memory.textures--),i.remove(q[k])}i.remove(f)}let z=0;function Q(){z=0}function xe(){return z}function be(f){z=f}function J(){const f=z;return f>=d.maxTextures&&ke("WebGLTextures: Trying to use "+(f+1)+" texture units while this GPU supports only "+d.maxTextures),z+=1,f}function ne(f){const a=[];return a.push(f.wrapS),a.push(f.wrapT),a.push(f.wrapR||0),a.push(f.magFilter),a.push(f.minFilter),a.push(f.anisotropy),a.push(f.internalFormat),a.push(f.format),a.push(f.type),a.push(f.generateMipmaps),a.push(f.mipmapsAutoUpdate),a.push(f.premultiplyAlpha),a.push(f.flipY),a.push(f.unpackAlignment),a.push(f.colorSpace),a.join()}function ve(f,a){const L=i.get(f);if(f.isVideoTexture&&Re(f),f.isRenderTargetTexture===!1&&f.isExternalTexture!==!0&&f.version>0&&L.__version!==f.version){const q=f.image;if(q===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ln(L,f,a);return}}else f.isExternalTexture&&(L.__webglTexture=f.sourceTexture?f.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,L.__webglTexture,e.TEXTURE0+a)}function Te(f,a){const L=i.get(f);if(f.isRenderTargetTexture===!1&&f.version>0&&L.__version!==f.version){ln(L,f,a);return}else f.isExternalTexture&&(L.__webglTexture=f.sourceTexture?f.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,L.__webglTexture,e.TEXTURE0+a)}function Le(f,a){const L=i.get(f);if(f.isRenderTargetTexture===!1&&f.version>0&&L.__version!==f.version){ln(L,f,a);return}n.bindTexture(e.TEXTURE_3D,L.__webglTexture,e.TEXTURE0+a)}function ue(f,a){const L=i.get(f);if(f.version>0&&L.__version!==f.version){Mn(L,f,a);return}n.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+a)}const Fe={[Xi]:e.REPEAT,[dt]:e.CLAMP_TO_EDGE,[Oi]:e.MIRRORED_REPEAT},Ve={[On]:e.NEAREST,[Ft]:e.NEAREST_MIPMAP_NEAREST,[Vi]:e.NEAREST_MIPMAP_LINEAR,[bn]:e.LINEAR,[cr]:e.LINEAR_MIPMAP_NEAREST,[ut]:e.LINEAR_MIPMAP_LINEAR},Ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function on(f,a){let L=a.magFilter,q=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has("OES_texture_float_linear")===!1&&((L!==1003||q!==1003&&q!==1004)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=On,q=q!==1003&&q!==1006&&a.mipmaps.length>0?Ft:On),e.texParameteri(f,e.TEXTURE_WRAP_S,Fe[a.wrapS]),e.texParameteri(f,e.TEXTURE_WRAP_T,Fe[a.wrapT]),(f===e.TEXTURE_3D||f===e.TEXTURE_2D_ARRAY)&&e.texParameteri(f,e.TEXTURE_WRAP_R,Fe[a.wrapR]),e.texParameteri(f,e.TEXTURE_MAG_FILTER,Ve[L]),e.texParameteri(f,e.TEXTURE_MIN_FILTER,Ve[q]),a.compareFunction&&(e.texParameteri(f,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(f,e.TEXTURE_COMPARE_FUNC,Ce[a.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(f,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,d.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function En(f,a){let L=!1;f.__webglInit===void 0&&(f.__webglInit=!0,a.addEventListener("dispose",y),D(a));const q=a.source;let k=b.get(q);k===void 0&&(k={},b.set(q,k));const re=ne(a);if(re!==f.__cacheKey){k[re]===void 0&&(k[re]={texture:e.createTexture(),usedTimes:0},u.memory.textures++,L=!0),k[re].usedTimes++;const ae=k[f.__cacheKey];ae!==void 0&&(k[f.__cacheKey].usedTimes--,ae.usedTimes===0&&B(a)),f.__cacheKey=re,f.__webglTexture=k[re].texture}return L}function sn(f,a,L){return Math.floor(Math.floor(f/L)/a)}function en(f,a,L,q){const re=f.updateRanges;if(re.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,a.width,a.height,L,q,a.data);else{re.sort((Ee,p)=>Ee.start-p.start);let ae=0;for(let Ee=1;Ee<re.length;Ee++){const p=re[ae],Z=re[Ee],X=p.start+p.count,ie=sn(Z.start,a.width,4),pe=sn(p.start,a.width,4);Z.start<=X+1&&ie===pe&&sn(Z.start+Z.count-1,a.width,4)===ie?p.count=Math.max(p.count,Z.start+Z.count-p.start):(++ae,re[ae]=Z)}re.length=ae+1;const _=n.getParameter(e.UNPACK_ROW_LENGTH),$=n.getParameter(e.UNPACK_SKIP_PIXELS),me=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,a.width);for(let Ee=0,p=re.length;Ee<p;Ee++){const Z=re[Ee],X=Math.floor(Z.start/4),ie=Math.ceil(Z.count/4),pe=X%a.width,fe=Math.floor(X/a.width),K=ie,Se=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,pe),n.pixelStorei(e.UNPACK_SKIP_ROWS,fe),n.texSubImage2D(e.TEXTURE_2D,0,pe,fe,K,Se,L,q,a.data)}f.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,_),n.pixelStorei(e.UNPACK_SKIP_PIXELS,$),n.pixelStorei(e.UNPACK_SKIP_ROWS,me)}}function ln(f,a,L){let q=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(q=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(q=e.TEXTURE_3D);const k=En(f,a),re=a.source;n.bindTexture(q,f.__webglTexture,e.TEXTURE0+L);const ae=i.get(re);if(re.version!==ae.__version||k===!0){if(n.activeTexture(e.TEXTURE0+L),!(typeof ImageBitmap<"u"&&a.image instanceof ImageBitmap)){const K=Je.getPrimaries(Je.workingColorSpace),Se=a.colorSpace===""?null:Je.getPrimaries(a.colorSpace),Ue=a.colorSpace===""||K===Se?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let _=M(a.image,!1,d.maxTextureSize);_=Pe(a,_);const $=l.convert(a.format,a.colorSpace),me=l.convert(a.type);let Ee=g(a.internalFormat,$,me,a.normalized,a.colorSpace,a.isVideoTexture);on(q,a);let p;const Z=a.mipmaps,X=a.isVideoTexture!==!0,ie=ae.__version===void 0||k===!0,pe=re.dataReady,fe=h(a,_);if(a.isDepthTexture)Ee=r(a.format===qn,a.type),ie&&(X?n.texStorage2D(e.TEXTURE_2D,1,Ee,_.width,_.height):n.texImage2D(e.TEXTURE_2D,0,Ee,_.width,_.height,0,$,me,null));else if(a.isDataTexture)if(Z.length>0){X&&ie&&n.texStorage2D(e.TEXTURE_2D,fe,Ee,Z[0].width,Z[0].height);for(let K=0,Se=Z.length;K<Se;K++)p=Z[K],X?pe&&n.texSubImage2D(e.TEXTURE_2D,K,0,0,p.width,p.height,$,me,p.data):n.texImage2D(e.TEXTURE_2D,K,Ee,p.width,p.height,0,$,me,p.data);a.generateMipmaps=!1}else X?(ie&&n.texStorage2D(e.TEXTURE_2D,fe,Ee,_.width,_.height),pe&&en(a,_,$,me)):n.texImage2D(e.TEXTURE_2D,0,Ee,_.width,_.height,0,$,me,_.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){X&&ie&&n.texStorage3D(e.TEXTURE_2D_ARRAY,fe,Ee,Z[0].width,Z[0].height,_.depth);for(let K=0,Se=Z.length;K<Se;K++)if(p=Z[K],a.format!==1023)if($!==null)if(X){if(pe)if(a.layerUpdates.size>0){const Ue=zt(p.width,p.height,a.format,a.type);for(const Me of a.layerUpdates){const de=p.data.subarray(Me*Ue/p.data.BYTES_PER_ELEMENT,(Me+1)*Ue/p.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,Me,p.width,p.height,1,$,de)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,0,p.width,p.height,_.depth,$,p.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,K,Ee,p.width,p.height,_.depth,0,p.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?pe&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,0,p.width,p.height,_.depth,$,me,p.data):n.texImage3D(e.TEXTURE_2D_ARRAY,K,Ee,p.width,p.height,_.depth,0,$,me,p.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{X&&ie&&n.texStorage2D(e.TEXTURE_2D,fe,Ee,Z[0].width,Z[0].height);for(let K=0,Se=Z.length;K<Se;K++)p=Z[K],a.format!==1023?$!==null?X?pe&&n.compressedTexSubImage2D(e.TEXTURE_2D,K,0,0,p.width,p.height,$,p.data):n.compressedTexImage2D(e.TEXTURE_2D,K,Ee,p.width,p.height,0,p.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?pe&&n.texSubImage2D(e.TEXTURE_2D,K,0,0,p.width,p.height,$,me,p.data):n.texImage2D(e.TEXTURE_2D,K,Ee,p.width,p.height,0,$,me,p.data)}else if(a.isDataArrayTexture)if(X){if(ie&&n.texStorage3D(e.TEXTURE_2D_ARRAY,fe,Ee,_.width,_.height,_.depth),pe)if(a.layerUpdates.size>0){const K=zt(_.width,_.height,a.format,a.type);for(const Se of a.layerUpdates){const Ue=_.data.subarray(Se*K/_.data.BYTES_PER_ELEMENT,(Se+1)*K/_.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Se,_.width,_.height,1,$,me,Ue)}a.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,_.width,_.height,_.depth,$,me,_.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ee,_.width,_.height,_.depth,0,$,me,_.data);else if(a.isData3DTexture)X?(ie&&n.texStorage3D(e.TEXTURE_3D,fe,Ee,_.width,_.height,_.depth),pe&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,_.width,_.height,_.depth,$,me,_.data)):n.texImage3D(e.TEXTURE_3D,0,Ee,_.width,_.height,_.depth,0,$,me,_.data);else if(a.isFramebufferTexture){if(ie)if(X)n.texStorage2D(e.TEXTURE_2D,fe,Ee,_.width,_.height);else{let K=_.width,Se=_.height;for(let Ue=0;Ue<fe;Ue++)n.texImage2D(e.TEXTURE_2D,Ue,Ee,K,Se,0,$,me,null),K>>=1,Se>>=1}}else if(a.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){const K=e.canvas;if(K.getAttribute("content")!=="drawable"&&K.setAttribute("content","drawable"),_.hasAttribute("drawable")||_.setAttribute("drawable",""),_.parentNode!==K){K.appendChild(_),O.add(a),K.onpaint=de=>{const Ie=de.changedElements;for(const ze of O)Ie.includes(ze.image)&&(ze.needsUpdate=!0)},K.requestPaint();return}let Se;try{Se=K.getElementImageDefaultSize(_)}catch(de){if(de.name!=="InvalidStateError")throw de;K.requestPaint();return}const Ue=Math.ceil(Se.width),Me=Math.ceil(Se.height);if(Ue===0||Me===0)return;(ie||f.__width!==Ue||f.__height!==Me)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ue,Me,0,e.RGBA,e.UNSIGNED_BYTE,null),f.__width=Ue,f.__height=Me),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,_,{width:Ue,height:Me}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Z.length>0){if(X&&ie){const K=fn(Z[0]);n.texStorage2D(e.TEXTURE_2D,fe,Ee,K.width,K.height)}for(let K=0,Se=Z.length;K<Se;K++)p=Z[K],X?pe&&n.texSubImage2D(e.TEXTURE_2D,K,0,0,$,me,p):n.texImage2D(e.TEXTURE_2D,K,Ee,$,me,p);a.generateMipmaps=!1}else if(X){if(ie){const K=fn(_);n.texStorage2D(e.TEXTURE_2D,fe,Ee,K.width,K.height)}pe&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,$,me,_)}else n.texImage2D(e.TEXTURE_2D,0,Ee,$,me,_);F(a)&&a.mipmapsAutoUpdate===!0&&S(q),ae.__version=re.version,a.onUpdate&&a.onUpdate(a)}f.__version=a.version}function Mn(f,a,L){if(a.image.length!==6)return;const q=En(f,a),k=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,f.__webglTexture,e.TEXTURE0+L);const re=i.get(k);if(k.version!==re.__version||q===!0){n.activeTexture(e.TEXTURE0+L);const ae=Je.getPrimaries(Je.workingColorSpace),_=a.colorSpace===""?null:Je.getPrimaries(a.colorSpace),$=a.colorSpace===""||ae===_?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const me=a.isCompressedTexture||a.image[0].isCompressedTexture,Ee=a.image[0]&&a.image[0].isDataTexture,p=[];for(let de=0;de<6;de++)!me&&!Ee?p[de]=M(a.image[de],!0,d.maxCubemapSize):p[de]=Ee?a.image[de].image:a.image[de],p[de]=Pe(a,p[de]);const Z=p[0],X=l.convert(a.format,a.colorSpace),ie=l.convert(a.type);let pe=g(a.internalFormat,X,ie,a.normalized,a.colorSpace);const fe=a.isVideoTexture!==!0,K=re.__version===void 0||q===!0,Se=k.dataReady;let Ue=h(a,Z);on(e.TEXTURE_CUBE_MAP,a);let Me;if(a.isDepthTexture){if(pe=r(a.format===qn,a.type),K)if(fe)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,pe,Z.width,Z.height);else for(let de=0;de<6;de++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,pe,Z.width,Z.height,0,X,ie,null)}else if(me){fe&&K&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ue,pe,Z.width,Z.height);for(let de=0;de<6;de++){Me=p[de].mipmaps;for(let Ie=0;Ie<Me.length;Ie++){const ze=Me[Ie];a.format!==1023?X!==null?fe?Se&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,0,0,ze.width,ze.height,X,ze.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,pe,ze.width,ze.height,0,ze.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?Se&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,0,0,ze.width,ze.height,X,ie,ze.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,pe,ze.width,ze.height,0,X,ie,ze.data)}}}else{if(Me=a.mipmaps,fe&&K){Me.length>0&&Ue++;const de=fn(p[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ue,pe,de.width,de.height)}for(let de=0;de<6;de++)if(Ee){fe?Se&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,p[de].width,p[de].height,X,ie,p[de].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,pe,p[de].width,p[de].height,0,X,ie,p[de].data);for(let Ie=0;Ie<Me.length;Ie++){const ze=Me[Ie].image[de].image;fe?Se&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,0,0,ze.width,ze.height,X,ie,ze.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,pe,ze.width,ze.height,0,X,ie,ze.data)}}else{fe?Se&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,X,ie,p[de]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,pe,X,ie,p[de]);for(let Ie=0;Ie<Me.length;Ie++){const ze=Me[Ie];fe?Se&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,0,0,X,ie,ze.image[de]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,pe,X,ie,ze.image[de])}}}F(a)&&a.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),re.__version=k.version,a.onUpdate&&a.onUpdate(a)}f.__version=a.version}function je(f,a,L,q,k,re){const ae=l.convert(L.format,L.colorSpace),_=l.convert(L.type),$=g(L.internalFormat,ae,_,L.normalized,L.colorSpace),me=i.get(a),Ee=i.get(L);if(Ee.__renderTarget=a,!me.__hasExternalTextures){const p=Math.max(1,a.width>>re),Z=Math.max(1,a.height>>re);k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY?n.texImage3D(k,re,$,p,Z,a.depth,0,ae,_,null):n.texImage2D(k,re,$,p,Z,0,ae,_,null)}n.bindFramebuffer(e.FRAMEBUFFER,f),Ye(a)?A.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,k,Ee.__webglTexture,0,oe(a)):(k===e.TEXTURE_2D||k>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,q,k,Ee.__webglTexture,re),n.bindFramebuffer(e.FRAMEBUFFER,null)}function cn(f,a,L){if(e.bindRenderbuffer(e.RENDERBUFFER,f),a.depthBuffer){const q=a.depthTexture,k=q&&q.isDepthTexture?q.type:null,re=r(a.stencilBuffer,k),ae=a.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ye(a)?A.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(a),re,a.width,a.height):L?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(a),re,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,re,a.width,a.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,f)}else{const q=a.textures;for(let k=0;k<q.length;k++){const re=q[k],ae=l.convert(re.format,re.colorSpace),_=l.convert(re.type),$=g(re.internalFormat,ae,_,re.normalized,re.colorSpace);Ye(a)?A.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(a),$,a.width,a.height):L?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(a),$,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,$,a.width,a.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function gn(f,a,L){const q=a.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,f),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const k=i.get(a.depthTexture);k.__renderTarget=a;const re=q?a.depthTexture.image[0]:a.depthTexture.image;(!k.__webglTexture||re.width!==a.width||re.height!==a.height)&&(re.width=a.width,re.height=a.height,a.depthTexture.needsUpdate=!0),q?ue(a.depthTexture,0):ve(a.depthTexture,0);const ae=k.__webglTexture,_=oe(a),$=q?e.TEXTURE_CUBE_MAP_POSITIVE_X+L:e.TEXTURE_2D,me=a.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(a.depthTexture.format===1026)Ye(a)?A.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,me,$,ae,0,_):e.framebufferTexture2D(e.FRAMEBUFFER,me,$,ae,0);else if(a.depthTexture.format===1027)Ye(a)?A.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,me,$,ae,0,_):e.framebufferTexture2D(e.FRAMEBUFFER,me,$,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(f){const a=i.get(f),L=f.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==f.depthTexture){const q=f.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),q){const k=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,q.removeEventListener("dispose",k)};q.addEventListener("dispose",k),a.__depthDisposeCallback=k}a.__boundDepthTexture=q}if(f.depthTexture&&!a.__autoAllocateDepthBuffer)if(L)for(let q=0;q<6;q++)gn(a.__webglFramebuffer[q],f,q);else f.texture.mipmaps.length>0?gn(a.__webglFramebuffer[0],f,0):gn(a.__webglFramebuffer,f,0);else if(L){a.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(n.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[q]),a.__webglDepthbuffer[q]===void 0)a.__webglDepthbuffer[q]=e.createRenderbuffer(),cn(a.__webglDepthbuffer[q],f,!1);else{const k=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=a.__webglDepthbuffer[q];e.bindRenderbuffer(e.RENDERBUFFER,re),e.framebufferRenderbuffer(e.FRAMEBUFFER,k,e.RENDERBUFFER,re)}}else if(f.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=e.createRenderbuffer(),cn(a.__webglDepthbuffer,f,!1);else{const q=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,k=a.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,k),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,k)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Tn(f,a,L){const q=i.get(f);a!==void 0&&je(q.__webglFramebuffer,f,f.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),L!==void 0&&hn(f)}function E(f){const a=f.texture,L=i.get(f),q=i.get(a);f.addEventListener("dispose",W),D(f);const k=f.textures,re=f.isWebGLCubeRenderTarget===!0,ae=k.length>1;if(ae||(q.__webglTexture===void 0&&(q.__webglTexture=e.createTexture()),q.__version=a.version,u.memory.textures++),re){L.__webglFramebuffer=[];for(let _=0;_<6;_++)if(a.mipmaps.length>0){L.__webglFramebuffer[_]=[];for(let $=0;$<a.mipmaps.length;$++)L.__webglFramebuffer[_][$]=e.createFramebuffer()}else L.__webglFramebuffer[_]=e.createFramebuffer()}else{if(a.mipmaps.length>0){L.__webglFramebuffer=[];for(let _=0;_<a.mipmaps.length;_++)L.__webglFramebuffer[_]=e.createFramebuffer()}else L.__webglFramebuffer=e.createFramebuffer();if(ae)for(let _=0,$=k.length;_<$;_++){const me=i.get(k[_]);me.__webglTexture===void 0&&(me.__webglTexture=e.createTexture(),u.memory.textures++)}if(f.samples>0&&Ye(f)===!1){L.__webglMultisampledFramebuffer=e.createFramebuffer(),L.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let _=0;_<k.length;_++){const $=k[_];L.__webglColorRenderbuffer[_]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,L.__webglColorRenderbuffer[_]);const me=l.convert($.format,$.colorSpace),Ee=l.convert($.type),p=g($.internalFormat,me,Ee,$.normalized,$.colorSpace,f.isXRRenderTarget===!0),Z=oe(f);e.renderbufferStorageMultisample(e.RENDERBUFFER,Z,p,f.width,f.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_,e.RENDERBUFFER,L.__webglColorRenderbuffer[_])}e.bindRenderbuffer(e.RENDERBUFFER,null),f.depthBuffer&&(L.__webglDepthRenderbuffer=e.createRenderbuffer(),cn(L.__webglDepthRenderbuffer,f,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(re){n.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),on(e.TEXTURE_CUBE_MAP,a);for(let _=0;_<6;_++)if(a.mipmaps.length>0)for(let $=0;$<a.mipmaps.length;$++)je(L.__webglFramebuffer[_][$],f,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+_,$);else je(L.__webglFramebuffer[_],f,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+_,0);F(a)?S(e.TEXTURE_CUBE_MAP):a.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),n.unbindTexture()}else if(ae){for(let _=0,$=k.length;_<$;_++){const me=k[_],Ee=i.get(me);let p=e.TEXTURE_2D;(f.isWebGL3DRenderTarget||f.isWebGLArrayRenderTarget)&&(p=f.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(p,Ee.__webglTexture),on(p,me),je(L.__webglFramebuffer,f,me,e.COLOR_ATTACHMENT0+_,p,0),F(me)&&S(p)}n.unbindTexture()}else{let _=e.TEXTURE_2D;if((f.isWebGL3DRenderTarget||f.isWebGLArrayRenderTarget)&&(_=f.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(_,q.__webglTexture),on(_,a),a.mipmaps.length>0)for(let $=0;$<a.mipmaps.length;$++)je(L.__webglFramebuffer[$],f,a,e.COLOR_ATTACHMENT0,_,$);else je(L.__webglFramebuffer,f,a,e.COLOR_ATTACHMENT0,_,0);F(a)?S(_):a.mipmaps.length>0&&e.texParameteri(_,e.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),n.unbindTexture()}f.depthBuffer&&hn(f)}function Rn(f){const a=f.textures;for(let L=0,q=a.length;L<q;L++){const k=a[L];if(F(k)&&k.mipmapsAutoUpdate===!0){const re=R(f),ae=i.get(k).__webglTexture;n.bindTexture(re,ae),S(re),n.unbindTexture()}}}const We=[];function rn(f){if(f.samples>0){if(Ye(f)===!1){const a=f.textures,L=f.width,q=f.height;let k=e.COLOR_BUFFER_BIT;const re=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=i.get(f),_=a.length>1;if(_)for(let $=0;$<a.length;$++)n.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),f.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let $=0;$<a.length;$++){if(f.resolveDepthBuffer&&(f.depthBuffer&&(k|=e.DEPTH_BUFFER_BIT),f.stencilBuffer&&f.resolveStencilBuffer&&(k|=e.STENCIL_BUFFER_BIT)),_){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ae.__webglColorRenderbuffer[$]);const me=i.get(a[$]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,me,0)}e.blitFramebuffer(0,0,L,q,0,0,L,q,k,e.NEAREST),C===!0&&(We.length=0,We.push(e.COLOR_ATTACHMENT0+$),f.depthBuffer&&f.storeMultisampledDepthBuffer===!1&&We.push(re),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,We))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),_)for(let $=0;$<a.length;$++){n.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.RENDERBUFFER,ae.__webglColorRenderbuffer[$]);const me=i.get(a[$]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.TEXTURE_2D,me,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(f.depthBuffer&&f.storeMultisampledDepthBuffer===!1&&C){const a=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[a])}}}function oe(f){return Math.min(d.maxSamples,f.samples)}function Ye(f){const a=i.get(f);return f.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function Re(f){const a=u.render.frame;I.get(f)!==a&&(I.set(f,a),f.update())}function Pe(f,a){const L=f.colorSpace,q=f.format,k=f.type;return f.isCompressedTexture===!0||f.isVideoTexture===!0||L!=="srgb-linear"&&L!==""&&(Je.getTransfer(L)==="srgb"?(q!==1023||k!==1009)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",L)),a}function fn(f){return typeof HTMLImageElement<"u"&&f instanceof HTMLImageElement?(w.width=f.naturalWidth||f.width,w.height=f.naturalHeight||f.height):typeof VideoFrame<"u"&&f instanceof VideoFrame?(w.width=f.displayWidth,w.height=f.displayHeight):(w.width=f.width,w.height=f.height),w}this.allocateTextureUnit=J,this.resetTextureUnits=Q,this.getTextureUnits=xe,this.setTextureUnits=be,this.setTexture2D=ve,this.setTexture2DArray=Te,this.setTexture3D=Le,this.setTextureCube=ue,this.rebindTextures=Tn,this.setupRenderTarget=E,this.updateRenderTargetMipmap=Rn,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=je,this.useMultisampledRTT=Ye,this.dispose=Y}function Mo(e,t){function n(i,d=""){let l;const u=Je.getTransfer(d);if(i===1009)return e.UNSIGNED_BYTE;if(i===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return e.BYTE;if(i===1011)return e.SHORT;if(i===1012)return e.UNSIGNED_SHORT;if(i===1013)return e.INT;if(i===1014)return e.UNSIGNED_INT;if(i===1015)return e.FLOAT;if(i===1016)return e.HALF_FLOAT;if(i===1021)return e.ALPHA;if(i===1022)return e.RGB;if(i===1023)return e.RGBA;if(i===1026)return e.DEPTH_COMPONENT;if(i===1027)return e.DEPTH_STENCIL;if(i===1028)return e.RED;if(i===1029)return e.RED_INTEGER;if(i===1030)return e.RG;if(i===1031)return e.RG_INTEGER;if(i===1033)return e.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(u==="srgb")if(l=t.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(i===33776)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=t.get("WEBGL_compressed_texture_s3tc"),l!==null){if(i===33776)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(l=t.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(i===35840)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(l=t.get("WEBGL_compressed_texture_etc"),l!==null){if(i===36196||i===37492)return u==="srgb"?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(i===37496)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return l.COMPRESSED_R11_EAC;if(i===37489)return l.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return l.COMPRESSED_RG11_EAC;if(i===37491)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(l=t.get("WEBGL_compressed_texture_astc"),l!==null){if(i===37808)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(l=t.get("EXT_texture_compression_bptc"),l!==null){if(i===36492)return u==="srgb"?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(l=t.get("EXT_texture_compression_rgtc"),l!==null){if(i===36283)return l.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var To=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ro=`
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

}`,Ao=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Bt(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Fn({vertexShader:To,fragmentShader:Ro,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yn(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xo=class extends Wi{constructor(e,t){super();const n=this;let i=null,d=1,l=null,u="local-floor",A=1,C=null,w=null,I=null,O=null,v=null,b=null;const T=typeof XRWebGLBinding<"u",G=new Ao,c={},s=t.getContextAttributes();let M=null,F=null;const S=[],R=[],g=new _n;let r=null,h=null;const D=new st;D.viewport=new vn;const H=new st;H.viewport=new vn;const y=[D,H],W=new nr;let N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=S[J];return ne===void 0&&(ne=new at,S[J]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=S[J];return ne===void 0&&(ne=new at,S[J]=ne),ne.getGripSpace()},this.getHand=function(J){let ne=S[J];return ne===void 0&&(ne=new at,S[J]=ne),ne.getHandSpace()};function Y(J){const ne=R.indexOf(J.inputSource);if(ne===-1)return;const ve=S[ne];ve!==void 0&&(ve.update(J.inputSource,J.frame,C||l),ve.dispatchEvent({type:J.type,data:J.inputSource}))}function j(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",B);for(let J=0;J<S.length;J++){const ne=R[J];ne!==null&&(R[J]=null,S[J].disconnect(ne))}N=null,V=null,G.reset();for(const J in c)delete c[J];if(e.setRenderTarget(M),v=null,O=null,I=null,i=null,F=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(r),e.setSize(g.width,g.height,!1),h!==null){const J=h.camera;J.fov=h.fov,J.zoom=h.zoom,J.updateProjectionMatrix(),h=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){d=J,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){u=J,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return C||l},this.setReferenceSpace=function(J){C=J},this.getBaseLayer=function(){return O!==null?O:v},this.getBinding=function(){return I===null&&T&&(I=new XRWebGLBinding(i,t)),I},this.getFrame=function(){return b},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",j),i.addEventListener("inputsourceschange",B),s.xrCompatible!==!0&&await t.makeXRCompatible(),r=e.getPixelRatio(),e.getSize(g),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ve=null,Te=null;s.depth&&(Te=s.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=s.stencil?qn:ot,ve=s.stencil?ht:Zn);const Le={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:d};I=this.getBinding(),O=I.createProjectionLayer(Le),i.updateRenderState({layers:[O]}),e.setPixelRatio(1),e.setSize(O.textureWidth,O.textureHeight,!1),F=new Cn(O.textureWidth,O.textureHeight,{format:Ht,type:Wn,depthTexture:new kn(O.textureWidth,O.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:s.stencil,colorSpace:e.outputColorSpace,samples:s.antialias?4:0,resolveDepthBuffer:O.ignoreDepthValues===!1,resolveStencilBuffer:O.ignoreDepthValues===!1,storeMultisampledDepthBuffer:O.ignoreDepthValues===!1,storeMultisampledStencilBuffer:O.ignoreDepthValues===!1})}else{const ne={antialias:s.antialias,alpha:!0,depth:s.depth,stencil:s.stencil,framebufferScaleFactor:d};v=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),F=new Cn(v.framebufferWidth,v.framebufferHeight,{format:Ht,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:s.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(A),C=null,l=await i.requestReferenceSpace(u),be.setContext(i),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return G.getDepthTexture()};function B(J){for(let ne=0;ne<J.removed.length;ne++){const ve=J.removed[ne],Te=R.indexOf(ve);Te>=0&&(R[Te]=null,S[Te].disconnect(ve))}for(let ne=0;ne<J.added.length;ne++){const ve=J.added[ne];let Te=R.indexOf(ve);if(Te===-1){for(let ue=0;ue<S.length;ue++)if(ue>=R.length){R.push(ve),Te=ue;break}else if(R[ue]===null){R[ue]=ve,Te=ue;break}if(Te===-1)break}const Le=S[Te];Le&&Le.connect(ve)}}function ee(J,ne){ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let ne=J.near,ve=J.far;G.texture!==null&&(G.depthNear>0&&(ne=G.depthNear),G.depthFar>0&&(ve=G.depthFar)),W.near=H.near=D.near=ne,W.far=H.far=D.far=ve,(N!==W.near||V!==W.far)&&(i.updateRenderState({depthNear:W.near,depthFar:W.far}),N=W.near,V=W.far),W.layers.mask=J.layers.mask|6,D.layers.mask=W.layers.mask&-5,H.layers.mask=W.layers.mask&-3;const Te=J.parent,Le=W.cameras;ee(W,Te);for(let ue=0;ue<Le.length;ue++)ee(Le[ue],Te);W.projectionMatrix.copy(D.projectionMatrix),W.projectionMatrixInverse.copy(D.projectionMatrixInverse),h===null&&J.isPerspectiveCamera&&(h={camera:J,fov:J.fov,zoom:J.zoom}),z(J,W,Te)};function z(J,ne,ve){ve===null?J.matrix.copy(ne.matrixWorld):(J.matrix.copy(ve.matrixWorld),J.matrix.invert(),J.matrix.multiply(ne.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=sr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(O===null&&v===null))return A},this.setFoveation=function(J){A=J,O!==null&&(O.fixedFoveation=J),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=J)},this.hasDepthSensing=function(){return G.texture!==null},this.getDepthSensingMesh=function(){return G.getMesh(W)},this.getCameraTexture=function(J){return c[J]};let Q=null;function xe(J,ne){if(w=ne.getViewerPose(C||l),b=ne,w!==null){const ve=w.views;v!==null&&(e.setRenderTargetFramebuffer(F,v.framebuffer),e.setRenderTarget(F));let Te=!1;ve.length!==W.cameras.length&&(W.cameras.length=0,Te=!0);for(let ue=0;ue<ve.length;ue++){const Fe=ve[ue];let Ve=null;if(v!==null)Ve=v.getViewport(Fe);else{const on=I.getViewSubImage(O,Fe);Ve=on.viewport,ue===0&&(e.setRenderTargetTextures(F,on.colorTexture,on.depthStencilTexture),e.setRenderTarget(F))}let Ce=y[ue];Ce===void 0&&(Ce=new st,Ce.layers.enable(ue),Ce.viewport=new vn,y[ue]=Ce),Ce.matrix.fromArray(Fe.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Fe.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),ue===0&&(W.matrix.copy(Ce.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Te===!0&&W.cameras.push(Ce)}const Le=i.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&T){I=n.getBinding();const ue=I.getDepthInformation(ve[0]);ue&&ue.isValid&&ue.texture&&G.init(ue,i.renderState)}if(Le&&Le.includes("camera-access")&&T){e.state.unbindTexture(),I=n.getBinding();for(let ue=0;ue<ve.length;ue++){const Fe=ve[ue].camera;if(Fe){let Ve=c[Fe];Ve||(Ve=new Bt,c[Fe]=Ve);const Ce=I.getCameraImage(Fe);Ve.sourceTexture=Ce}}}}for(let ve=0;ve<S.length;ve++){const Te=R[ve],Le=S[ve];Te!==null&&Le!==void 0&&Le.update(Te,ne,C||l)}Q&&Q(J,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),b=null}const be=new Zt;be.setAnimationLoop(xe),this.setAnimationLoop=function(J){Q=J},this.dispose=function(){}}},Co=new Bn,Li=new Ne;Li.set(-1,0,0,0,1,0,0,0,1);function Lo(e,t){function n(c,s){c.matrixAutoUpdate===!0&&c.updateMatrix(),s.value.copy(c.matrix)}function i(c,s){s.color.getRGB(c.fogColor.value,Ut(e)),s.isFog?(c.fogNear.value=s.near,c.fogFar.value=s.far):s.isFogExp2&&(c.fogDensity.value=s.density)}function d(c,s,M,F,S){s.isNodeMaterial?s.uniformsNeedUpdate=!1:s.isMeshBasicMaterial?l(c,s):s.isMeshLambertMaterial?(l(c,s),s.envMap&&(c.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(l(c,s),O(c,s)):s.isMeshPhongMaterial?(l(c,s),I(c,s),s.envMap&&(c.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(l(c,s),v(c,s),s.isMeshPhysicalMaterial&&b(c,s,S)):s.isMeshMatcapMaterial?(l(c,s),T(c,s)):s.isMeshDepthMaterial?l(c,s):s.isMeshDistanceMaterial?(l(c,s),G(c,s)):s.isMeshNormalMaterial?l(c,s):s.isLineBasicMaterial?(u(c,s),s.isLineDashedMaterial&&A(c,s)):s.isPointsMaterial?C(c,s,M,F):s.isSpriteMaterial?w(c,s):s.isShadowMaterial?(c.color.value.copy(s.color),c.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}function l(c,s){c.opacity.value=s.opacity,s.color&&c.diffuse.value.copy(s.color),s.emissive&&c.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(c.map.value=s.map,n(s.map,c.mapTransform)),s.alphaMap&&(c.alphaMap.value=s.alphaMap,n(s.alphaMap,c.alphaMapTransform)),s.bumpMap&&(c.bumpMap.value=s.bumpMap,n(s.bumpMap,c.bumpMapTransform),c.bumpScale.value=s.bumpScale,s.side===1&&(c.bumpScale.value*=-1)),s.normalMap&&(c.normalMap.value=s.normalMap,n(s.normalMap,c.normalMapTransform),c.normalScale.value.copy(s.normalScale),s.side===1&&c.normalScale.value.negate()),s.displacementMap&&(c.displacementMap.value=s.displacementMap,n(s.displacementMap,c.displacementMapTransform),c.displacementScale.value=s.displacementScale,c.displacementBias.value=s.displacementBias),s.emissiveMap&&(c.emissiveMap.value=s.emissiveMap,n(s.emissiveMap,c.emissiveMapTransform)),s.specularMap&&(c.specularMap.value=s.specularMap,n(s.specularMap,c.specularMapTransform)),s.alphaTest>0&&(c.alphaTest.value=s.alphaTest);const M=t.get(s),F=M.envMap,S=M.envMapRotation;F&&(c.envMap.value=F,c.envMapRotation.value.setFromMatrix4(Co.makeRotationFromEuler(S)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&c.envMapRotation.value.premultiply(Li),c.reflectivity.value=s.reflectivity,c.ior.value=s.ior,c.refractionRatio.value=s.refractionRatio),s.lightMap&&(c.lightMap.value=s.lightMap,c.lightMapIntensity.value=s.lightMapIntensity,n(s.lightMap,c.lightMapTransform)),s.aoMap&&(c.aoMap.value=s.aoMap,c.aoMapIntensity.value=s.aoMapIntensity,n(s.aoMap,c.aoMapTransform))}function u(c,s){c.diffuse.value.copy(s.color),c.opacity.value=s.opacity,s.map&&(c.map.value=s.map,n(s.map,c.mapTransform))}function A(c,s){c.dashSize.value=s.dashSize,c.totalSize.value=s.dashSize+s.gapSize,c.scale.value=s.scale}function C(c,s,M,F){c.diffuse.value.copy(s.color),c.opacity.value=s.opacity,c.size.value=s.size*M,c.scale.value=F*.5,s.map&&(c.map.value=s.map,n(s.map,c.uvTransform)),s.alphaMap&&(c.alphaMap.value=s.alphaMap,n(s.alphaMap,c.alphaMapTransform)),s.alphaTest>0&&(c.alphaTest.value=s.alphaTest)}function w(c,s){c.diffuse.value.copy(s.color),c.opacity.value=s.opacity,c.rotation.value=s.rotation,s.map&&(c.map.value=s.map,n(s.map,c.mapTransform)),s.alphaMap&&(c.alphaMap.value=s.alphaMap,n(s.alphaMap,c.alphaMapTransform)),s.alphaTest>0&&(c.alphaTest.value=s.alphaTest)}function I(c,s){c.specular.value.copy(s.specular),c.shininess.value=Math.max(s.shininess,1e-4)}function O(c,s){s.gradientMap&&(c.gradientMap.value=s.gradientMap)}function v(c,s){c.metalness.value=s.metalness,s.metalnessMap&&(c.metalnessMap.value=s.metalnessMap,n(s.metalnessMap,c.metalnessMapTransform)),c.roughness.value=s.roughness,s.roughnessMap&&(c.roughnessMap.value=s.roughnessMap,n(s.roughnessMap,c.roughnessMapTransform)),s.envMap&&(c.envMapIntensity.value=s.envMapIntensity)}function b(c,s,M){c.ior.value=s.ior,s.diffuseRoughness>0&&(c.diffuseRoughness.value=s.diffuseRoughness,s.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=s.diffuseRoughnessMap,n(s.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),s.sheen>0&&(c.sheenColor.value.copy(s.sheenColor).multiplyScalar(s.sheen),c.sheenRoughness.value=s.sheenRoughness,s.sheenColorMap&&(c.sheenColorMap.value=s.sheenColorMap,n(s.sheenColorMap,c.sheenColorMapTransform)),s.sheenRoughnessMap&&(c.sheenRoughnessMap.value=s.sheenRoughnessMap,n(s.sheenRoughnessMap,c.sheenRoughnessMapTransform))),s.clearcoat>0&&(c.clearcoat.value=s.clearcoat,c.clearcoatRoughness.value=s.clearcoatRoughness,s.clearcoatMap&&(c.clearcoatMap.value=s.clearcoatMap,n(s.clearcoatMap,c.clearcoatMapTransform)),s.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=s.clearcoatRoughnessMap,n(s.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),s.clearcoatNormalMap&&(c.clearcoatNormalMap.value=s.clearcoatNormalMap,n(s.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(s.clearcoatNormalScale),s.side===1&&c.clearcoatNormalScale.value.negate())),s.dispersion>0&&(c.dispersion.value=s.dispersion),s.retroreflectivity>0&&(c.retroreflectivity.value=s.retroreflectivity),s.iridescence>0&&(c.iridescence.value=s.iridescence,c.iridescenceIOR.value=s.iridescenceIOR,c.iridescenceThicknessMinimum.value=s.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=s.iridescenceThicknessMaximum,s.iridescenceMap&&(c.iridescenceMap.value=s.iridescenceMap,n(s.iridescenceMap,c.iridescenceMapTransform)),s.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=s.iridescenceThicknessMap,n(s.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),s.transmission>0&&(c.transmission.value=s.transmission,c.transmissionSamplerMap.value=M.texture,c.transmissionSamplerSize.value.set(M.width,M.height),s.transmissionMap&&(c.transmissionMap.value=s.transmissionMap,n(s.transmissionMap,c.transmissionMapTransform)),c.thickness.value=s.thickness,s.thicknessMap&&(c.thicknessMap.value=s.thicknessMap,n(s.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=s.attenuationDistance,c.attenuationColor.value.copy(s.attenuationColor)),s.anisotropy>0&&(c.anisotropyVector.value.set(s.anisotropy*Math.cos(s.anisotropyRotation),s.anisotropy*Math.sin(s.anisotropyRotation)),s.anisotropyMap&&(c.anisotropyMap.value=s.anisotropyMap,n(s.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=s.specularIntensity,c.specularColor.value.copy(s.specularColor),s.specularColorMap&&(c.specularColorMap.value=s.specularColorMap,n(s.specularColorMap,c.specularColorMapTransform)),s.specularIntensityMap&&(c.specularIntensityMap.value=s.specularIntensityMap,n(s.specularIntensityMap,c.specularIntensityMapTransform))}function T(c,s){s.matcap&&(c.matcap.value=s.matcap)}function G(c,s){const M=t.get(s).light;c.referencePosition.value.setFromMatrixPosition(M.matrixWorld),c.nearDistance.value=M.shadow.camera.near,c.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:d}}function Po(e,t,n,i){let d={},l={};function u(M,F){const S=F.program;i.uniformBlockBinding(M,S,d[M.id])}function A(M,F){let S=d[M.id];S===void 0&&(T(M),S=C(M),d[M.id]=S,M.addEventListener("dispose",c));const R=F.program;i.updateUBOMapping(M,R);const g=t.render.frame;l[M.id]!==g&&(w(M),l[M.id]=g)}function C(M){const F=e.createBuffer(),S=M.__size,R=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,F),e.bufferData(e.UNIFORM_BUFFER,S,R),e.bindBuffer(e.UNIFORM_BUFFER,null),F}function w(M){const F=d[M.id],S=M.uniforms,R=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,F);for(let g=0,r=S.length;g<r;g++){const h=S[g];if(Array.isArray(h))for(let D=0,H=h.length;D<H;D++)I(h[D],g,D,R);else I(h,g,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function I(M,F,S,R){if(v(M,F,S,R)===!0){const g=M.__offset,r=M.value;if(Array.isArray(r)){let h=0;for(let D=0;D<r.length;D++){const H=r[D],y=G(H,!0);O(H,M.__data,h),h+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else O(r,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,g,M.__data)}}function O(M,F,S){typeof M=="number"||typeof M=="boolean"?F[S]=M:M.isMatrix3?(F[S]=M.elements[0],F[S+1]=M.elements[1],F[S+2]=M.elements[2],F[S+3]=0,F[S+4]=M.elements[3],F[S+5]=M.elements[4],F[S+6]=M.elements[5],F[S+7]=0,F[S+8]=M.elements[6],F[S+9]=M.elements[7],F[S+10]=M.elements[8],F[S+11]=0):ArrayBuffer.isView(M)?F.set(M.subarray(0,F.length-S),S):M.toArray(F,S)}function v(M,F,S,R){const g=M.value,r=F+"_"+S;if(Array.isArray(g)){R[r]===void 0&&(R[r]=[]);const h=R[r];let D=!1;for(let H=0;H<g.length;H++)b(g[H],h,H)===!0&&(D=!0);return D}return b(g,R,r)}function b(M,F,S){if(F[S]===void 0)return typeof M=="number"||typeof M=="boolean"?F[S]=M:ArrayBuffer.isView(M)?F[S]=M.slice():F[S]=M.clone(),!0;{const R=F[S];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return F[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function T(M){const F=M.uniforms;let S=0;const R=16;for(let r=0,h=F.length;r<h;r++){const D=Array.isArray(F[r])?F[r]:[F[r]];for(let H=0,y=D.length;H<y;H++){const W=D[H],N=Array.isArray(W.value)?W.value:[W.value],V=Array.isArray(F[r])||Array.isArray(W.value);let Y=S;for(let j=0,B=N.length;j<B;j++){const ee=G(N[j],V),z=S%R,Q=z%ee.boundary,xe=z+Q;S+=Q,xe!==0&&R-xe<ee.storage&&(S+=R-xe),j===0&&(Y=S),S+=ee.storage}W.__data=new(W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array)((S-Y)/Float32Array.BYTES_PER_ELEMENT),W.__offset=Y}}const g=S%R;return g>0&&(S+=R-g),M.__size=S,M.__cache={},this}function G(M,F){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",M),F===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function c(M){const F=M.target;F.removeEventListener("dispose",c),e.deleteBuffer(d[F.id]),delete d[F.id],delete l[F.id]}function s(){for(const M in d)e.deleteBuffer(d[M]);d={},l={}}return{bind:u,update:A,dispose:s}}var bo=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function wo(){return Pn===null&&(Pn=new fr(bo,16,16,lt,In),Pn.name="DFG_LUT",Pn.minFilter=bn,Pn.magFilter=bn,Pn.wrapS=dt,Pn.wrapT=dt,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var Do=class{constructor(e={}){const{canvas:t=Zi(),context:n=null,depth:i=!0,stencil:d=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:C=!1,powerPreference:w="default",failIfMajorPerformanceCaveat:I=!1,reversedDepthBuffer:O=!1,outputBufferType:v=Wn}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=l;const T=v,G=new Set([Ki,tr,ki]),c=new Set([Wn,Zn,er,ht,or,ir]),s=new Uint32Array(4),M=new Int32Array(4),F={textures:[],min:[],max:[],resolution:[],intensity:[]};let S=null,R=null;const g=[],r=[];let h=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let H=!1,y=null,W=null,N=null,V=null;this._outputColorSpace=Fi;let Y=0,j=0,B=null,ee=-1,z=null;const Q=new vn,xe=new vn;let be=null;const J=new $e(0);let ne=0,ve=t.width,Te=t.height,Le=1,ue=null,Fe=null;const Ve=new vn(0,0,ve,Te),Ce=new vn(0,0,ve,Te);let on=!1;const En=new Gt,sn=new ur;let en=!1,ln=!1;const Mn=new Bn,je=new Ke,cn=new vn,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let hn=!1;function Tn(){return B===null?Le:1}let E=n;function Rn(o,m){return t.getContext(o,m)}let We,rn,oe,Ye,Re,Pe,fn,f,a,L,q,k,re,ae,_,$,me,Ee,p,Z,X,ie,pe;try{const o={alpha:!0,depth:i,stencil:d,antialias:u,premultipliedAlpha:A,preserveDrawingBuffer:C,powerPreference:w,failIfMajorPerformanceCaveat:I};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Me,!1),E===null){const m="webgl2";if(E=Rn(m,o),E===null)throw Rn(m)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(o){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ze("WebGLRenderer: "+o.message),o}function fe(){We=new Nr(E),We.init(),X=new Mo(E,We),rn=new Tr(E,We,e,X),oe=new So(E,We),rn.reversedDepthBuffer&&O&&oe.buffers.depth.setReversed(!0),W=E.createFramebuffer(),N=E.createFramebuffer(),V=E.createFramebuffer(),Ye=new Or(E),Re=new ro,Pe=new Eo(E,We,oe,Re,rn,X,Ye),fn=new Ur(D),f=new pr(E),ie=new Er(E,f),a=new Ir(E,f,Ye,ie),L=new Br(E,a,f,ie,Ye),Ee=new Fr(E,rn,Pe),_=new Rr(Re),q=new io(D,fn,We,rn,ie,_),k=new Lo(D,Re),re=new oo,ae=new po(We),me=new Sr(D,fn,oe,L,b,A),$=new go(D,L,rn),pe=new Po(E,Ye,rn,oe),p=new Mr(E,We,Ye),Z=new yr(E,We,Ye),Ye.programs=q.programs,D.capabilities=rn,D.extensions=We,D.properties=Re,D.renderLists=re,D.shadowMap=$,D.state=oe,D.info=Ye}T!==1009&&(h=new Hr(T,t.width,t.height,u,i,d));const K=new xo(D,E);this.xr=K,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const o=We.get("WEBGL_lose_context");o&&o.loseContext()},this.forceContextRestore=function(){const o=We.get("WEBGL_lose_context");o&&o.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(o){o===void 0||o===Le||(Le=o,this.setSize(ve,Te,!1))},this.getSize=function(o){return o.set(ve,Te)},this.setSize=function(o,m,U=!0){if(K.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=o,Te=m,t.width=Math.floor(o*Le),t.height=Math.floor(m*Le),U===!0&&(t.style.width=o+"px",t.style.height=m+"px"),h!==null&&h.setSize(t.width,t.height),this.setViewport(0,0,o,m)},this.getDrawingBufferSize=function(o){return o.set(ve*Le,Te*Le).floor()},this.setDrawingBufferSize=function(o,m,U){ve=o,Te=m,Le=U,t.width=Math.floor(o*U),t.height=Math.floor(m*U),h!==null&&h.setSize(t.width,t.height),this.setViewport(0,0,o,m)},this.setEffects=function(o){if(T===1009){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(o){for(let m=0;m<o.length;m++)if(o[m].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}h.setEffects(o||[])},this.getCurrentViewport=function(o){return o.copy(Q)},this.getViewport=function(o){return o.copy(Ve)},this.setViewport=function(o,m,U,P){o.isVector4?Ve.set(o.x,o.y,o.z,o.w):Ve.set(o,m,U,P),oe.viewport(Q.copy(Ve).multiplyScalar(Tn()).round())},this.getScissor=function(o){return o.copy(Ce)},this.setScissor=function(o,m,U,P){o.isVector4?Ce.set(o.x,o.y,o.z,o.w):Ce.set(o,m,U,P),oe.scissor(xe.copy(Ce).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return on},this.setScissorTest=function(o){oe.setScissorTest(on=o)},this.setOpaqueSort=function(o){ue=o},this.setTransparentSort=function(o){Fe=o},this.getClearColor=function(o){return o.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(o=!0,m=!0,U=!0){let P=0;if(o){let x=!1;if(B!==null){const te=B.texture.format;x=G.has(te)}if(x){const te=B.texture.type,le=c.has(te),se=me.getClearColor(),he=me.getClearAlpha(),Ae=se.r,De=se.g,ye=se.b;le?(s[0]=Ae,s[1]=De,s[2]=ye,s[3]=he,E.clearBufferuiv(E.COLOR,0,s)):(M[0]=Ae,M[1]=De,M[2]=ye,M[3]=he,E.clearBufferiv(E.COLOR,0,M))}else P|=E.COLOR_BUFFER_BIT}m&&(P|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),U&&(P|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P!==0&&E.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(o){o.setRenderer(this),y=o},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),h!==null&&h.dispose(),me.dispose(),re.dispose(),ae.dispose(),Pe.dispose(),Re.dispose(),fn.dispose(),L.dispose(),a.dispose(),ie.dispose(),pe.dispose(),q.dispose(),K.dispose(),K.removeEventListener("sessionstart",Tt),K.removeEventListener("sessionend",Rt),Dn.stop()};function Se(o){o.preventDefault(),kt("WebGLRenderer: Context Lost."),H=!0}function Ue(){kt("WebGLRenderer: Context Restored."),H=!1;const o=Ye.autoReset,m=$.enabled,U=$.autoUpdate,P=$.needsUpdate,x=$.type;fe(),Ye.autoReset=o,$.enabled=m,$.autoUpdate=U,$.needsUpdate=P,$.type=x}function Me(o){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",o.statusMessage)}function de(o){const m=o.target;m.removeEventListener("dispose",de),Ie(m)}function Ie(o){ze(o),Re.remove(o)}function ze(o){const m=Re.get(o).programs;m!==void 0&&(m.forEach(function(U){q.releaseProgram(U)}),(o.isShaderMaterial||o.isNodeMaterial)&&q.releaseShaderCache(o))}this.renderBufferDirect=function(o,m,U,P,x,te){m===null&&(m=gn);const le=x.isMesh&&x.matrixWorld.determinantAffine()<0,se=Di(o,m,U,P,x);oe.setMaterial(P,le);let he=U.index,Ae=1;if(P.wireframe===!0){if(he=a.getWireframeAttribute(U),he===void 0)return;Ae=2}const De=U.drawRange,ye=U.attributes.position;let _e=De.start*Ae,Be=(De.start+De.count)*Ae;te!==null&&(_e=Math.max(_e,te.start*Ae),Be=Math.min(Be,(te.start+te.count)*Ae)),he!==null?(_e=Math.max(_e,0),Be=Math.min(Be,he.count)):ye!=null&&(_e=Math.max(_e,0),Be=Math.min(Be,ye.count));const Qe=Be-_e;if(Qe<0||Qe===1/0)return;ie.setup(x,P,se,U,he);let qe,Ge=p;if(he!==null&&(qe=f.get(he),Ge=Z,Ge.setIndex(qe)),x.isMesh)P.wireframe===!0?(oe.setLineWidth(P.wireframeLinewidth*Tn()),Ge.setMode(E.LINES)):Ge.setMode(E.TRIANGLES);else if(x.isLine){let dn=P.linewidth;dn===void 0&&(dn=1),oe.setLineWidth(dn*Tn()),x.isLineSegments?Ge.setMode(E.LINES):x.isLineLoop?Ge.setMode(E.LINE_LOOP):Ge.setMode(E.LINE_STRIP)}else x.isPoints?Ge.setMode(E.POINTS):x.isSprite&&Ge.setMode(E.TRIANGLES);if(x.isBatchedMesh)if(We.get("WEBGL_multi_draw"))Ge.renderMultiDraw(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount);else{const dn=x._multiDrawStarts,ge=x._multiDrawCounts,Sn=x._multiDrawCount,He=he?f.get(he).bytesPerElement:1,Un=Re.get(P).currentProgram.getUniforms();for(let un=0;un<Sn;un++)Un.setValue(E,"_gl_DrawID",un),Ge.render(dn[un]/He,ge[un])}else if(x.isInstancedMesh)Ge.renderInstances(_e,Qe,x.count);else if(U.isInstancedBufferGeometry){const dn=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,ge=Math.min(U.instanceCount,dn);Ge.renderInstances(_e,Qe,ge)}else Ge.render(_e,Qe)};function Mt(o,m,U,P){y!==null&&o.isNodeMaterial&&y.setObject(P,o),en===!0&&_.setState(o,U,!1),o.transparent===!0&&o.side===2&&o.forceSinglePass===!1?(o.side=1,o.needsUpdate=!0,Vn(o,m,P),o.side=0,o.needsUpdate=!0,Vn(o,m,P),o.side=2):Vn(o,m,P)}this.compile=function(o,m,U=null){U===null&&(U=o),y!==null&&y.renderStart(o,m,U),R=ae.get(U),R.init(m),r.push(R),U.traverseVisible(function(x){x.isLight&&x.layers.test(m.layers)&&(R.pushLight(x),x.castShadow&&R.pushShadow(x))}),o!==U&&o.traverseVisible(function(x){x.isLight&&x.layers.test(m.layers)&&(R.pushLight(x),x.castShadow&&R.pushShadow(x))}),R.setupLights(),y!==null&&y.updateLights(R.state.lightsArray),ln=this.localClippingEnabled,en=_.init(this.clippingPlanes,ln),en===!0&&_.setGlobalState(this.clippingPlanes,m),y!==null&&$.render(R.state.shadowsArray,U,m);const P=new Set;return o.traverse(function(x){if(!(x.isMesh||x.isPoints||x.isLine||x.isSprite))return;const te=x.material;if(te)if(Array.isArray(te))for(let le=0;le<te.length;le++){const se=te[le];Mt(se,U,m,x),P.add(se)}else Mt(te,U,m,x),P.add(te)}),R=r.pop(),y!==null&&y.renderEnd(),P},this.compileAsync=function(o,m,U=null){const P=this.compile(o,m,U);return new Promise(x=>{function te(){if(P.forEach(function(le){const se=Re.get(le).currentProgram;(se===void 0||se.isReady())&&P.delete(le)}),P.size===0){x(o);return}setTimeout(te,10)}We.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let it=null;function bi(o){it&&it(o)}function Tt(){Dn.stop()}function Rt(){Dn.start()}const Dn=new Zt;Dn.setAnimationLoop(bi),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(o){it=o,K.setAnimationLoop(o),o===null?Dn.stop():Dn.start()},K.addEventListener("sessionstart",Tt),K.addEventListener("sessionend",Rt),this.render=function(o,m){if(m!==void 0&&m.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;y!==null&&y.renderStart(o,m);const U=K.enabled===!0&&K.isPresenting===!0,P=h!==null&&(B===null||U)&&h.begin(D,B);if(o.matrixWorldAutoUpdate===!0&&o.updateMatrixWorld(),m.parent===null&&m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(h===null||h.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(m),m=K.getCamera()),o.isScene===!0&&o.onBeforeRender(D,o,m,B),R=ae.get(o,r.length),R.init(m),R.state.textureUnits=Pe.getTextureUnits(),r.push(R),Mn.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),m.isArrayCamera?sn.setFromArrayCamera(m):En.setFromProjectionMatrix(Mn,Yt,m.reversedDepth),ln=this.localClippingEnabled,en=_.init(this.clippingPlanes,ln),S=re.get(o,g.length),S.init(),g.push(S),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){const te=D.xr.getDepthSensingMesh();te!==null&&rt(te,m,-1/0,D.sortObjects)}rt(o,m,0,D.sortObjects),S.finish(),y!==null&&y.updateLights(R.state.lightsArray),D.sortObjects===!0&&S.sort(ue,Fe),hn=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,hn&&me.addToRenderList(S,o),this.info.autoReset===!0&&this.info.reset(),en===!0&&_.beginShadows();const x=R.state.shadowsArray;if($.render(x,o,m),en===!0&&_.endShadows(),(P&&h.hasRenderPass())===!1){const te=S.opaque,le=S.transmissive;if(R.setupLights(),m.isArrayCamera){const se=m.cameras;if(le.length>0)for(let he=0,Ae=se.length;he<Ae;he++)xt(te,le,o,se[he]);hn&&me.render(o);for(let he=0,Ae=se.length;he<Ae;he++){const De=se[he];At(S,o,De,De.viewport)}}else le.length>0&&xt(te,le,o,m),hn&&me.render(o),At(S,o,m)}B!==null&&j===0&&(Pe.updateMultisampleRenderTarget(B),Pe.updateRenderTargetMipmap(B)),P&&h.end(D),o.isScene===!0&&o.onAfterRender(D,o,m),ie.resetDefaultState(),ee=-1,z=null,r.pop(),r.length>0?(R=r[r.length-1],Pe.setTextureUnits(R.state.textureUnits),en===!0&&_.setGlobalState(D.clippingPlanes,R.state.camera)):R=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,y!==null&&y.renderEnd()};function rt(o,m,U,P){if(o.visible===!1)return;if(o.layers.test(m.layers)){if(o.isGroup)U=o.renderOrder;else if(o.isLOD)o.autoUpdate===!0&&o.update(m);else if(o.isLight)R.pushLight(o),o.castShadow&&R.pushShadow(o);else if(o.isSprite){const te=m.isArrayCamera?sn:En;if(!o.frustumCulled||o.intersectsFrustum(te)){P&&cn.setFromMatrixPosition(o.matrixWorld).applyMatrix4(Mn);const le=L.update(o),se=o.material;se.visible&&S.push(o,le,se,U,cn.z,null,m)}}else if(o.isMesh||o.isLine||o.isPoints){const te=m.isArrayCamera?sn:En;if(!o.frustumCulled||o.intersectsFrustum(te)){const le=L.update(o),se=o.material;if(P&&(o.boundingSphere!==void 0?(o.boundingSphere===null&&o.computeBoundingSphere(),cn.copy(o.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),cn.copy(le.boundingSphere.center)),cn.applyMatrix4(o.matrixWorld).applyMatrix4(Mn)),Array.isArray(se)){const he=le.groups;for(let Ae=0,De=he.length;Ae<De;Ae++){const ye=he[Ae],_e=se[ye.materialIndex];_e&&_e.visible&&S.push(o,le,_e,U,cn.z,ye,m)}}else se.visible&&S.push(o,le,se,U,cn.z,null,m)}}}const x=o.children;for(let te=0,le=x.length;te<le;te++)rt(x[te],m,U,P)}function At(o,m,U,P){const{opaque:x,transmissive:te,transparent:le}=o;R.setupLightsView(U),en===!0&&_.setGlobalState(D.clippingPlanes,U),P&&oe.viewport(Q.copy(P)),x.length>0&&Kn(x,m,U),te.length>0&&Kn(te,m,U),le.length>0&&Kn(le,m,U),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function xt(o,m,U,P){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[P.id]===void 0){const ye=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[P.id]=new Cn(1,1,{generateMipmaps:!0,type:ye?In:Wn,minFilter:ut,samples:Math.max(4,rn.samples),stencilBuffer:d,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const x=R.state.transmissionRenderTarget[P.id],te=P.viewport||Q;x.setSize(te.z*D.transmissionResolutionScale,te.w*D.transmissionResolutionScale);const le=D.getRenderTarget(),se=D.getActiveCubeFace(),he=D.getActiveMipmapLevel();D.setRenderTarget(x),D.getClearColor(J),ne=D.getClearAlpha(),ne<1&&D.setClearColor(16777215,.5),D.clear(),hn&&me.render(U);const Ae=D.toneMapping;D.toneMapping=0;const De=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),R.setupLightsView(P),en===!0&&_.setGlobalState(D.clippingPlanes,P),Kn(o,U,P),Pe.updateMultisampleRenderTarget(x),Pe.updateRenderTargetMipmap(x),We.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let _e=0,Be=m.length;_e<Be;_e++){const{object:Qe,geometry:qe,material:Ge,group:dn}=m[_e];if(Ge.side===2&&Qe.layers.test(P.layers)){const ge=Ge.side;Ge.side=1,Ge.needsUpdate=!0,Ct(Qe,U,P,qe,Ge,dn),Ge.side=ge,Ge.needsUpdate=!0,ye=!0}}ye===!0&&(Pe.updateMultisampleRenderTarget(x),Pe.updateRenderTargetMipmap(x))}D.setRenderTarget(le,se,he),D.setClearColor(J,ne),De!==void 0&&(P.viewport=De),D.toneMapping=Ae}function Kn(o,m,U){const P=m.isScene===!0?m.overrideMaterial:null;for(let x=0,te=o.length;x<te;x++){const le=o[x],{object:se,geometry:he,group:Ae}=le;let De=le.material;De.allowOverride===!0&&P!==null&&(De=P),se.layers.test(U.layers)&&Ct(se,m,U,he,De,Ae)}}function Ct(o,m,U,P,x,te){y!==null&&x.isNodeMaterial&&y.setObject(o,x),o.onBeforeRender(D,m,U,P,x,te),o.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,o.matrixWorld),o.normalMatrix.getNormalMatrix(o.modelViewMatrix),x.onBeforeRender(D,m,U,P,o,te),x.transparent===!0&&x.side===2&&x.forceSinglePass===!1?(x.side=1,x.needsUpdate=!0,D.renderBufferDirect(U,m,P,x,o,te),x.side=0,x.needsUpdate=!0,D.renderBufferDirect(U,m,P,x,o,te),x.side=2):D.renderBufferDirect(U,m,P,x,o,te),o.onAfterRender(D,m,U,P,x,te)}function Lt(o){let m=0;for(const U of o)U.texture!==null&&m++;return m}function Vn(o,m,U){m.isScene!==!0&&(m=gn);const P=Re.get(o),x=R.state.lights,te=R.state.shadowsArray,le=x.state.version,se=q.getParameters(o,x.state,te,m,U,R.state.lightProbeGridArray),he=q.getProgramCacheKey(se);let Ae=P.programs;P.environment=o.isMeshStandardMaterial||o.isMeshLambertMaterial||o.isMeshPhongMaterial?m.environment:null,P.fog=m.fog;const De=o.isMeshStandardMaterial||o.isMeshLambertMaterial&&!o.envMap||o.isMeshPhongMaterial&&!o.envMap;P.envMap=fn.get(o.envMap||P.environment,De),P.envMapRotation=P.environment!==null&&o.envMap===null?m.environmentRotation:o.envMapRotation,Ae===void 0&&(o.addEventListener("dispose",de),Ae=new Map,P.programs=Ae,P.programVariants=new Map);let ye=Ae.get(he);if(ye!==void 0){if(P.currentProgram===ye&&P.lightsStateVersion===le)return bt(o,se),ye}else se.uniforms=q.getUniforms(o),y!==null&&o.isNodeMaterial&&y.build(o,U,se),o.onBeforeCompile(se,D),ye=q.acquireProgram(se,he),Ae.set(he,ye),P.uniforms=se.uniforms;const _e=P.uniforms;return(!o.isShaderMaterial&&!o.isRawShaderMaterial||o.clipping===!0)&&(_e.clippingPlanes=_.uniform),bt(o,se),P.needsLights=Ni(o),P.lightsStateVersion=le,P.needsLights&&(_e.ambientLightColor.value=x.state.ambient,_e.sunLights.value=x.state.sun,_e.sunLightShadows.value=x.state.sunShadow,_e.directionalLights.value=x.state.directional,_e.directionalLightShadows.value=x.state.directionalShadow,_e.spotLights.value=x.state.spot,_e.spotLightShadows.value=x.state.spotShadow,_e.rectAreaLights.value=x.state.rectArea,_e.ltc_1.value=x.state.rectAreaLTC1,_e.ltc_2.value=x.state.rectAreaLTC2,_e.pointLights.value=x.state.point,_e.pointLightShadows.value=x.state.pointShadow,_e.hemisphereLights.value=x.state.hemi,_e.sunShadowMatrix.value=x.state.sunShadowMatrix,_e.sunShadowCascade.value=x.state.sunShadowCascade,_e.directionalShadowMatrix.value=x.state.directionalShadowMatrix,_e.spotLightMatrix.value=x.state.spotLightMatrix,_e.spotLightMap.value=x.state.spotLightMap,_e.pointShadowMatrix.value=x.state.pointShadowMatrix),P.numLightProbeGrids=Lt(R.state.lightProbeGridArray),P.currentProgram=ye,P.uniformsList=null,ye}function wi(o,m,U,P,x){const te=Re.get(o),le=te.currentProgram.id+","+P+","+x;let se=te.programVariants.get(le);return se===void 0?(se=Vn(o,m,U),te.programVariants.set(le,se)):(te.currentProgram=se,te.uniformsList=null,te.outputColorSpace=P,te.toneMapping=x),se}function Pt(o){if(o.uniformsList===null){const m=o.currentProgram.getUniforms();o.uniformsList=nt.seqWithValue(m.seq,o.uniforms)}return o.uniformsList}function bt(o,m){const U=Re.get(o);U.outputColorSpace=m.outputColorSpace,U.batching=m.batching,U.batchingColor=m.batchingColor,U.instancing=m.instancing,U.instancingColor=m.instancingColor,U.instancingMorph=m.instancingMorph,U.skinning=m.skinning,U.morphTargets=m.morphTargets,U.morphNormals=m.morphNormals,U.morphColors=m.morphColors,U.morphTargetsCount=m.morphTargetsCount,U.numClippingPlanes=m.numClippingPlanes,U.numIntersection=m.numClipIntersection,U.vertexAlphas=m.vertexAlphas,U.vertexTangents=m.vertexTangents,U.toneMapping=m.toneMapping}function Di(o,m,U,P,x){m.isScene!==!0&&(m=gn),Pe.resetTextureUnits();const te=m.fog,le=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?m.environment:null,se=B===null?D.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Je.workingColorSpace,he=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,Ae=fn.get(P.envMap||le,he),De=P.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,ye=!!U.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),_e=!!U.morphAttributes.position,Be=!!U.morphAttributes.normal,Qe=!!U.morphAttributes.color;let qe=0;P.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(qe=D.toneMapping);const Ge=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,dn=Ge!==void 0?Ge.length:0,ge=Re.get(P),Sn=R.state.lights;if(en===!0&&(ln===!0||o!==z)){const Xe=o===z&&P.id===ee;_.setState(P,o,Xe)}let He=!1,Un=!1;P.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==Sn.state.version||x.isBatchedMesh&&ge.batching===!1||!x.isBatchedMesh&&ge.batching===!0||x.isBatchedMesh&&ge.batchingColor===!0&&x._colorsTexture===null||x.isBatchedMesh&&ge.batchingColor===!1&&x._colorsTexture!==null||x.isInstancedMesh&&ge.instancing===!1||!x.isInstancedMesh&&ge.instancing===!0||x.isSkinnedMesh&&ge.skinning===!1||!x.isSkinnedMesh&&ge.skinning===!0||x.isInstancedMesh&&ge.instancingColor===!0&&x.instanceColor===null||x.isInstancedMesh&&ge.instancingColor===!1&&x.instanceColor!==null||x.isInstancedMesh&&ge.instancingMorph===!0&&x.morphTexture===null||x.isInstancedMesh&&ge.instancingMorph===!1&&x.morphTexture!==null||ge.envMap!==Ae||P.fog===!0&&ge.fog!==te||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==_.numPlanes||ge.numIntersection!==_.numIntersection)||ge.vertexAlphas!==De||ge.vertexTangents!==ye||ge.morphTargets!==_e||ge.morphNormals!==Be||ge.morphColors!==Qe||ge.morphTargetsCount!==dn||ge.numLightProbeGrids!==Lt(R.state.lightProbeGridArray)?He=!0:(ge.outputColorSpace!==se||ge.toneMapping!==qe)&&(Un=!0):(He=!0,ge.__version=P.version);let un=ge.currentProgram;(He===!0||Un===!0)&&(un=Un===!0?wi(P,m,x,se,qe):Vn(P,m,x),y&&P.isNodeMaterial&&y.onUpdateProgram(P,un,ge));let Yn=!1,wn=!1,Nn=!1;const Oe=un.getUniforms(),an=ge.uniforms;if(oe.useProgram(un.program)&&(Yn=!0,wn=!0,Nn=!0),P.id!==ee&&(ee=P.id,wn=!0),Yn||z!==o){oe.buffers.depth.getReversed()&&o.reversedDepth!==!0&&(o._reversedDepth=!0,o.updateProjectionMatrix()),Oe.setValue(E,"projectionMatrix",o.projectionMatrix),Oe.setValue(E,"viewMatrix",o.matrixWorldInverse);const Xe=Oe.map.cameraPosition;Xe!==void 0&&Xe.setValue(E,je.setFromMatrixPosition(o.matrixWorld)),rn.logarithmicDepthBuffer&&Oe.setValue(E,"logDepthBufFC",2/(Math.log(o.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&Oe.setValue(E,"isOrthographic",o.isOrthographicCamera===!0),z!==o&&(z=o,wn=!0,Nn=!0)}if(ge.needsLights&&(Sn.state.sunShadowMap.length>0&&Oe.setValue(E,"sunShadowMap",Sn.state.sunShadowMap,Pe),Sn.state.directionalShadowMap.length>0&&Oe.setValue(E,"directionalShadowMap",Sn.state.directionalShadowMap,Pe),Sn.state.spotShadowMap.length>0&&Oe.setValue(E,"spotShadowMap",Sn.state.spotShadowMap,Pe),Sn.state.pointShadowMap.length>0&&Oe.setValue(E,"pointShadowMap",Sn.state.pointShadowMap,Pe)),x.isSkinnedMesh){Oe.setOptional(E,x,"bindMatrix"),Oe.setOptional(E,x,"bindMatrixInverse");const Xe=x.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Oe.setValue(E,"boneTexture",Xe.boneTexture,Pe))}x.isBatchedMesh&&(Oe.setOptional(E,x,"batchingTexture"),Oe.setValue(E,"batchingTexture",x._matricesTexture,Pe),Oe.setOptional(E,x,"batchingIdTexture"),Oe.setValue(E,"batchingIdTexture",x._indirectTexture,Pe),Oe.setOptional(E,x,"batchingColorTexture"),x._colorsTexture!==null&&Oe.setValue(E,"batchingColorTexture",x._colorsTexture,Pe));const An=U.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&Ee.update(x,U,un),(wn||ge.receiveShadow!==x.receiveShadow)&&(ge.receiveShadow=x.receiveShadow,Oe.setValue(E,"receiveShadow",x.receiveShadow)),(P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial)&&P.envMap===null&&m.environment!==null&&(an.envMapIntensity.value=m.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=wo()),wn){if(Oe.setValue(E,"toneMappingExposure",D.toneMappingExposure),ge.needsLights&&Ui(an,Nn),te&&P.fog===!0&&k.refreshFogUniforms(an,te),k.refreshMaterialUniforms(an,P,Le,Te,R.state.transmissionRenderTarget[o.id]),ge.needsLights&&ge.numLightProbeGrids>0){const Xe=F;let pn=0;for(const xn of R.state.lightProbeGridArray)xn.texture!==null&&(Xe.textures[pn]=xn.texture,Xe.min[pn]=xn.boundingBox.min,Xe.max[pn]=xn.boundingBox.max,Xe.resolution[pn]=xn.resolution,Xe.intensity[pn]=xn.intensity,pn++);for(const xn in Xe)Xe[xn].length=pn;an.probesSH.value=Xe.textures,an.probesMin.value=Xe.min,an.probesMax.value=Xe.max,an.probesResolution.value=Xe.resolution,an.probesIntensity.value=Xe.intensity}nt.upload(E,Pt(ge),an,Pe)}if(P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(nt.upload(E,Pt(ge),an,Pe),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&Oe.setValue(E,"center",x.center),Oe.setValue(E,"modelViewMatrix",x.modelViewMatrix),Oe.setValue(E,"normalMatrix",x.normalMatrix),Oe.setValue(E,"modelMatrix",x.matrixWorld),P.uniformsGroups!==void 0){const Xe=P.uniformsGroups;for(let pn=0,xn=Xe.length;pn<xn;pn++){const Dt=Xe[pn];pe.update(Dt,un),pe.bind(Dt,un)}}return un}function Ui(o,m){o.ambientLightColor.needsUpdate=m,o.sunLights.needsUpdate=m,o.sunLightShadows.needsUpdate=m,o.directionalLights.needsUpdate=m,o.directionalLightShadows.needsUpdate=m,o.pointLights.needsUpdate=m,o.pointLightShadows.needsUpdate=m,o.spotLights.needsUpdate=m,o.spotLightShadows.needsUpdate=m,o.rectAreaLights.needsUpdate=m,o.hemisphereLights.needsUpdate=m}function Ni(o){return o.isMeshLambertMaterial||o.isMeshToonMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isShadowMaterial||o.isShaderMaterial&&o.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(o,m,U){const P=Re.get(o);P.__autoAllocateDepthBuffer=o.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),Re.get(o.texture).__webglTexture=m,Re.get(o.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:U,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(o,m){const U=Re.get(o);U.__webglFramebuffer=m,U.__useDefaultFramebuffer=m===void 0},this.setRenderTarget=function(o,m=0,U=0){B=o,Y=m,j=U;let P=null,x=!1,te=!1;if(o){const le=Re.get(o);if(le.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(E.FRAMEBUFFER,le.__webglFramebuffer),Q.copy(o.viewport),xe.copy(o.scissor),be=o.scissorTest,oe.viewport(Q),oe.scissor(xe),oe.setScissorTest(be),ee=-1;return}else if(le.__webglFramebuffer===void 0)Pe.setupRenderTarget(o);else if(le.__hasExternalTextures)Pe.rebindTextures(o,Re.get(o.texture).__webglTexture,Re.get(o.depthTexture).__webglTexture);else if(o.depthBuffer){const Ae=o.depthTexture;if(le.__boundDepthTexture!==Ae){if(Ae!==null&&Re.has(Ae)&&(o.width!==Ae.image.width||o.height!==Ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(o)}}const se=o.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(te=!0);const he=Re.get(o).__webglFramebuffer;o.isWebGLCubeRenderTarget?(Array.isArray(he[m])?P=he[m][U]:P=he[m],x=!0):o.samples>0&&Pe.useMultisampledRTT(o)===!1?P=Re.get(o).__webglMultisampledFramebuffer:Array.isArray(he)?P=he[U]:P=he,Q.copy(o.viewport),xe.copy(o.scissor),be=o.scissorTest}else Q.copy(Ve).multiplyScalar(Le).round(),xe.copy(Ce).multiplyScalar(Le).round(),be=on;if(U!==0&&(P=W),oe.bindFramebuffer(E.FRAMEBUFFER,P)&&oe.drawBuffers(o,P),oe.viewport(Q),oe.scissor(xe),oe.setScissorTest(be),x){const le=Re.get(o.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+m,le.__webglTexture,U)}else if(te){const le=m;for(let se=0;se<o.textures.length;se++){const he=Re.get(o.textures[se]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+se,he.__webglTexture,U,le)}}else if(o!==null&&U!==0){const le=Re.get(o.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,le.__webglTexture,U)}ee=-1};function wt(o){const m=Re.get(o);return(m.__readFormat!==o.format||m.__readType!==o.type)&&(m.__readFormat=o.format,m.__readType=o.type,m.__formatReadable=rn.textureFormatReadable(o.format),m.__typeReadable=rn.textureTypeReadable(o.type)),m}this.readRenderTargetPixels=function(o,m,U,P,x,te,le,se=0){if(!(o&&o.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Re.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&le!==void 0&&(he=he[le]),Array.isArray(he)&&(he=he[0]),he){const Ae=oe.getBoundFramebuffer(E.READ_FRAMEBUFFER);oe.bindFramebuffer(E.READ_FRAMEBUFFER,he);try{const De=o.textures[se],ye=De.format,_e=De.type;o.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+se);const Be=wt(De);if(Be.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}m>=0&&m<=o.width-P&&U>=0&&U<=o.height-x&&E.readPixels(m,U,P,x,X.convert(ye),X.convert(_e),te)}finally{oe.bindFramebuffer(E.READ_FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(o,m,U,P,x,te,le,se=0){if(!(o&&o.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Re.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&le!==void 0&&(he=he[le]),Array.isArray(he)&&(he=he[0]),he)if(m>=0&&m<=o.width-P&&U>=0&&U<=o.height-x){const Ae=oe.getBoundFramebuffer(E.READ_FRAMEBUFFER);oe.bindFramebuffer(E.READ_FRAMEBUFFER,he);const De=o.textures[se],ye=De.format,_e=De.type;o.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+se);const Be=wt(De);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Qe),E.bufferData(E.PIXEL_PACK_BUFFER,te.byteLength,E.STREAM_READ),E.readPixels(m,U,P,x,X.convert(ye),X.convert(_e),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(E.READ_FRAMEBUFFER,Ae);const qe=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await zi(E,qe,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Qe),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,te),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(Qe),E.deleteSync(qe),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(o,m=null,U=0){const P=Math.pow(2,-U),x=Math.floor(o.image.width*P),te=Math.floor(o.image.height*P),le=m!==null?m.x:0,se=m!==null?m.y:0;Pe.setTexture2D(o,0),oe.activeTexture(E.TEXTURE0),E.copyTexSubImage2D(E.TEXTURE_2D,U,0,0,le,se,x,te),oe.unbindTexture()},this.copyTextureToTexture=function(o,m,U=null,P=null,x=0,te=0){let le,se,he,Ae,De,ye,_e,Be,Qe;const qe=o.isCompressedTexture?o.mipmaps[te]:o.image;if(U!==null)le=U.max.x-U.min.x,se=U.max.y-U.min.y,he=U.isBox3?U.max.z-U.min.z:1,Ae=U.min.x,De=U.min.y,ye=U.isBox3?U.min.z:0;else{const Oe=Math.pow(2,-x);le=Math.floor(o.width*Oe),se=Math.floor(o.height*Oe),o.isDataArrayTexture?he=qe.depth:o.isData3DTexture?he=Math.floor(qe.depth*Oe):he=1,Ae=0,De=0,ye=0}P!==null?(_e=P.x,Be=P.y,Qe=P.z):(_e=0,Be=0,Qe=0);const Ge=X.convert(m.format),dn=X.convert(m.type);let ge;m.isData3DTexture?(Pe.setTexture3D(m,0),ge=E.TEXTURE_3D):m.isDataArrayTexture||m.isCompressedArrayTexture?(Pe.setTexture2DArray(m,0),ge=E.TEXTURE_2D_ARRAY):(Pe.setTexture2D(m,0),ge=E.TEXTURE_2D),oe.activeTexture(E.TEXTURE0),oe.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,m.flipY),oe.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),oe.pixelStorei(E.UNPACK_ALIGNMENT,m.unpackAlignment);const Sn=oe.getParameter(E.UNPACK_ROW_LENGTH),He=oe.getParameter(E.UNPACK_IMAGE_HEIGHT),Un=oe.getParameter(E.UNPACK_SKIP_PIXELS),un=oe.getParameter(E.UNPACK_SKIP_ROWS),Yn=oe.getParameter(E.UNPACK_SKIP_IMAGES);oe.pixelStorei(E.UNPACK_ROW_LENGTH,qe.width),oe.pixelStorei(E.UNPACK_IMAGE_HEIGHT,qe.height),oe.pixelStorei(E.UNPACK_SKIP_PIXELS,Ae),oe.pixelStorei(E.UNPACK_SKIP_ROWS,De),oe.pixelStorei(E.UNPACK_SKIP_IMAGES,ye);const wn=o.isDataArrayTexture||o.isData3DTexture,Nn=m.isDataArrayTexture||m.isData3DTexture;if(o.isDepthTexture){const Oe=Re.get(o),an=Re.get(m),An=Re.get(Oe.__renderTarget),Xe=Re.get(an.__renderTarget);oe.bindFramebuffer(E.READ_FRAMEBUFFER,An.__webglFramebuffer),oe.bindFramebuffer(E.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let pn=0;pn<he;pn++)wn&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Re.get(o).__webglTexture,x,ye+pn),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Re.get(m).__webglTexture,te,Qe+pn)),E.blitFramebuffer(Ae,De,Ae+le,De+se,_e,Be,_e+le,Be+se,E.DEPTH_BUFFER_BIT,E.NEAREST);oe.bindFramebuffer(E.READ_FRAMEBUFFER,null),oe.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(x!==0||o.isRenderTargetTexture||Re.has(o)){const Oe=Re.get(o),an=Re.get(m);oe.bindFramebuffer(E.READ_FRAMEBUFFER,N),oe.bindFramebuffer(E.DRAW_FRAMEBUFFER,V);for(let An=0;An<he;An++)wn?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Oe.__webglTexture,x,ye+An):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Oe.__webglTexture,x),Nn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,an.__webglTexture,te,Qe+An):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,an.__webglTexture,te),x!==0?E.blitFramebuffer(Ae,De,Ae+le,De+se,_e,Be,_e+le,Be+se,E.COLOR_BUFFER_BIT,E.NEAREST):Nn?E.copyTexSubImage3D(ge,te,_e,Be,Qe+An,Ae,De,le,se):E.copyTexSubImage2D(ge,te,_e,Be,Ae,De,le,se);oe.bindFramebuffer(E.READ_FRAMEBUFFER,null),oe.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Nn?o.isDataTexture||o.isData3DTexture?E.texSubImage3D(ge,te,_e,Be,Qe,le,se,he,Ge,dn,qe.data):m.isCompressedArrayTexture?E.compressedTexSubImage3D(ge,te,_e,Be,Qe,qe.width,qe.height,he,Ge,qe.data):E.texSubImage3D(ge,te,_e,Be,Qe,le,se,he,Ge,dn,qe):o.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,te,_e,Be,le,se,Ge,dn,qe.data):o.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,te,_e,Be,qe.width,qe.height,Ge,qe.data):E.texSubImage2D(E.TEXTURE_2D,te,_e,Be,le,se,Ge,dn,qe);oe.pixelStorei(E.UNPACK_ROW_LENGTH,Sn),oe.pixelStorei(E.UNPACK_IMAGE_HEIGHT,He),oe.pixelStorei(E.UNPACK_SKIP_PIXELS,Un),oe.pixelStorei(E.UNPACK_SKIP_ROWS,un),oe.pixelStorei(E.UNPACK_SKIP_IMAGES,Yn),te===0&&m.generateMipmaps===!0&&m.mipmapsAutoUpdate===!0&&E.generateMipmap(ge),oe.unbindTexture()},this.initRenderTarget=function(o){Re.get(o).__webglFramebuffer===void 0&&Pe.setupRenderTarget(o)},this.initTexture=function(o){o.isCubeTexture?Pe.setTextureCube(o,0):o.isData3DTexture?Pe.setTexture3D(o,0):o.isDataArrayTexture||o.isCompressedArrayTexture?Pe.setTexture2DArray(o,0):Pe.setTexture2D(o,0),oe.unbindTexture()},this.resetState=function(){Y=0,j=0,B=null,oe.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};export{Do as i,we as n,$n as r,vt as t};
