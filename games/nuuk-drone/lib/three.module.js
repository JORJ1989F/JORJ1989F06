/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */import{Color as $e,Matrix3 as Ve,Vector2 as st,mergeUniforms as ft,Vector3 as ke,CubeUVReflectionMapping as jt,Mesh as xt,BoxGeometry as Fn,ShaderMaterial as Rt,cloneUniforms as Ki,BackSide as ut,ColorManagement as tt,SRGBTransfer as qe,PlaneGeometry as Bn,FrontSide as Vt,getUnlitUniformColorSpace as $i,Euler as Gn,Matrix4 as Dt,IntType as Hn,RGBAFormat as St,HalfFloatType as en,UnsignedByteType as Ct,FloatType as bt,Plane as Zi,EquirectangularReflectionMapping as hn,EquirectangularRefractionMapping as mn,WebGLCubeRenderTarget as Qi,CubeReflectionMapping as kt,CubeRefractionMapping as wt,PerspectiveCamera as tn,NoToneMapping as At,MeshBasicMaterial as Ji,BufferGeometry as Vn,BufferAttribute as nn,WebGLRenderTarget as It,NoBlending as Pt,OrthographicCamera as ji,LinearFilter as yt,LinearSRGBColorSpace as rn,warnOnce as Wt,arrayNeedsUint32 as Ja,Uint32BufferAttribute as er,Uint16BufferAttribute as tr,Vector4 as lt,DataArrayTexture as kn,LessEqualCompare as Wn,Texture as zn,DepthTexture as Xn,Data3DTexture as nr,CubeTexture as ir,GLSL3 as Yn,CustomToneMapping as rr,NeutralToneMapping as ar,AgXToneMapping as or,ACESFilmicToneMapping as sr,CineonToneMapping as lr,ReinhardToneMapping as cr,LinearToneMapping as fr,PCFShadowMap as qn,PCFSoftShadowMap as dr,VSMShadowMap as Et,LinearTransfer as Kn,AddOperation as ur,MixOperation as pr,MultiplyOperation as hr,ObjectSpaceNormalMap as mr,TangentSpaceNormalMap as _r,NormalBlending as an,DoubleSide as Mt,UniformsUtils as gr,Layers as vr,Frustum as $n,MeshDepthMaterial as Sr,RGBADepthPacking as Er,MeshDistanceMaterial as Mr,NearestFilter as zt,LessEqualDepth as on,AddEquation as Xt,SubtractEquation as Tr,ReverseSubtractEquation as xr,ZeroFactor as Ar,OneFactor as Rr,SrcColorFactor as Cr,SrcAlphaFactor as br,SrcAlphaSaturateFactor as Pr,DstColorFactor as Lr,DstAlphaFactor as Ur,OneMinusSrcColorFactor as Dr,OneMinusSrcAlphaFactor as wr,OneMinusDstColorFactor as Ir,OneMinusDstAlphaFactor as yr,ConstantColorFactor as Nr,OneMinusConstantColorFactor as Or,ConstantAlphaFactor as Fr,OneMinusConstantAlphaFactor as Br,CustomBlending as Gr,MultiplyBlending as Zn,SubtractiveBlending as Qn,AdditiveBlending as Jn,CullFaceNone as Hr,CullFaceBack as jn,CullFaceFront as Vr,MinEquation as kr,MaxEquation as Wr,NotEqualDepth as _n,GreaterDepth as gn,GreaterEqualDepth as vn,EqualDepth as Sn,LessDepth as En,AlwaysDepth as Mn,NeverDepth as Tn,RepeatWrapping as zr,ClampToEdgeWrapping as Xr,MirroredRepeatWrapping as Yr,NearestMipmapNearestFilter as qr,NearestMipmapLinearFilter as sn,LinearMipmapNearestFilter as xn,LinearMipmapLinearFilter as Yt,NeverCompare as Kr,AlwaysCompare as $r,LessCompare as Zr,EqualCompare as Qr,GreaterEqualCompare as Jr,GreaterCompare as jr,NotEqualCompare as ea,NoColorSpace as Nt,DepthStencilFormat as ln,getByteLength as ta,UnsignedIntType as qt,UnsignedInt248Type as Kt,UnsignedShortType as cn,DepthFormat as An,createElementNS as ja,UnsignedShort4444Type as ei,UnsignedShort5551Type as ti,UnsignedInt5999Type as na,ByteType as ia,ShortType as ra,AlphaFormat as aa,RGBFormat as oa,LuminanceFormat as sa,LuminanceAlphaFormat as la,RedFormat as ca,RedIntegerFormat as ni,RGFormat as fa,RGIntegerFormat as ii,RGBAIntegerFormat as ri,RGB_S3TC_DXT1_Format as Rn,RGBA_S3TC_DXT1_Format as Cn,RGBA_S3TC_DXT3_Format as bn,RGBA_S3TC_DXT5_Format as Pn,RGB_PVRTC_4BPPV1_Format as ai,RGB_PVRTC_2BPPV1_Format as oi,RGBA_PVRTC_4BPPV1_Format as si,RGBA_PVRTC_2BPPV1_Format as li,RGB_ETC1_Format as ci,RGB_ETC2_Format as fi,RGBA_ETC2_EAC_Format as di,RGBA_ASTC_4x4_Format as ui,RGBA_ASTC_5x4_Format as pi,RGBA_ASTC_5x5_Format as hi,RGBA_ASTC_6x5_Format as mi,RGBA_ASTC_6x6_Format as _i,RGBA_ASTC_8x5_Format as gi,RGBA_ASTC_8x6_Format as vi,RGBA_ASTC_8x8_Format as Si,RGBA_ASTC_10x5_Format as Ei,RGBA_ASTC_10x6_Format as Mi,RGBA_ASTC_10x8_Format as Ti,RGBA_ASTC_10x10_Format as xi,RGBA_ASTC_12x10_Format as Ai,RGBA_ASTC_12x12_Format as Ri,RGBA_BPTC_Format as Ln,RGB_BPTC_SIGNED_Format as Ci,RGB_BPTC_UNSIGNED_Format as bi,RED_RGTC1_Format as da,SIGNED_RED_RGTC1_Format as Pi,RED_GREEN_RGTC2_Format as Li,SIGNED_RED_GREEN_RGTC2_Format as Ui,Group as fn,EventDispatcher as ua,ArrayCamera as pa,RAD2DEG as eo,createCanvasElement as ha,SRGBColorSpace as ma,REVISION as _a,toNormalizedProjectionMatrix as to,toReversedProjectionMatrix as no,probeAsync as io,WebGLCoordinateSystem as ga}from"./three.core.js";export{AdditiveAnimationBlendMode,AlwaysStencilFunc,AmbientLight,AnimationAction,AnimationClip,AnimationLoader,AnimationMixer,AnimationObjectGroup,AnimationUtils,ArcCurve,ArrowHelper,AttachedBindMode,Audio,AudioAnalyser,AudioContext,AudioListener,AudioLoader,AxesHelper,BasicDepthPacking,BasicShadowMap,BatchedMesh,Bone,BooleanKeyframeTrack,Box2,Box3,Box3Helper,BoxHelper,BufferGeometryLoader,Cache,Camera,CameraHelper,CanvasTexture,CapsuleGeometry,CatmullRomCurve3,CircleGeometry,Clock,ColorKeyframeTrack,CompressedArrayTexture,CompressedCubeTexture,CompressedTexture,CompressedTextureLoader,ConeGeometry,Controls,CubeCamera,CubeTextureLoader,CubicBezierCurve,CubicBezierCurve3,CubicInterpolant,CullFaceFrontBack,Curve,CurvePath,CylinderGeometry,Cylindrical,DataTexture,DataTextureLoader,DataUtils,DecrementStencilOp,DecrementWrapStencilOp,DefaultLoadingManager,DetachedBindMode,DirectionalLight,DirectionalLightHelper,DiscreteInterpolant,DodecahedronGeometry,DynamicCopyUsage,DynamicDrawUsage,DynamicReadUsage,EdgesGeometry,EllipseCurve,EqualStencilFunc,ExtrudeGeometry,FileLoader,Float16BufferAttribute,Float32BufferAttribute,Fog,FogExp2,FramebufferTexture,GLBufferAttribute,GLSL1,GreaterEqualStencilFunc,GreaterStencilFunc,GridHelper,HemisphereLight,HemisphereLightHelper,IcosahedronGeometry,ImageBitmapLoader,ImageLoader,ImageUtils,IncrementStencilOp,IncrementWrapStencilOp,InstancedBufferAttribute,InstancedBufferGeometry,InstancedInterleavedBuffer,InstancedMesh,Int16BufferAttribute,Int32BufferAttribute,Int8BufferAttribute,InterleavedBuffer,InterleavedBufferAttribute,Interpolant,InterpolateDiscrete,InterpolateLinear,InterpolateSmooth,InvertStencilOp,KeepStencilOp,KeyframeTrack,LOD,LatheGeometry,LessEqualStencilFunc,LessStencilFunc,Light,LightProbe,Line,Line3,LineBasicMaterial,LineCurve,LineCurve3,LineDashedMaterial,LineLoop,LineSegments,LinearInterpolant,LinearMipMapLinearFilter,LinearMipMapNearestFilter,Loader,LoaderUtils,LoadingManager,LoopOnce,LoopPingPong,LoopRepeat,MOUSE,Material,MaterialLoader,MathUtils,Matrix2,MeshLambertMaterial,MeshMatcapMaterial,MeshNormalMaterial,MeshPhongMaterial,MeshPhysicalMaterial,MeshStandardMaterial,MeshToonMaterial,NearestMipMapLinearFilter,NearestMipMapNearestFilter,NeverStencilFunc,NormalAnimationBlendMode,NotEqualStencilFunc,NumberKeyframeTrack,Object3D,ObjectLoader,OctahedronGeometry,Path,PlaneHelper,PointLight,PointLightHelper,Points,PointsMaterial,PolarGridHelper,PolyhedronGeometry,PositionalAudio,PropertyBinding,PropertyMixer,QuadraticBezierCurve,QuadraticBezierCurve3,Quaternion,QuaternionKeyframeTrack,QuaternionLinearInterpolant,RGBDepthPacking,RGBIntegerFormat,RGDepthPacking,RawShaderMaterial,Ray,Raycaster,RectAreaLight,RenderTarget,ReplaceStencilOp,RingGeometry,Scene,ShadowMaterial,Shape,ShapeGeometry,ShapePath,ShapeUtils,Skeleton,SkeletonHelper,SkinnedMesh,Source,Sphere,SphereGeometry,Spherical,SphericalHarmonics3,SplineCurve,SpotLight,SpotLightHelper,Sprite,SpriteMaterial,StaticCopyUsage,StaticDrawUsage,StaticReadUsage,StereoCamera,StreamCopyUsage,StreamDrawUsage,StreamReadUsage,StringKeyframeTrack,TOUCH,TetrahedronGeometry,TextureLoader,TextureUtils,TorusGeometry,TorusKnotGeometry,Triangle,TriangleFanDrawMode,TriangleStripDrawMode,TrianglesDrawMode,TubeGeometry,UVMapping,Uint8BufferAttribute,Uint8ClampedBufferAttribute,Uniform,UniformsGroup,VectorKeyframeTrack,VideoTexture,WebGL3DRenderTarget,WebGLArrayRenderTarget,WebGLMultipleRenderTargets,WebGPUCoordinateSystem,WireframeGeometry,WrapAroundEnding,ZeroCurvatureEnding,ZeroSlopeEnding,ZeroStencilOp}from"./three.core.js";function va(){let e=null,n=!1,t=null,i=null;function l(s,h){t(s,h),i=e.requestAnimationFrame(l)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(l),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function ro(e){const n=new WeakMap;function t(f,C){const S=f.array,b=f.usage,R=S.byteLength,E=e.createBuffer();e.bindBuffer(C,E),e.bufferData(C,S,b),f.onUploadCallback();let x;if(S instanceof Float32Array)x=e.FLOAT;else if(S instanceof Uint16Array)f.isFloat16BufferAttribute?x=e.HALF_FLOAT:x=e.UNSIGNED_SHORT;else if(S instanceof Int16Array)x=e.SHORT;else if(S instanceof Uint32Array)x=e.UNSIGNED_INT;else if(S instanceof Int32Array)x=e.INT;else if(S instanceof Int8Array)x=e.BYTE;else if(S instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(S instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+S);return{buffer:E,type:x,bytesPerElement:S.BYTES_PER_ELEMENT,version:f.version,size:R}}function i(f,C,S){const b=C.array,R=C.updateRanges;if(e.bindBuffer(S,f),R.length===0)e.bufferSubData(S,0,b);else{R.sort((x,N)=>x.start-N.start);let E=0;for(let x=1;x<R.length;x++){const N=R[E],P=R[x];P.start<=N.start+N.count+1?N.count=Math.max(N.count,P.start+P.count-N.start):(++E,R[E]=P)}R.length=E+1;for(let x=0,N=R.length;x<N;x++){const P=R[x];e.bufferSubData(S,P.start*b.BYTES_PER_ELEMENT,b,P.start,P.count)}C.clearUpdateRanges()}C.onUploadCallback()}function l(f){return f.isInterleavedBufferAttribute&&(f=f.data),n.get(f)}function s(f){f.isInterleavedBufferAttribute&&(f=f.data);const C=n.get(f);C&&(e.deleteBuffer(C.buffer),n.delete(f))}function h(f,C){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const b=n.get(f);(!b||b.version<f.version)&&n.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const S=n.get(f);if(S===void 0)n.set(f,t(f,C));else if(S.version<f.version){if(S.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(S.buffer,f,C),S.version=f.version}}return{get:l,remove:s,update:h}}var ao=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oo=`#ifdef USE_ALPHAHASH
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
#endif`,so=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,co=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uo=`#ifdef USE_AOMAP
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
#endif`,po=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ho=`#ifdef USE_BATCHING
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
#endif`,mo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_o=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,go=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,So=`#ifdef USE_IRIDESCENCE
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
#endif`,Eo=`#ifdef USE_BUMPMAP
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
#endif`,Mo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,To=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ao=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ro=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Co=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Po=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lo=`#define PI 3.141592653589793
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
} // validated`,Uo=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Do=`vec3 transformedNormal = objectNormal;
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
#endif`,wo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Io=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,No=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oo="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fo=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bo=`#ifdef USE_ENVMAP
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
#endif`,Go=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ho=`#ifdef USE_ENVMAP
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
#endif`,Vo=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ko=`#ifdef USE_ENVMAP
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
#endif`,Wo=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zo=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xo=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yo=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qo=`#ifdef USE_GRADIENTMAP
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
}`,Ko=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$o=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qo=`uniform bool receiveShadow;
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
#endif`,Jo=`#ifdef USE_ENVMAP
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
#endif`,jo=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,es=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ts=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ns=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,is=`PhysicalMaterial material;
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
#endif`,rs=`struct PhysicalMaterial {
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
}`,as=`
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
#endif`,os=`#if defined( RE_IndirectDiffuse )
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
#endif`,ss=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ls=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cs=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fs=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ds=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,us=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ps=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ms=`#if defined( USE_POINTS_UV )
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
#endif`,_s=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gs=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vs=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ss=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Es=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ms=`#ifdef USE_MORPHTARGETS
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
#endif`,Ts=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xs=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,As=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rs=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cs=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bs=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ps=`#ifdef USE_NORMALMAP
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
#endif`,Ls=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Us=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ds=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ws=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Is=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ys=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ns=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Os=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fs=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bs=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gs=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hs=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vs=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ks=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ws=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zs=`float getShadowMask() {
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
}`,Xs=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ys=`#ifdef USE_SKINNING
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
#endif`,qs=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ks=`#ifdef USE_SKINNING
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
#endif`,$s=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zs=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qs=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Js=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,js=`#ifdef USE_TRANSMISSION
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
#endif`,el=`#ifdef USE_TRANSMISSION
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
#endif`,tl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,il=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const al=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ol=`uniform sampler2D t2D;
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
}`,sl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ll=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dl=`#include <common>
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
}`,ul=`#if DEPTH_PACKING == 3200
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
}`,pl=`#define DISTANCE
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
}`,hl=`#define DISTANCE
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
}`,ml=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_l=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gl=`uniform float scale;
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
}`,vl=`uniform vec3 diffuse;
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
}`,Sl=`#include <common>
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
}`,El=`uniform vec3 diffuse;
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
}`,Ml=`#define LAMBERT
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
}`,Tl=`#define LAMBERT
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
}`,xl=`#define MATCAP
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
}`,Al=`#define MATCAP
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
}`,Rl=`#define NORMAL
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
}`,Cl=`#define NORMAL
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
}`,bl=`#define PHONG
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
}`,Pl=`#define PHONG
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
}`,Ll=`#define STANDARD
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
}`,Ul=`#define STANDARD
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
}`,Dl=`#define TOON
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
}`,wl=`#define TOON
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
}`,Il=`uniform float size;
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
}`,yl=`uniform vec3 diffuse;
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
}`,Nl=`#include <common>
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
}`,Ol=`uniform vec3 color;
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
}`,Fl=`uniform float rotation;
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
}`,Bl=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:ao,alphahash_pars_fragment:oo,alphamap_fragment:so,alphamap_pars_fragment:lo,alphatest_fragment:co,alphatest_pars_fragment:fo,aomap_fragment:uo,aomap_pars_fragment:po,batching_pars_vertex:ho,batching_vertex:mo,begin_vertex:_o,beginnormal_vertex:go,bsdfs:vo,iridescence_fragment:So,bumpmap_pars_fragment:Eo,clipping_planes_fragment:Mo,clipping_planes_pars_fragment:To,clipping_planes_pars_vertex:xo,clipping_planes_vertex:Ao,color_fragment:Ro,color_pars_fragment:Co,color_pars_vertex:bo,color_vertex:Po,common:Lo,cube_uv_reflection_fragment:Uo,defaultnormal_vertex:Do,displacementmap_pars_vertex:wo,displacementmap_vertex:Io,emissivemap_fragment:yo,emissivemap_pars_fragment:No,colorspace_fragment:Oo,colorspace_pars_fragment:Fo,envmap_fragment:Bo,envmap_common_pars_fragment:Go,envmap_pars_fragment:Ho,envmap_pars_vertex:Vo,envmap_physical_pars_fragment:Jo,envmap_vertex:ko,fog_vertex:Wo,fog_pars_vertex:zo,fog_fragment:Xo,fog_pars_fragment:Yo,gradientmap_pars_fragment:qo,lightmap_pars_fragment:Ko,lights_lambert_fragment:$o,lights_lambert_pars_fragment:Zo,lights_pars_begin:Qo,lights_toon_fragment:jo,lights_toon_pars_fragment:es,lights_phong_fragment:ts,lights_phong_pars_fragment:ns,lights_physical_fragment:is,lights_physical_pars_fragment:rs,lights_fragment_begin:as,lights_fragment_maps:os,lights_fragment_end:ss,logdepthbuf_fragment:ls,logdepthbuf_pars_fragment:cs,logdepthbuf_pars_vertex:fs,logdepthbuf_vertex:ds,map_fragment:us,map_pars_fragment:ps,map_particle_fragment:hs,map_particle_pars_fragment:ms,metalnessmap_fragment:_s,metalnessmap_pars_fragment:gs,morphinstance_vertex:vs,morphcolor_vertex:Ss,morphnormal_vertex:Es,morphtarget_pars_vertex:Ms,morphtarget_vertex:Ts,normal_fragment_begin:xs,normal_fragment_maps:As,normal_pars_fragment:Rs,normal_pars_vertex:Cs,normal_vertex:bs,normalmap_pars_fragment:Ps,clearcoat_normal_fragment_begin:Ls,clearcoat_normal_fragment_maps:Us,clearcoat_pars_fragment:Ds,iridescence_pars_fragment:ws,opaque_fragment:Is,packing:ys,premultiplied_alpha_fragment:Ns,project_vertex:Os,dithering_fragment:Fs,dithering_pars_fragment:Bs,roughnessmap_fragment:Gs,roughnessmap_pars_fragment:Hs,shadowmap_pars_fragment:Vs,shadowmap_pars_vertex:ks,shadowmap_vertex:Ws,shadowmask_pars_fragment:zs,skinbase_vertex:Xs,skinning_pars_vertex:Ys,skinning_vertex:qs,skinnormal_vertex:Ks,specularmap_fragment:$s,specularmap_pars_fragment:Zs,tonemapping_fragment:Qs,tonemapping_pars_fragment:Js,transmission_fragment:js,transmission_pars_fragment:el,uv_pars_fragment:tl,uv_pars_vertex:nl,uv_vertex:il,worldpos_vertex:rl,background_vert:al,background_frag:ol,backgroundCube_vert:sl,backgroundCube_frag:ll,cube_vert:cl,cube_frag:fl,depth_vert:dl,depth_frag:ul,distanceRGBA_vert:pl,distanceRGBA_frag:hl,equirect_vert:ml,equirect_frag:_l,linedashed_vert:gl,linedashed_frag:vl,meshbasic_vert:Sl,meshbasic_frag:El,meshlambert_vert:Ml,meshlambert_frag:Tl,meshmatcap_vert:xl,meshmatcap_frag:Al,meshnormal_vert:Rl,meshnormal_frag:Cl,meshphong_vert:bl,meshphong_frag:Pl,meshphysical_vert:Ll,meshphysical_frag:Ul,meshtoon_vert:Dl,meshtoon_frag:wl,points_vert:Il,points_frag:yl,shadow_vert:Nl,shadow_frag:Ol,sprite_vert:Fl,sprite_frag:Bl},ee={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},vt={basic:{uniforms:ft([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:ft([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new $e(0)}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:ft([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:ft([ee.common,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.roughnessmap,ee.metalnessmap,ee.fog,ee.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:ft([ee.common,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.gradientmap,ee.fog,ee.lights,{emissive:{value:new $e(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:ft([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:ft([ee.points,ee.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:ft([ee.common,ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:ft([ee.common,ee.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:ft([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:ft([ee.sprite,ee.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distanceRGBA:{uniforms:ft([ee.common,ee.displacementmap,{referencePosition:{value:new ke},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distanceRGBA_vert,fragmentShader:Le.distanceRGBA_frag},shadow:{uniforms:ft([ee.lights,ee.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};vt.physical={uniforms:ft([vt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};const Un={r:0,b:0,g:0},Ot=new Gn,Gl=new Dt;function Hl(e,n,t,i,l,s,h){const f=new $e(0);let C=s===!0?0:1,S,b,R=null,E=0,x=null;function N(T){let _=T.isScene===!0?T.background:null;return _&&_.isTexture&&(_=(T.backgroundBlurriness>0?t:n).get(_)),_}function P(T){let _=!1;const H=N(T);H===null?r(f,C):H&&H.isColor&&(r(H,1),_=!0);const U=e.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,h):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,h),(e.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function c(T,_){const H=N(_);H&&(H.isCubeTexture||H.mapping===jt)?(b===void 0&&(b=new xt(new Fn(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Ki(vt.backgroundCube.uniforms),vertexShader:vt.backgroundCube.vertexShader,fragmentShader:vt.backgroundCube.fragmentShader,side:ut,depthTest:!1,depthWrite:!1,fog:!1})),b.geometry.deleteAttribute("normal"),b.geometry.deleteAttribute("uv"),b.onBeforeRender=function(U,y,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(b.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(b)),Ot.copy(_.backgroundRotation),Ot.x*=-1,Ot.y*=-1,Ot.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(Ot.y*=-1,Ot.z*=-1),b.material.uniforms.envMap.value=H,b.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,b.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,b.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,b.material.uniforms.backgroundRotation.value.setFromMatrix4(Gl.makeRotationFromEuler(Ot)),b.material.toneMapped=tt.getTransfer(H.colorSpace)!==qe,(R!==H||E!==H.version||x!==e.toneMapping)&&(b.material.needsUpdate=!0,R=H,E=H.version,x=e.toneMapping),b.layers.enableAll(),T.unshift(b,b.geometry,b.material,0,0,null)):H&&H.isTexture&&(S===void 0&&(S=new xt(new Bn(2,2),new Rt({name:"BackgroundMaterial",uniforms:Ki(vt.background.uniforms),vertexShader:vt.background.vertexShader,fragmentShader:vt.background.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),S.geometry.deleteAttribute("normal"),Object.defineProperty(S.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(S)),S.material.uniforms.t2D.value=H,S.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,S.material.toneMapped=tt.getTransfer(H.colorSpace)!==qe,H.matrixAutoUpdate===!0&&H.updateMatrix(),S.material.uniforms.uvTransform.value.copy(H.matrix),(R!==H||E!==H.version||x!==e.toneMapping)&&(S.material.needsUpdate=!0,R=H,E=H.version,x=e.toneMapping),S.layers.enableAll(),T.unshift(S,S.geometry,S.material,0,0,null))}function r(T,_){T.getRGB(Un,$i(e)),i.buffers.color.setClear(Un.r,Un.g,Un.b,_,h)}function I(){b!==void 0&&(b.geometry.dispose(),b.material.dispose()),S!==void 0&&(S.geometry.dispose(),S.material.dispose())}return{getClearColor:function(){return f},setClearColor:function(T,_=1){f.set(T),C=_,r(f,C)},getClearAlpha:function(){return C},setClearAlpha:function(T){C=T,r(f,C)},render:P,addToRenderList:c,dispose:I}}function Vl(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},l=E(null);let s=l,h=!1;function f(d,A,q,V,Y){let Q=!1;const W=R(V,q,A);s!==W&&(s=W,S(s.object)),Q=x(d,V,q,Y),Q&&N(d,V,q,Y),Y!==null&&n.update(Y,e.ELEMENT_ARRAY_BUFFER),(Q||h)&&(h=!1,_(d,A,q,V),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Y).buffer))}function C(){return e.createVertexArray()}function S(d){return e.bindVertexArray(d)}function b(d){return e.deleteVertexArray(d)}function R(d,A,q){const V=q.wireframe===!0;let Y=i[d.id];Y===void 0&&(Y={},i[d.id]=Y);let Q=Y[A.id];Q===void 0&&(Q={},Y[A.id]=Q);let W=Q[V];return W===void 0&&(W=E(C()),Q[V]=W),W}function E(d){const A=[],q=[],V=[];for(let Y=0;Y<t;Y++)A[Y]=0,q[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:q,attributeDivisors:V,object:d,attributes:{},index:null}}function x(d,A,q,V){const Y=s.attributes,Q=A.attributes;let W=0;const te=q.getAttributes();for(const F in te)if(te[F].location>=0){const Te=Y[F];let De=Q[F];if(De===void 0&&(F==="instanceMatrix"&&d.instanceMatrix&&(De=d.instanceMatrix),F==="instanceColor"&&d.instanceColor&&(De=d.instanceColor)),Te===void 0||Te.attribute!==De||De&&Te.data!==De.data)return!0;W++}return s.attributesNum!==W||s.index!==V}function N(d,A,q,V){const Y={},Q=A.attributes;let W=0;const te=q.getAttributes();for(const F in te)if(te[F].location>=0){let Te=Q[F];Te===void 0&&(F==="instanceMatrix"&&d.instanceMatrix&&(Te=d.instanceMatrix),F==="instanceColor"&&d.instanceColor&&(Te=d.instanceColor));const De={};De.attribute=Te,Te&&Te.data&&(De.data=Te.data),Y[F]=De,W++}s.attributes=Y,s.attributesNum=W,s.index=V}function P(){const d=s.newAttributes;for(let A=0,q=d.length;A<q;A++)d[A]=0}function c(d){r(d,0)}function r(d,A){const q=s.newAttributes,V=s.enabledAttributes,Y=s.attributeDivisors;q[d]=1,V[d]===0&&(e.enableVertexAttribArray(d),V[d]=1),Y[d]!==A&&(e.vertexAttribDivisor(d,A),Y[d]=A)}function I(){const d=s.newAttributes,A=s.enabledAttributes;for(let q=0,V=A.length;q<V;q++)A[q]!==d[q]&&(e.disableVertexAttribArray(q),A[q]=0)}function T(d,A,q,V,Y,Q,W){W===!0?e.vertexAttribIPointer(d,A,q,Y,Q):e.vertexAttribPointer(d,A,q,V,Y,Q)}function _(d,A,q,V){P();const Y=V.attributes,Q=q.getAttributes(),W=A.defaultAttributeValues;for(const te in Q){const F=Q[te];if(F.location>=0){let ve=Y[te];if(ve===void 0&&(te==="instanceMatrix"&&d.instanceMatrix&&(ve=d.instanceMatrix),te==="instanceColor"&&d.instanceColor&&(ve=d.instanceColor)),ve!==void 0){const Te=ve.normalized,De=ve.itemSize,We=n.get(ve);if(We===void 0)continue;const Je=We.buffer,k=We.type,J=We.bytesPerElement,_e=k===e.INT||k===e.UNSIGNED_INT||ve.gpuType===Hn;if(ve.isInterleavedBufferAttribute){const ae=ve.data,xe=ae.stride,be=ve.offset;if(ae.isInstancedInterleavedBuffer){for(let we=0;we<F.locationSize;we++)r(F.location+we,ae.meshPerAttribute);d.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let we=0;we<F.locationSize;we++)c(F.location+we);e.bindBuffer(e.ARRAY_BUFFER,Je);for(let we=0;we<F.locationSize;we++)T(F.location+we,De/F.locationSize,k,Te,xe*J,(be+De/F.locationSize*we)*J,_e)}else{if(ve.isInstancedBufferAttribute){for(let ae=0;ae<F.locationSize;ae++)r(F.location+ae,ve.meshPerAttribute);d.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ae=0;ae<F.locationSize;ae++)c(F.location+ae);e.bindBuffer(e.ARRAY_BUFFER,Je);for(let ae=0;ae<F.locationSize;ae++)T(F.location+ae,De/F.locationSize,k,Te,De*J,De/F.locationSize*ae*J,_e)}}else if(W!==void 0){const Te=W[te];if(Te!==void 0)switch(Te.length){case 2:e.vertexAttrib2fv(F.location,Te);break;case 3:e.vertexAttrib3fv(F.location,Te);break;case 4:e.vertexAttrib4fv(F.location,Te);break;default:e.vertexAttrib1fv(F.location,Te)}}}}I()}function H(){B();for(const d in i){const A=i[d];for(const q in A){const V=A[q];for(const Y in V)b(V[Y].object),delete V[Y];delete A[q]}delete i[d]}}function U(d){if(i[d.id]===void 0)return;const A=i[d.id];for(const q in A){const V=A[q];for(const Y in V)b(V[Y].object),delete V[Y];delete A[q]}delete i[d.id]}function y(d){for(const A in i){const q=i[A];if(q[d.id]===void 0)continue;const V=q[d.id];for(const Y in V)b(V[Y].object),delete V[Y];delete q[d.id]}}function B(){p(),h=!0,s!==l&&(s=l,S(s.object))}function p(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:B,resetDefaultState:p,dispose:H,releaseStatesOfGeometry:U,releaseStatesOfProgram:y,initAttributes:P,enableAttribute:c,disableUnusedAttributes:I}}function kl(e,n,t){let i;function l(S){i=S}function s(S,b){e.drawArrays(i,S,b),t.update(b,i,1)}function h(S,b,R){R!==0&&(e.drawArraysInstanced(i,S,b,R),t.update(b,i,R))}function f(S,b,R){if(R===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,S,0,b,0,R);let x=0;for(let N=0;N<R;N++)x+=b[N];t.update(x,i,1)}function C(S,b,R,E){if(R===0)return;const x=n.get("WEBGL_multi_draw");if(x===null)for(let N=0;N<S.length;N++)h(S[N],b[N],E[N]);else{x.multiDrawArraysInstancedWEBGL(i,S,0,b,0,E,0,R);let N=0;for(let P=0;P<R;P++)N+=b[P]*E[P];t.update(N,i,1)}}this.setMode=l,this.render=s,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=C}function Wl(e,n,t,i){let l;function s(){if(l!==void 0)return l;if(n.has("EXT_texture_filter_anisotropic")===!0){const y=n.get("EXT_texture_filter_anisotropic");l=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(y){return!(y!==St&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(y){const B=y===en&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(y!==Ct&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==bt&&!B)}function C(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let S=t.precision!==void 0?t.precision:"highp";const b=C(S);b!==S&&(console.warn("THREE.WebGLRenderer:",S,"not supported, using",b,"instead."),S=b);const R=t.logarithmicDepthBuffer===!0,E=t.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),N=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),r=e.getParameter(e.MAX_VERTEX_ATTRIBS),I=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),H=N>0,U=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:C,textureFormatReadable:h,textureTypeReadable:f,precision:S,logarithmicDepthBuffer:R,reverseDepthBuffer:E,maxTextures:x,maxVertexTextures:N,maxTextureSize:P,maxCubemapSize:c,maxAttributes:r,maxVertexUniforms:I,maxVaryings:T,maxFragmentUniforms:_,vertexTextures:H,maxSamples:U}}function zl(e){const n=this;let t=null,i=0,l=!1,s=!1;const h=new Zi,f=new Ve,C={value:null,needsUpdate:!1};this.uniform=C,this.numPlanes=0,this.numIntersection=0,this.init=function(R,E){const x=R.length!==0||E||i!==0||l;return l=E,i=R.length,x},this.beginShadows=function(){s=!0,b(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(R,E){t=b(R,E,0)},this.setState=function(R,E,x){const N=R.clippingPlanes,P=R.clipIntersection,c=R.clipShadows,r=e.get(R);if(!l||N===null||N.length===0||s&&!c)s?b(null):S();else{const I=s?0:i,T=I*4;let _=r.clippingState||null;C.value=_,_=b(N,E,T,x);for(let H=0;H!==T;++H)_[H]=t[H];r.clippingState=_,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=I}};function S(){C.value!==t&&(C.value=t,C.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function b(R,E,x,N){const P=R!==null?R.length:0;let c=null;if(P!==0){if(c=C.value,N!==!0||c===null){const r=x+P*4,I=E.matrixWorldInverse;f.getNormalMatrix(I),(c===null||c.length<r)&&(c=new Float32Array(r));for(let T=0,_=x;T!==P;++T,_+=4)h.copy(R[T]).applyMatrix4(I,f),h.normal.toArray(c,_),c[_+3]=h.constant}C.value=c,C.needsUpdate=!0}return n.numPlanes=P,n.numIntersection=0,c}}function Xl(e){let n=new WeakMap;function t(h,f){return f===hn?h.mapping=kt:f===mn&&(h.mapping=wt),h}function i(h){if(h&&h.isTexture){const f=h.mapping;if(f===hn||f===mn)if(n.has(h)){const C=n.get(h).texture;return t(C,h.mapping)}else{const C=h.image;if(C&&C.height>0){const S=new Qi(C.height);return S.fromEquirectangularTexture(e,h),n.set(h,S),h.addEventListener("dispose",l),t(S.texture,h.mapping)}else return null}}return h}function l(h){const f=h.target;f.removeEventListener("dispose",l);const C=n.get(f);C!==void 0&&(n.delete(f),C.dispose())}function s(){n=new WeakMap}return{get:i,dispose:s}}const $t=4,Sa=[.125,.215,.35,.446,.526,.582],Ft=20,Di=new ji,Ea=new $e;let wi=null,Ii=0,yi=0,Ni=!1;const Bt=(1+Math.sqrt(5))/2,Zt=1/Bt,Ma=[new ke(-Bt,Zt,0),new ke(Bt,Zt,0),new ke(-Zt,0,Bt),new ke(Zt,0,Bt),new ke(0,Bt,-Zt),new ke(0,Bt,Zt),new ke(-1,1,-1),new ke(1,1,-1),new ke(-1,1,1),new ke(1,1,1)];class Oi{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,l=100){wi=this._renderer.getRenderTarget(),Ii=this._renderer.getActiveCubeFace(),yi=this._renderer.getActiveMipmapLevel(),Ni=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(n,i,l,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Aa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(wi,Ii,yi),this._renderer.xr.enabled=Ni,n.scissorTest=!1,Dn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===kt||n.mapping===wt?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),wi=this._renderer.getRenderTarget(),Ii=this._renderer.getActiveCubeFace(),yi=this._renderer.getActiveMipmapLevel(),Ni=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yt,minFilter:yt,generateMipmaps:!1,type:en,format:St,colorSpace:rn,depthBuffer:!1},l=Ta(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ta(n,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yl(s)),this._blurMaterial=ql(s,n,t)}return l}_compileMaterial(n){const t=new xt(this._lodPlanes[0],n);this._renderer.compile(t,Di)}_sceneToCubeUV(n,t,i,l){const f=new tn(90,1,t,i),C=[1,-1,1,1,1,1],S=[1,1,1,-1,-1,-1],b=this._renderer,R=b.autoClear,E=b.toneMapping;b.getClearColor(Ea),b.toneMapping=At,b.autoClear=!1;const x=new Ji({name:"PMREM.Background",side:ut,depthWrite:!1,depthTest:!1}),N=new xt(new Fn,x);let P=!1;const c=n.background;c?c.isColor&&(x.color.copy(c),n.background=null,P=!0):(x.color.copy(Ea),P=!0);for(let r=0;r<6;r++){const I=r%3;I===0?(f.up.set(0,C[r],0),f.lookAt(S[r],0,0)):I===1?(f.up.set(0,0,C[r]),f.lookAt(0,S[r],0)):(f.up.set(0,C[r],0),f.lookAt(0,0,S[r]));const T=this._cubeSize;Dn(l,I*T,r>2?T:0,T,T),b.setRenderTarget(l),P&&b.render(N,f),b.render(n,f)}N.geometry.dispose(),N.material.dispose(),b.toneMapping=E,b.autoClear=R,n.background=c}_textureToCubeUV(n,t){const i=this._renderer,l=n.mapping===kt||n.mapping===wt;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Aa()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xa());const s=l?this._cubemapMaterial:this._equirectMaterial,h=new xt(this._lodPlanes[0],s),f=s.uniforms;f.envMap.value=n;const C=this._cubeSize;Dn(t,0,0,3*C,2*C),i.setRenderTarget(t),i.render(h,Di)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const l=this._lodPlanes.length;for(let s=1;s<l;s++){const h=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),f=Ma[(l-s-1)%Ma.length];this._blur(n,s-1,s,h,f)}t.autoClear=i}_blur(n,t,i,l,s){const h=this._pingPongRenderTarget;this._halfBlur(n,h,t,i,l,"latitudinal",s),this._halfBlur(h,n,i,i,l,"longitudinal",s)}_halfBlur(n,t,i,l,s,h,f){const C=this._renderer,S=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const b=3,R=new xt(this._lodPlanes[l],S),E=S.uniforms,x=this._sizeLods[i]-1,N=isFinite(s)?Math.PI/(2*x):2*Math.PI/(2*Ft-1),P=s/N,c=isFinite(s)?1+Math.floor(b*P):Ft;c>Ft&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${c} samples when the maximum is set to ${Ft}`);const r=[];let I=0;for(let y=0;y<Ft;++y){const B=y/P,p=Math.exp(-B*B/2);r.push(p),y===0?I+=p:y<c&&(I+=2*p)}for(let y=0;y<r.length;y++)r[y]=r[y]/I;E.envMap.value=n.texture,E.samples.value=c,E.weights.value=r,E.latitudinal.value=h==="latitudinal",f&&(E.poleAxis.value=f);const{_lodMax:T}=this;E.dTheta.value=N,E.mipInt.value=T-i;const _=this._sizeLods[l],H=3*_*(l>T-$t?l-T+$t:0),U=4*(this._cubeSize-_);Dn(t,H,U,3*_,2*_),C.setRenderTarget(t),C.render(R,Di)}}function Yl(e){const n=[],t=[],i=[];let l=e;const s=e-$t+1+Sa.length;for(let h=0;h<s;h++){const f=Math.pow(2,l);t.push(f);let C=1/f;h>e-$t?C=Sa[h-e+$t-1]:h===0&&(C=0),i.push(C);const S=1/(f-2),b=-S,R=1+S,E=[b,b,R,b,R,R,b,b,R,R,b,R],x=6,N=6,P=3,c=2,r=1,I=new Float32Array(P*N*x),T=new Float32Array(c*N*x),_=new Float32Array(r*N*x);for(let U=0;U<x;U++){const y=U%3*2/3-1,B=U>2?0:-1,p=[y,B,0,y+2/3,B,0,y+2/3,B+1,0,y,B,0,y+2/3,B+1,0,y,B+1,0];I.set(p,P*N*U),T.set(E,c*N*U);const d=[U,U,U,U,U,U];_.set(d,r*N*U)}const H=new Vn;H.setAttribute("position",new nn(I,P)),H.setAttribute("uv",new nn(T,c)),H.setAttribute("faceIndex",new nn(_,r)),n.push(H),l>$t&&l--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Ta(e,n,t){const i=new It(e,n,t);return i.texture.mapping=jt,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dn(e,n,t,i,l){e.viewport.set(n,t,i,l),e.scissor.set(n,t,i,l)}function ql(e,n,t){const i=new Float32Array(Ft),l=new ke(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:Ft,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Fi(),fragmentShader:`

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
		`,blending:Pt,depthTest:!1,depthWrite:!1})}function xa(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fi(),fragmentShader:`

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
		`,blending:Pt,depthTest:!1,depthWrite:!1})}function Aa(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pt,depthTest:!1,depthWrite:!1})}function Fi(){return`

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
	`}function Kl(e){let n=new WeakMap,t=null;function i(f){if(f&&f.isTexture){const C=f.mapping,S=C===hn||C===mn,b=C===kt||C===wt;if(S||b){let R=n.get(f);const E=R!==void 0?R.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==E)return t===null&&(t=new Oi(e)),R=S?t.fromEquirectangular(f,R):t.fromCubemap(f,R),R.texture.pmremVersion=f.pmremVersion,n.set(f,R),R.texture;if(R!==void 0)return R.texture;{const x=f.image;return S&&x&&x.height>0||b&&x&&l(x)?(t===null&&(t=new Oi(e)),R=S?t.fromEquirectangular(f):t.fromCubemap(f),R.texture.pmremVersion=f.pmremVersion,n.set(f,R),f.addEventListener("dispose",s),R.texture):null}}}return f}function l(f){let C=0;const S=6;for(let b=0;b<S;b++)f[b]!==void 0&&C++;return C===S}function s(f){const C=f.target;C.removeEventListener("dispose",s);const S=n.get(C);S!==void 0&&(n.delete(C),S.dispose())}function h(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:h}}function $l(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let l;switch(i){case"WEBGL_depth_texture":l=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=e.getExtension(i)}return n[i]=l,l}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const l=t(i);return l===null&&Wt("THREE.WebGLRenderer: "+i+" extension not supported."),l}}}function Zl(e,n,t,i){const l={},s=new WeakMap;function h(R){const E=R.target;E.index!==null&&n.remove(E.index);for(const N in E.attributes)n.remove(E.attributes[N]);E.removeEventListener("dispose",h),delete l[E.id];const x=s.get(E);x&&(n.remove(x),s.delete(E)),i.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function f(R,E){return l[E.id]===!0||(E.addEventListener("dispose",h),l[E.id]=!0,t.memory.geometries++),E}function C(R){const E=R.attributes;for(const x in E)n.update(E[x],e.ARRAY_BUFFER)}function S(R){const E=[],x=R.index,N=R.attributes.position;let P=0;if(x!==null){const I=x.array;P=x.version;for(let T=0,_=I.length;T<_;T+=3){const H=I[T+0],U=I[T+1],y=I[T+2];E.push(H,U,U,y,y,H)}}else if(N!==void 0){const I=N.array;P=N.version;for(let T=0,_=I.length/3-1;T<_;T+=3){const H=T+0,U=T+1,y=T+2;E.push(H,U,U,y,y,H)}}else return;const c=new(Ja(E)?er:tr)(E,1);c.version=P;const r=s.get(R);r&&n.remove(r),s.set(R,c)}function b(R){const E=s.get(R);if(E){const x=R.index;x!==null&&E.version<x.version&&S(R)}else S(R);return s.get(R)}return{get:f,update:C,getWireframeAttribute:b}}function Ql(e,n,t){let i;function l(E){i=E}let s,h;function f(E){s=E.type,h=E.bytesPerElement}function C(E,x){e.drawElements(i,x,s,E*h),t.update(x,i,1)}function S(E,x,N){N!==0&&(e.drawElementsInstanced(i,x,s,E*h,N),t.update(x,i,N))}function b(E,x,N){if(N===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,s,E,0,N);let c=0;for(let r=0;r<N;r++)c+=x[r];t.update(c,i,1)}function R(E,x,N,P){if(N===0)return;const c=n.get("WEBGL_multi_draw");if(c===null)for(let r=0;r<E.length;r++)S(E[r]/h,x[r],P[r]);else{c.multiDrawElementsInstancedWEBGL(i,x,0,s,E,0,P,0,N);let r=0;for(let I=0;I<N;I++)r+=x[I]*P[I];t.update(r,i,1)}}this.setMode=l,this.setIndex=f,this.render=C,this.renderInstances=S,this.renderMultiDraw=b,this.renderMultiDrawInstances=R}function Jl(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,h,f){switch(t.calls++,h){case e.TRIANGLES:t.triangles+=f*(s/3);break;case e.LINES:t.lines+=f*(s/2);break;case e.LINE_STRIP:t.lines+=f*(s-1);break;case e.LINE_LOOP:t.lines+=f*s;break;case e.POINTS:t.points+=f*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:l,update:i}}function jl(e,n,t){const i=new WeakMap,l=new lt;function s(h,f,C){const S=h.morphTargetInfluences,b=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,R=b!==void 0?b.length:0;let E=i.get(f);if(E===void 0||E.count!==R){let p=function(){y.dispose(),i.delete(f),f.removeEventListener("dispose",p)};E!==void 0&&E.texture.dispose();const x=f.morphAttributes.position!==void 0,N=f.morphAttributes.normal!==void 0,P=f.morphAttributes.color!==void 0,c=f.morphAttributes.position||[],r=f.morphAttributes.normal||[],I=f.morphAttributes.color||[];let T=0;x===!0&&(T=1),N===!0&&(T=2),P===!0&&(T=3);let _=f.attributes.position.count*T,H=1;_>n.maxTextureSize&&(H=Math.ceil(_/n.maxTextureSize),_=n.maxTextureSize);const U=new Float32Array(_*H*4*R),y=new kn(U,_,H,R);y.type=bt,y.needsUpdate=!0;const B=T*4;for(let d=0;d<R;d++){const A=c[d],q=r[d],V=I[d],Y=_*H*4*d;for(let Q=0;Q<A.count;Q++){const W=Q*B;x===!0&&(l.fromBufferAttribute(A,Q),U[Y+W+0]=l.x,U[Y+W+1]=l.y,U[Y+W+2]=l.z,U[Y+W+3]=0),N===!0&&(l.fromBufferAttribute(q,Q),U[Y+W+4]=l.x,U[Y+W+5]=l.y,U[Y+W+6]=l.z,U[Y+W+7]=0),P===!0&&(l.fromBufferAttribute(V,Q),U[Y+W+8]=l.x,U[Y+W+9]=l.y,U[Y+W+10]=l.z,U[Y+W+11]=V.itemSize===4?l.w:1)}}E={count:R,texture:y,size:new st(_,H)},i.set(f,E),f.addEventListener("dispose",p)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)C.getUniforms().setValue(e,"morphTexture",h.morphTexture,t);else{let x=0;for(let P=0;P<S.length;P++)x+=S[P];const N=f.morphTargetsRelative?1:1-x;C.getUniforms().setValue(e,"morphTargetBaseInfluence",N),C.getUniforms().setValue(e,"morphTargetInfluences",S)}C.getUniforms().setValue(e,"morphTargetsTexture",E.texture,t),C.getUniforms().setValue(e,"morphTargetsTextureSize",E.size)}return{update:s}}function ec(e,n,t,i){let l=new WeakMap;function s(C){const S=i.render.frame,b=C.geometry,R=n.get(C,b);if(l.get(R)!==S&&(n.update(R),l.set(R,S)),C.isInstancedMesh&&(C.hasEventListener("dispose",f)===!1&&C.addEventListener("dispose",f),l.get(C)!==S&&(t.update(C.instanceMatrix,e.ARRAY_BUFFER),C.instanceColor!==null&&t.update(C.instanceColor,e.ARRAY_BUFFER),l.set(C,S))),C.isSkinnedMesh){const E=C.skeleton;l.get(E)!==S&&(E.update(),l.set(E,S))}return R}function h(){l=new WeakMap}function f(C){const S=C.target;S.removeEventListener("dispose",f),t.remove(S.instanceMatrix),S.instanceColor!==null&&t.remove(S.instanceColor)}return{update:s,dispose:h}}const Ra=new zn,Ca=new Xn(1,1),ba=new kn,Pa=new nr,La=new ir,Ua=[],Da=[],wa=new Float32Array(16),Ia=new Float32Array(9),ya=new Float32Array(4);function Qt(e,n,t){const i=e[0];if(i<=0||i>0)return e;const l=n*t;let s=Ua[l];if(s===void 0&&(s=new Float32Array(l),Ua[l]=s),n!==0){i.toArray(s,0);for(let h=1,f=0;h!==n;++h)f+=t,e[h].toArray(s,f)}return s}function it(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function rt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function wn(e,n){let t=Da[n];t===void 0&&(t=new Int32Array(n),Da[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function tc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function nc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(it(t,n))return;e.uniform2fv(this.addr,n),rt(t,n)}}function ic(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(it(t,n))return;e.uniform3fv(this.addr,n),rt(t,n)}}function rc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(it(t,n))return;e.uniform4fv(this.addr,n),rt(t,n)}}function ac(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(it(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),rt(t,n)}else{if(it(t,i))return;ya.set(i),e.uniformMatrix2fv(this.addr,!1,ya),rt(t,i)}}function oc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(it(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),rt(t,n)}else{if(it(t,i))return;Ia.set(i),e.uniformMatrix3fv(this.addr,!1,Ia),rt(t,i)}}function sc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(it(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),rt(t,n)}else{if(it(t,i))return;wa.set(i),e.uniformMatrix4fv(this.addr,!1,wa),rt(t,i)}}function lc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function cc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(it(t,n))return;e.uniform2iv(this.addr,n),rt(t,n)}}function fc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(it(t,n))return;e.uniform3iv(this.addr,n),rt(t,n)}}function dc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(it(t,n))return;e.uniform4iv(this.addr,n),rt(t,n)}}function uc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function pc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(it(t,n))return;e.uniform2uiv(this.addr,n),rt(t,n)}}function hc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(it(t,n))return;e.uniform3uiv(this.addr,n),rt(t,n)}}function mc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(it(t,n))return;e.uniform4uiv(this.addr,n),rt(t,n)}}function _c(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_2D_SHADOW?(Ca.compareFunction=Wn,s=Ca):s=Ra,t.setTexture2D(n||s,l)}function gc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture3D(n||Pa,l)}function vc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTextureCube(n||La,l)}function Sc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture2DArray(n||ba,l)}function Ec(e){switch(e){case 5126:return tc;case 35664:return nc;case 35665:return ic;case 35666:return rc;case 35674:return ac;case 35675:return oc;case 35676:return sc;case 5124:case 35670:return lc;case 35667:case 35671:return cc;case 35668:case 35672:return fc;case 35669:case 35673:return dc;case 5125:return uc;case 36294:return pc;case 36295:return hc;case 36296:return mc;case 35678:case 36198:case 36298:case 36306:case 35682:return _c;case 35679:case 36299:case 36307:return gc;case 35680:case 36300:case 36308:case 36293:return vc;case 36289:case 36303:case 36311:case 36292:return Sc}}function Mc(e,n){e.uniform1fv(this.addr,n)}function Tc(e,n){const t=Qt(n,this.size,2);e.uniform2fv(this.addr,t)}function xc(e,n){const t=Qt(n,this.size,3);e.uniform3fv(this.addr,t)}function Ac(e,n){const t=Qt(n,this.size,4);e.uniform4fv(this.addr,t)}function Rc(e,n){const t=Qt(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Cc(e,n){const t=Qt(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function bc(e,n){const t=Qt(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Pc(e,n){e.uniform1iv(this.addr,n)}function Lc(e,n){e.uniform2iv(this.addr,n)}function Uc(e,n){e.uniform3iv(this.addr,n)}function Dc(e,n){e.uniform4iv(this.addr,n)}function wc(e,n){e.uniform1uiv(this.addr,n)}function Ic(e,n){e.uniform2uiv(this.addr,n)}function yc(e,n){e.uniform3uiv(this.addr,n)}function Nc(e,n){e.uniform4uiv(this.addr,n)}function Oc(e,n,t){const i=this.cache,l=n.length,s=wn(t,l);it(i,s)||(e.uniform1iv(this.addr,s),rt(i,s));for(let h=0;h!==l;++h)t.setTexture2D(n[h]||Ra,s[h])}function Fc(e,n,t){const i=this.cache,l=n.length,s=wn(t,l);it(i,s)||(e.uniform1iv(this.addr,s),rt(i,s));for(let h=0;h!==l;++h)t.setTexture3D(n[h]||Pa,s[h])}function Bc(e,n,t){const i=this.cache,l=n.length,s=wn(t,l);it(i,s)||(e.uniform1iv(this.addr,s),rt(i,s));for(let h=0;h!==l;++h)t.setTextureCube(n[h]||La,s[h])}function Gc(e,n,t){const i=this.cache,l=n.length,s=wn(t,l);it(i,s)||(e.uniform1iv(this.addr,s),rt(i,s));for(let h=0;h!==l;++h)t.setTexture2DArray(n[h]||ba,s[h])}function Hc(e){switch(e){case 5126:return Mc;case 35664:return Tc;case 35665:return xc;case 35666:return Ac;case 35674:return Rc;case 35675:return Cc;case 35676:return bc;case 5124:case 35670:return Pc;case 35667:case 35671:return Lc;case 35668:case 35672:return Uc;case 35669:case 35673:return Dc;case 5125:return wc;case 36294:return Ic;case 36295:return yc;case 36296:return Nc;case 35678:case 36198:case 36298:case 36306:case 35682:return Oc;case 35679:case 36299:case 36307:return Fc;case 35680:case 36300:case 36308:case 36293:return Bc;case 36289:case 36303:case 36311:case 36292:return Gc}}class Vc{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ec(t.type)}}class kc{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hc(t.type)}}class Wc{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const l=this.seq;for(let s=0,h=l.length;s!==h;++s){const f=l[s];f.setValue(n,t[f.id],i)}}}const Bi=/(\w+)(\])?(\[|\.)?/g;function Na(e,n){e.seq.push(n),e.map[n.id]=n}function zc(e,n,t){const i=e.name,l=i.length;for(Bi.lastIndex=0;;){const s=Bi.exec(i),h=Bi.lastIndex;let f=s[1];const C=s[2]==="]",S=s[3];if(C&&(f=f|0),S===void 0||S==="["&&h+2===l){Na(t,S===void 0?new Vc(f,e,n):new kc(f,e,n));break}else{let R=t.map[f];R===void 0&&(R=new Wc(f),Na(t,R)),t=R}}}class In{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){const s=n.getActiveUniform(t,l),h=n.getUniformLocation(t,s.name);zc(s,h,this)}}setValue(n,t,i,l){const s=this.map[t];s!==void 0&&s.setValue(n,i,l)}setOptional(n,t,i){const l=t[i];l!==void 0&&this.setValue(n,i,l)}static upload(n,t,i,l){for(let s=0,h=t.length;s!==h;++s){const f=t[s],C=i[f.id];C.needsUpdate!==!1&&f.setValue(n,C.value,l)}}static seqWithValue(n,t){const i=[];for(let l=0,s=n.length;l!==s;++l){const h=n[l];h.id in t&&i.push(h)}return i}}function Oa(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Xc=37297;let Yc=0;function qc(e,n){const t=e.split(`
`),i=[],l=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let h=l;h<s;h++){const f=h+1;i.push(`${f===n?">":" "} ${f}: ${t[h]}`)}return i.join(`
`)}const Fa=new Ve;function Kc(e){tt._getMatrix(Fa,tt.workingColorSpace,e);const n=`mat3( ${Fa.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(e)){case Kn:return[n,"LinearTransferOETF"];case qe:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ba(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),l=e.getShaderInfoLog(n).trim();if(i&&l==="")return"";const s=/ERROR: 0:(\d+)/.exec(l);if(s){const h=parseInt(s[1]);return t.toUpperCase()+`

`+l+`

`+qc(e.getShaderSource(n),h)}else return l}function $c(e,n){const t=Kc(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zc(e,n){let t;switch(n){case fr:t="Linear";break;case cr:t="Reinhard";break;case lr:t="Cineon";break;case sr:t="ACESFilmic";break;case or:t="AgX";break;case ar:t="Neutral";break;case rr:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yn=new ke;function Qc(){tt.getLuminanceCoefficients(yn);const e=yn.x.toFixed(4),n=yn.y.toFixed(4),t=yn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jc(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dn).join(`
`)}function jc(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function ef(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let l=0;l<i;l++){const s=e.getActiveAttrib(n,l),h=s.name;let f=1;s.type===e.FLOAT_MAT2&&(f=2),s.type===e.FLOAT_MAT3&&(f=3),s.type===e.FLOAT_MAT4&&(f=4),t[h]={type:s.type,location:e.getAttribLocation(n,h),locationSize:f}}return t}function dn(e){return e!==""}function Ga(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Ha(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const tf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gi(e){return e.replace(tf,rf)}const nf=new Map;function rf(e,n){let t=Le[n];if(t===void 0){const i=nf.get(n);if(i!==void 0)t=Le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Gi(t)}const af=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Va(e){return e.replace(af,of)}function of(e,n,t,i){let l="";for(let s=parseInt(n);s<parseInt(t);s++)l+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return l}function ka(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function sf(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===qn?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===dr?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Et&&(n="SHADOWMAP_TYPE_VSM"),n}function lf(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case kt:case wt:n="ENVMAP_TYPE_CUBE";break;case jt:n="ENVMAP_TYPE_CUBE_UV";break}return n}function cf(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case wt:n="ENVMAP_MODE_REFRACTION";break}return n}function ff(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case hr:n="ENVMAP_BLENDING_MULTIPLY";break;case pr:n="ENVMAP_BLENDING_MIX";break;case ur:n="ENVMAP_BLENDING_ADD";break}return n}function df(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function uf(e,n,t,i){const l=e.getContext(),s=t.defines;let h=t.vertexShader,f=t.fragmentShader;const C=sf(t),S=lf(t),b=cf(t),R=ff(t),E=df(t),x=Jc(t),N=jc(s),P=l.createProgram();let c,r,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,N].filter(dn).join(`
`),c.length>0&&(c+=`
`),r=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,N].filter(dn).join(`
`),r.length>0&&(r+=`
`)):(c=[ka(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,N,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+b:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+C:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dn).join(`
`),r=[ka(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,N,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+S:"",t.envMap?"#define "+b:"",t.envMap?"#define "+R:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+C:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==At?"#define TONE_MAPPING":"",t.toneMapping!==At?Le.tonemapping_pars_fragment:"",t.toneMapping!==At?Zc("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,$c("linearToOutputTexel",t.outputColorSpace),Qc(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dn).join(`
`)),h=Gi(h),h=Ga(h,t),h=Ha(h,t),f=Gi(f),f=Ga(f,t),f=Ha(f,t),h=Va(h),f=Va(f),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,c=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+c,r=["#define varying in",t.glslVersion===Yn?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+r);const T=I+c+h,_=I+r+f,H=Oa(l,l.VERTEX_SHADER,T),U=Oa(l,l.FRAGMENT_SHADER,_);l.attachShader(P,H),l.attachShader(P,U),t.index0AttributeName!==void 0?l.bindAttribLocation(P,0,t.index0AttributeName):t.morphTargets===!0&&l.bindAttribLocation(P,0,"position"),l.linkProgram(P);function y(A){if(e.debug.checkShaderErrors){const q=l.getProgramInfoLog(P).trim(),V=l.getShaderInfoLog(H).trim(),Y=l.getShaderInfoLog(U).trim();let Q=!0,W=!0;if(l.getProgramParameter(P,l.LINK_STATUS)===!1)if(Q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(l,P,H,U);else{const te=Ba(l,H,"vertex"),F=Ba(l,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(P,l.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+q+`
`+te+`
`+F)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(V===""||Y==="")&&(W=!1);W&&(A.diagnostics={runnable:Q,programLog:q,vertexShader:{log:V,prefix:c},fragmentShader:{log:Y,prefix:r}})}l.deleteShader(H),l.deleteShader(U),B=new In(l,P),p=ef(l,P)}let B;this.getUniforms=function(){return B===void 0&&y(this),B};let p;this.getAttributes=function(){return p===void 0&&y(this),p};let d=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return d===!1&&(d=l.getProgramParameter(P,Xc)),d},this.destroy=function(){i.releaseStatesOfProgram(this),l.deleteProgram(P),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yc++,this.cacheKey=n,this.usedTimes=1,this.program=P,this.vertexShader=H,this.fragmentShader=U,this}let pf=0;class hf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,l=this._getShaderStage(t),s=this._getShaderStage(i),h=this._getShaderCacheForMaterial(n);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(s)===!1&&(h.add(s),s.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new mf(n),t.set(n,i)),i}}class mf{constructor(n){this.id=pf++,this.code=n,this.usedTimes=0}}function _f(e,n,t,i,l,s,h){const f=new vr,C=new hf,S=new Set,b=[],R=l.logarithmicDepthBuffer,E=l.vertexTextures;let x=l.precision;const N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function P(p){return S.add(p),p===0?"uv":`uv${p}`}function c(p,d,A,q,V){const Y=q.fog,Q=V.geometry,W=p.isMeshStandardMaterial?q.environment:null,te=(p.isMeshStandardMaterial?t:n).get(p.envMap||W),F=te&&te.mapping===jt?te.image.height:null,ve=N[p.type];p.precision!==null&&(x=l.getMaxPrecision(p.precision),x!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",x,"instead."));const Te=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,De=Te!==void 0?Te.length:0;let We=0;Q.morphAttributes.position!==void 0&&(We=1),Q.morphAttributes.normal!==void 0&&(We=2),Q.morphAttributes.color!==void 0&&(We=3);let Je,k,J,_e;if(ve){const ze=vt[ve];Je=ze.vertexShader,k=ze.fragmentShader}else Je=p.vertexShader,k=p.fragmentShader,C.update(p),J=C.getVertexShaderID(p),_e=C.getFragmentShaderID(p);const ae=e.getRenderTarget(),xe=e.state.buffers.depth.getReversed(),be=V.isInstancedMesh===!0,we=V.isBatchedMesh===!0,Qe=!!p.map,Ge=!!p.matcap,et=!!te,m=!!p.aoMap,pt=!!p.lightMap,Ne=!!p.bumpMap,Oe=!!p.normalMap,Se=!!p.displacementMap,Ke=!!p.emissiveMap,Ee=!!p.metalnessMap,u=!!p.roughnessMap,a=p.anisotropy>0,L=p.clearcoat>0,z=p.dispersion>0,K=p.iridescence>0,G=p.sheen>0,ge=p.transmission>0,oe=a&&!!p.anisotropyMap,de=L&&!!p.clearcoatMap,He=L&&!!p.clearcoatNormalMap,Z=L&&!!p.clearcoatRoughnessMap,pe=K&&!!p.iridescenceMap,Me=K&&!!p.iridescenceThicknessMap,Re=G&&!!p.sheenColorMap,he=G&&!!p.sheenRoughnessMap,Fe=!!p.specularMap,Ue=!!p.specularColorMap,Ye=!!p.specularIntensityMap,v=ge&&!!p.transmissionMap,re=ge&&!!p.thicknessMap,O=!!p.gradientMap,X=!!p.alphaMap,le=p.alphaTest>0,se=!!p.alphaHash,Pe=!!p.extensions;let je=At;p.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(je=e.toneMapping);const at={shaderID:ve,shaderType:p.type,shaderName:p.name,vertexShader:Je,fragmentShader:k,defines:p.defines,customVertexShaderID:J,customFragmentShaderID:_e,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:x,batching:we,batchingColor:we&&V._colorsTexture!==null,instancing:be,instancingColor:be&&V.instanceColor!==null,instancingMorph:be&&V.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:ae===null?e.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:rn,alphaToCoverage:!!p.alphaToCoverage,map:Qe,matcap:Ge,envMap:et,envMapMode:et&&te.mapping,envMapCubeUVHeight:F,aoMap:m,lightMap:pt,bumpMap:Ne,normalMap:Oe,displacementMap:E&&Se,emissiveMap:Ke,normalMapObjectSpace:Oe&&p.normalMapType===mr,normalMapTangentSpace:Oe&&p.normalMapType===_r,metalnessMap:Ee,roughnessMap:u,anisotropy:a,anisotropyMap:oe,clearcoat:L,clearcoatMap:de,clearcoatNormalMap:He,clearcoatRoughnessMap:Z,dispersion:z,iridescence:K,iridescenceMap:pe,iridescenceThicknessMap:Me,sheen:G,sheenColorMap:Re,sheenRoughnessMap:he,specularMap:Fe,specularColorMap:Ue,specularIntensityMap:Ye,transmission:ge,transmissionMap:v,thicknessMap:re,gradientMap:O,opaque:p.transparent===!1&&p.blending===an&&p.alphaToCoverage===!1,alphaMap:X,alphaTest:le,alphaHash:se,combine:p.combine,mapUv:Qe&&P(p.map.channel),aoMapUv:m&&P(p.aoMap.channel),lightMapUv:pt&&P(p.lightMap.channel),bumpMapUv:Ne&&P(p.bumpMap.channel),normalMapUv:Oe&&P(p.normalMap.channel),displacementMapUv:Se&&P(p.displacementMap.channel),emissiveMapUv:Ke&&P(p.emissiveMap.channel),metalnessMapUv:Ee&&P(p.metalnessMap.channel),roughnessMapUv:u&&P(p.roughnessMap.channel),anisotropyMapUv:oe&&P(p.anisotropyMap.channel),clearcoatMapUv:de&&P(p.clearcoatMap.channel),clearcoatNormalMapUv:He&&P(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&P(p.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&P(p.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&P(p.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&P(p.sheenColorMap.channel),sheenRoughnessMapUv:he&&P(p.sheenRoughnessMap.channel),specularMapUv:Fe&&P(p.specularMap.channel),specularColorMapUv:Ue&&P(p.specularColorMap.channel),specularIntensityMapUv:Ye&&P(p.specularIntensityMap.channel),transmissionMapUv:v&&P(p.transmissionMap.channel),thicknessMapUv:re&&P(p.thicknessMap.channel),alphaMapUv:X&&P(p.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Oe||a),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Q.attributes.uv&&(Qe||X),fog:!!Y,useFog:p.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:R,reverseDepthBuffer:xe,skinning:V.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:We,numDirLights:d.directional.length,numPointLights:d.point.length,numSpotLights:d.spot.length,numSpotLightMaps:d.spotLightMap.length,numRectAreaLights:d.rectArea.length,numHemiLights:d.hemi.length,numDirLightShadows:d.directionalShadowMap.length,numPointLightShadows:d.pointShadowMap.length,numSpotLightShadows:d.spotShadowMap.length,numSpotLightShadowsWithMaps:d.numSpotLightShadowsWithMaps,numLightProbes:d.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:Qe&&p.map.isVideoTexture===!0&&tt.getTransfer(p.map.colorSpace)===qe,decodeVideoTextureEmissive:Ke&&p.emissiveMap.isVideoTexture===!0&&tt.getTransfer(p.emissiveMap.colorSpace)===qe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Mt,flipSided:p.side===ut,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Pe&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&p.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return at.vertexUv1s=S.has(1),at.vertexUv2s=S.has(2),at.vertexUv3s=S.has(3),S.clear(),at}function r(p){const d=[];if(p.shaderID?d.push(p.shaderID):(d.push(p.customVertexShaderID),d.push(p.customFragmentShaderID)),p.defines!==void 0)for(const A in p.defines)d.push(A),d.push(p.defines[A]);return p.isRawShaderMaterial===!1&&(I(d,p),T(d,p),d.push(e.outputColorSpace)),d.push(p.customProgramCacheKey),d.join()}function I(p,d){p.push(d.precision),p.push(d.outputColorSpace),p.push(d.envMapMode),p.push(d.envMapCubeUVHeight),p.push(d.mapUv),p.push(d.alphaMapUv),p.push(d.lightMapUv),p.push(d.aoMapUv),p.push(d.bumpMapUv),p.push(d.normalMapUv),p.push(d.displacementMapUv),p.push(d.emissiveMapUv),p.push(d.metalnessMapUv),p.push(d.roughnessMapUv),p.push(d.anisotropyMapUv),p.push(d.clearcoatMapUv),p.push(d.clearcoatNormalMapUv),p.push(d.clearcoatRoughnessMapUv),p.push(d.iridescenceMapUv),p.push(d.iridescenceThicknessMapUv),p.push(d.sheenColorMapUv),p.push(d.sheenRoughnessMapUv),p.push(d.specularMapUv),p.push(d.specularColorMapUv),p.push(d.specularIntensityMapUv),p.push(d.transmissionMapUv),p.push(d.thicknessMapUv),p.push(d.combine),p.push(d.fogExp2),p.push(d.sizeAttenuation),p.push(d.morphTargetsCount),p.push(d.morphAttributeCount),p.push(d.numDirLights),p.push(d.numPointLights),p.push(d.numSpotLights),p.push(d.numSpotLightMaps),p.push(d.numHemiLights),p.push(d.numRectAreaLights),p.push(d.numDirLightShadows),p.push(d.numPointLightShadows),p.push(d.numSpotLightShadows),p.push(d.numSpotLightShadowsWithMaps),p.push(d.numLightProbes),p.push(d.shadowMapType),p.push(d.toneMapping),p.push(d.numClippingPlanes),p.push(d.numClipIntersection),p.push(d.depthPacking)}function T(p,d){f.disableAll(),d.supportsVertexTextures&&f.enable(0),d.instancing&&f.enable(1),d.instancingColor&&f.enable(2),d.instancingMorph&&f.enable(3),d.matcap&&f.enable(4),d.envMap&&f.enable(5),d.normalMapObjectSpace&&f.enable(6),d.normalMapTangentSpace&&f.enable(7),d.clearcoat&&f.enable(8),d.iridescence&&f.enable(9),d.alphaTest&&f.enable(10),d.vertexColors&&f.enable(11),d.vertexAlphas&&f.enable(12),d.vertexUv1s&&f.enable(13),d.vertexUv2s&&f.enable(14),d.vertexUv3s&&f.enable(15),d.vertexTangents&&f.enable(16),d.anisotropy&&f.enable(17),d.alphaHash&&f.enable(18),d.batching&&f.enable(19),d.dispersion&&f.enable(20),d.batchingColor&&f.enable(21),p.push(f.mask),f.disableAll(),d.fog&&f.enable(0),d.useFog&&f.enable(1),d.flatShading&&f.enable(2),d.logarithmicDepthBuffer&&f.enable(3),d.reverseDepthBuffer&&f.enable(4),d.skinning&&f.enable(5),d.morphTargets&&f.enable(6),d.morphNormals&&f.enable(7),d.morphColors&&f.enable(8),d.premultipliedAlpha&&f.enable(9),d.shadowMapEnabled&&f.enable(10),d.doubleSided&&f.enable(11),d.flipSided&&f.enable(12),d.useDepthPacking&&f.enable(13),d.dithering&&f.enable(14),d.transmission&&f.enable(15),d.sheen&&f.enable(16),d.opaque&&f.enable(17),d.pointsUvs&&f.enable(18),d.decodeVideoTexture&&f.enable(19),d.decodeVideoTextureEmissive&&f.enable(20),d.alphaToCoverage&&f.enable(21),p.push(f.mask)}function _(p){const d=N[p.type];let A;if(d){const q=vt[d];A=gr.clone(q.uniforms)}else A=p.uniforms;return A}function H(p,d){let A;for(let q=0,V=b.length;q<V;q++){const Y=b[q];if(Y.cacheKey===d){A=Y,++A.usedTimes;break}}return A===void 0&&(A=new uf(e,d,p,s),b.push(A)),A}function U(p){if(--p.usedTimes===0){const d=b.indexOf(p);b[d]=b[b.length-1],b.pop(),p.destroy()}}function y(p){C.remove(p)}function B(){C.dispose()}return{getParameters:c,getProgramCacheKey:r,getUniforms:_,acquireProgram:H,releaseProgram:U,releaseShaderCache:y,programs:b,dispose:B}}function gf(){let e=new WeakMap;function n(h){return e.has(h)}function t(h){let f=e.get(h);return f===void 0&&(f={},e.set(h,f)),f}function i(h){e.delete(h)}function l(h,f,C){e.get(h)[f]=C}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:l,dispose:s}}function vf(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function Wa(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function za(){const e=[];let n=0;const t=[],i=[],l=[];function s(){n=0,t.length=0,i.length=0,l.length=0}function h(R,E,x,N,P,c){let r=e[n];return r===void 0?(r={id:R.id,object:R,geometry:E,material:x,groupOrder:N,renderOrder:R.renderOrder,z:P,group:c},e[n]=r):(r.id=R.id,r.object=R,r.geometry=E,r.material=x,r.groupOrder=N,r.renderOrder=R.renderOrder,r.z=P,r.group=c),n++,r}function f(R,E,x,N,P,c){const r=h(R,E,x,N,P,c);x.transmission>0?i.push(r):x.transparent===!0?l.push(r):t.push(r)}function C(R,E,x,N,P,c){const r=h(R,E,x,N,P,c);x.transmission>0?i.unshift(r):x.transparent===!0?l.unshift(r):t.unshift(r)}function S(R,E){t.length>1&&t.sort(R||vf),i.length>1&&i.sort(E||Wa),l.length>1&&l.sort(E||Wa)}function b(){for(let R=n,E=e.length;R<E;R++){const x=e[R];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:l,init:s,push:f,unshift:C,finish:b,sort:S}}function Sf(){let e=new WeakMap;function n(i,l){const s=e.get(i);let h;return s===void 0?(h=new za,e.set(i,[h])):l>=s.length?(h=new za,s.push(h)):h=s[l],h}function t(){e=new WeakMap}return{get:n,dispose:t}}function Ef(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new ke,color:new $e};break;case"SpotLight":t={position:new ke,direction:new ke,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ke,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ke,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new ke,halfWidth:new ke,halfHeight:new ke};break}return e[n.id]=t,t}}}function Mf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Tf=0;function xf(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Af(e){const n=new Ef,t=Mf(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let S=0;S<9;S++)i.probe.push(new ke);const l=new ke,s=new Dt,h=new Dt;function f(S){let b=0,R=0,E=0;for(let p=0;p<9;p++)i.probe[p].set(0,0,0);let x=0,N=0,P=0,c=0,r=0,I=0,T=0,_=0,H=0,U=0,y=0;S.sort(xf);for(let p=0,d=S.length;p<d;p++){const A=S[p],q=A.color,V=A.intensity,Y=A.distance,Q=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)b+=q.r*V,R+=q.g*V,E+=q.b*V;else if(A.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(A.sh.coefficients[W],V);y++}else if(A.isDirectionalLight){const W=n.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const te=A.shadow,F=t.get(A);F.shadowIntensity=te.intensity,F.shadowBias=te.bias,F.shadowNormalBias=te.normalBias,F.shadowRadius=te.radius,F.shadowMapSize=te.mapSize,i.directionalShadow[x]=F,i.directionalShadowMap[x]=Q,i.directionalShadowMatrix[x]=A.shadow.matrix,I++}i.directional[x]=W,x++}else if(A.isSpotLight){const W=n.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(q).multiplyScalar(V),W.distance=Y,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,i.spot[P]=W;const te=A.shadow;if(A.map&&(i.spotLightMap[H]=A.map,H++,te.updateMatrices(A),A.castShadow&&U++),i.spotLightMatrix[P]=te.matrix,A.castShadow){const F=t.get(A);F.shadowIntensity=te.intensity,F.shadowBias=te.bias,F.shadowNormalBias=te.normalBias,F.shadowRadius=te.radius,F.shadowMapSize=te.mapSize,i.spotShadow[P]=F,i.spotShadowMap[P]=Q,_++}P++}else if(A.isRectAreaLight){const W=n.get(A);W.color.copy(q).multiplyScalar(V),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),i.rectArea[c]=W,c++}else if(A.isPointLight){const W=n.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){const te=A.shadow,F=t.get(A);F.shadowIntensity=te.intensity,F.shadowBias=te.bias,F.shadowNormalBias=te.normalBias,F.shadowRadius=te.radius,F.shadowMapSize=te.mapSize,F.shadowCameraNear=te.camera.near,F.shadowCameraFar=te.camera.far,i.pointShadow[N]=F,i.pointShadowMap[N]=Q,i.pointShadowMatrix[N]=A.shadow.matrix,T++}i.point[N]=W,N++}else if(A.isHemisphereLight){const W=n.get(A);W.skyColor.copy(A.color).multiplyScalar(V),W.groundColor.copy(A.groundColor).multiplyScalar(V),i.hemi[r]=W,r++}}c>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ee.LTC_FLOAT_1,i.rectAreaLTC2=ee.LTC_FLOAT_2):(i.rectAreaLTC1=ee.LTC_HALF_1,i.rectAreaLTC2=ee.LTC_HALF_2)),i.ambient[0]=b,i.ambient[1]=R,i.ambient[2]=E;const B=i.hash;(B.directionalLength!==x||B.pointLength!==N||B.spotLength!==P||B.rectAreaLength!==c||B.hemiLength!==r||B.numDirectionalShadows!==I||B.numPointShadows!==T||B.numSpotShadows!==_||B.numSpotMaps!==H||B.numLightProbes!==y)&&(i.directional.length=x,i.spot.length=P,i.rectArea.length=c,i.point.length=N,i.hemi.length=r,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=I,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=_+H-U,i.spotLightMap.length=H,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=y,B.directionalLength=x,B.pointLength=N,B.spotLength=P,B.rectAreaLength=c,B.hemiLength=r,B.numDirectionalShadows=I,B.numPointShadows=T,B.numSpotShadows=_,B.numSpotMaps=H,B.numLightProbes=y,i.version=Tf++)}function C(S,b){let R=0,E=0,x=0,N=0,P=0;const c=b.matrixWorldInverse;for(let r=0,I=S.length;r<I;r++){const T=S[r];if(T.isDirectionalLight){const _=i.directional[R];_.direction.setFromMatrixPosition(T.matrixWorld),l.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(l),_.direction.transformDirection(c),R++}else if(T.isSpotLight){const _=i.spot[x];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(c),_.direction.setFromMatrixPosition(T.matrixWorld),l.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(l),_.direction.transformDirection(c),x++}else if(T.isRectAreaLight){const _=i.rectArea[N];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(c),h.identity(),s.copy(T.matrixWorld),s.premultiply(c),h.extractRotation(s),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(h),_.halfHeight.applyMatrix4(h),N++}else if(T.isPointLight){const _=i.point[E];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(c),E++}else if(T.isHemisphereLight){const _=i.hemi[P];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(c),P++}}}return{setup:f,setupView:C,state:i}}function Xa(e){const n=new Af(e),t=[],i=[];function l(b){S.camera=b,t.length=0,i.length=0}function s(b){t.push(b)}function h(b){i.push(b)}function f(){n.setup(t)}function C(b){n.setupView(t,b)}const S={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:l,state:S,setupLights:f,setupLightsView:C,pushLight:s,pushShadow:h}}function Rf(e){let n=new WeakMap;function t(l,s=0){const h=n.get(l);let f;return h===void 0?(f=new Xa(e),n.set(l,[f])):s>=h.length?(f=new Xa(e),h.push(f)):f=h[s],f}function i(){n=new WeakMap}return{get:t,dispose:i}}const Cf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bf=`uniform sampler2D shadow_pass;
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
}`;function Pf(e,n,t){let i=new $n;const l=new st,s=new st,h=new lt,f=new Sr({depthPacking:Er}),C=new Mr,S={},b=t.maxTextureSize,R={[Vt]:ut,[ut]:Vt,[Mt]:Mt},E=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Cf,fragmentShader:bf}),x=E.clone();x.defines.HORIZONTAL_PASS=1;const N=new Vn;N.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const P=new xt(N,E),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qn;let r=this.type;this.render=function(U,y,B){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||U.length===0)return;const p=e.getRenderTarget(),d=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),q=e.state;q.setBlending(Pt),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const V=r!==Et&&this.type===Et,Y=r===Et&&this.type!==Et;for(let Q=0,W=U.length;Q<W;Q++){const te=U[Q],F=te.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;l.copy(F.mapSize);const ve=F.getFrameExtents();if(l.multiply(ve),s.copy(F.mapSize),(l.x>b||l.y>b)&&(l.x>b&&(s.x=Math.floor(b/ve.x),l.x=s.x*ve.x,F.mapSize.x=s.x),l.y>b&&(s.y=Math.floor(b/ve.y),l.y=s.y*ve.y,F.mapSize.y=s.y)),F.map===null||V===!0||Y===!0){const De=this.type!==Et?{minFilter:zt,magFilter:zt}:{};F.map!==null&&F.map.dispose(),F.map=new It(l.x,l.y,De),F.map.texture.name=te.name+".shadowMap",F.camera.updateProjectionMatrix()}e.setRenderTarget(F.map),e.clear();const Te=F.getViewportCount();for(let De=0;De<Te;De++){const We=F.getViewport(De);h.set(s.x*We.x,s.y*We.y,s.x*We.z,s.y*We.w),q.viewport(h),F.updateMatrices(te,De),i=F.getFrustum(),_(y,B,F.camera,te,this.type)}F.isPointLightShadow!==!0&&this.type===Et&&I(F,B),F.needsUpdate=!1}r=this.type,c.needsUpdate=!1,e.setRenderTarget(p,d,A)};function I(U,y){const B=n.update(P);E.defines.VSM_SAMPLES!==U.blurSamples&&(E.defines.VSM_SAMPLES=U.blurSamples,x.defines.VSM_SAMPLES=U.blurSamples,E.needsUpdate=!0,x.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new It(l.x,l.y)),E.uniforms.shadow_pass.value=U.map.texture,E.uniforms.resolution.value=U.mapSize,E.uniforms.radius.value=U.radius,e.setRenderTarget(U.mapPass),e.clear(),e.renderBufferDirect(y,null,B,E,P,null),x.uniforms.shadow_pass.value=U.mapPass.texture,x.uniforms.resolution.value=U.mapSize,x.uniforms.radius.value=U.radius,e.setRenderTarget(U.map),e.clear(),e.renderBufferDirect(y,null,B,x,P,null)}function T(U,y,B,p){let d=null;const A=B.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(A!==void 0)d=A;else if(d=B.isPointLight===!0?C:f,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){const q=d.uuid,V=y.uuid;let Y=S[q];Y===void 0&&(Y={},S[q]=Y);let Q=Y[V];Q===void 0&&(Q=d.clone(),Y[V]=Q,y.addEventListener("dispose",H)),d=Q}if(d.visible=y.visible,d.wireframe=y.wireframe,p===Et?d.side=y.shadowSide!==null?y.shadowSide:y.side:d.side=y.shadowSide!==null?y.shadowSide:R[y.side],d.alphaMap=y.alphaMap,d.alphaTest=y.alphaTest,d.map=y.map,d.clipShadows=y.clipShadows,d.clippingPlanes=y.clippingPlanes,d.clipIntersection=y.clipIntersection,d.displacementMap=y.displacementMap,d.displacementScale=y.displacementScale,d.displacementBias=y.displacementBias,d.wireframeLinewidth=y.wireframeLinewidth,d.linewidth=y.linewidth,B.isPointLight===!0&&d.isMeshDistanceMaterial===!0){const q=e.properties.get(d);q.light=B}return d}function _(U,y,B,p,d){if(U.visible===!1)return;if(U.layers.test(y.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&d===Et)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,U.matrixWorld);const V=n.update(U),Y=U.material;if(Array.isArray(Y)){const Q=V.groups;for(let W=0,te=Q.length;W<te;W++){const F=Q[W],ve=Y[F.materialIndex];if(ve&&ve.visible){const Te=T(U,ve,p,d);U.onBeforeShadow(e,U,y,B,V,Te,F),e.renderBufferDirect(B,null,V,Te,U,F),U.onAfterShadow(e,U,y,B,V,Te,F)}}}else if(Y.visible){const Q=T(U,Y,p,d);U.onBeforeShadow(e,U,y,B,V,Q,null),e.renderBufferDirect(B,null,V,Q,U,null),U.onAfterShadow(e,U,y,B,V,Q,null)}}const q=U.children;for(let V=0,Y=q.length;V<Y;V++)_(q[V],y,B,p,d)}function H(U){U.target.removeEventListener("dispose",H);for(const B in S){const p=S[B],d=U.target.uuid;d in p&&(p[d].dispose(),delete p[d])}}}const Lf={[Tn]:Mn,[En]:gn,[Sn]:_n,[on]:vn,[Mn]:Tn,[gn]:En,[_n]:Sn,[vn]:on};function Uf(e,n){function t(){let v=!1;const re=new lt;let O=null;const X=new lt(0,0,0,0);return{setMask:function(le){O!==le&&!v&&(e.colorMask(le,le,le,le),O=le)},setLocked:function(le){v=le},setClear:function(le,se,Pe,je,at){at===!0&&(le*=je,se*=je,Pe*=je),re.set(le,se,Pe,je),X.equals(re)===!1&&(e.clearColor(le,se,Pe,je),X.copy(re))},reset:function(){v=!1,O=null,X.set(-1,0,0,0)}}}function i(){let v=!1,re=!1,O=null,X=null,le=null;return{setReversed:function(se){if(re!==se){const Pe=n.get("EXT_clip_control");re?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);const je=le;le=null,this.setClear(je)}re=se},getReversed:function(){return re},setTest:function(se){se?ae(e.DEPTH_TEST):xe(e.DEPTH_TEST)},setMask:function(se){O!==se&&!v&&(e.depthMask(se),O=se)},setFunc:function(se){if(re&&(se=Lf[se]),X!==se){switch(se){case Tn:e.depthFunc(e.NEVER);break;case Mn:e.depthFunc(e.ALWAYS);break;case En:e.depthFunc(e.LESS);break;case on:e.depthFunc(e.LEQUAL);break;case Sn:e.depthFunc(e.EQUAL);break;case vn:e.depthFunc(e.GEQUAL);break;case gn:e.depthFunc(e.GREATER);break;case _n:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}X=se}},setLocked:function(se){v=se},setClear:function(se){le!==se&&(re&&(se=1-se),e.clearDepth(se),le=se)},reset:function(){v=!1,O=null,X=null,le=null,re=!1}}}function l(){let v=!1,re=null,O=null,X=null,le=null,se=null,Pe=null,je=null,at=null;return{setTest:function(ze){v||(ze?ae(e.STENCIL_TEST):xe(e.STENCIL_TEST))},setMask:function(ze){re!==ze&&!v&&(e.stencilMask(ze),re=ze)},setFunc:function(ze,_t,Tt){(O!==ze||X!==_t||le!==Tt)&&(e.stencilFunc(ze,_t,Tt),O=ze,X=_t,le=Tt)},setOp:function(ze,_t,Tt){(se!==ze||Pe!==_t||je!==Tt)&&(e.stencilOp(ze,_t,Tt),se=ze,Pe=_t,je=Tt)},setLocked:function(ze){v=ze},setClear:function(ze){at!==ze&&(e.clearStencil(ze),at=ze)},reset:function(){v=!1,re=null,O=null,X=null,le=null,se=null,Pe=null,je=null,at=null}}}const s=new t,h=new i,f=new l,C=new WeakMap,S=new WeakMap;let b={},R={},E=new WeakMap,x=[],N=null,P=!1,c=null,r=null,I=null,T=null,_=null,H=null,U=null,y=new $e(0,0,0),B=0,p=!1,d=null,A=null,q=null,V=null,Y=null;const Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,te=0;const F=e.getParameter(e.VERSION);F.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(F)[1]),W=te>=1):F.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),W=te>=2);let ve=null,Te={};const De=e.getParameter(e.SCISSOR_BOX),We=e.getParameter(e.VIEWPORT),Je=new lt().fromArray(De),k=new lt().fromArray(We);function J(v,re,O,X){const le=new Uint8Array(4),se=e.createTexture();e.bindTexture(v,se),e.texParameteri(v,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(v,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Pe=0;Pe<O;Pe++)v===e.TEXTURE_3D||v===e.TEXTURE_2D_ARRAY?e.texImage3D(re,0,e.RGBA,1,1,X,0,e.RGBA,e.UNSIGNED_BYTE,le):e.texImage2D(re+Pe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,le);return se}const _e={};_e[e.TEXTURE_2D]=J(e.TEXTURE_2D,e.TEXTURE_2D,1),_e[e.TEXTURE_CUBE_MAP]=J(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[e.TEXTURE_2D_ARRAY]=J(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),_e[e.TEXTURE_3D]=J(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),h.setClear(1),f.setClear(0),ae(e.DEPTH_TEST),h.setFunc(on),Ne(!1),Oe(jn),ae(e.CULL_FACE),m(Pt);function ae(v){b[v]!==!0&&(e.enable(v),b[v]=!0)}function xe(v){b[v]!==!1&&(e.disable(v),b[v]=!1)}function be(v,re){return R[v]!==re?(e.bindFramebuffer(v,re),R[v]=re,v===e.DRAW_FRAMEBUFFER&&(R[e.FRAMEBUFFER]=re),v===e.FRAMEBUFFER&&(R[e.DRAW_FRAMEBUFFER]=re),!0):!1}function we(v,re){let O=x,X=!1;if(v){O=E.get(re),O===void 0&&(O=[],E.set(re,O));const le=v.textures;if(O.length!==le.length||O[0]!==e.COLOR_ATTACHMENT0){for(let se=0,Pe=le.length;se<Pe;se++)O[se]=e.COLOR_ATTACHMENT0+se;O.length=le.length,X=!0}}else O[0]!==e.BACK&&(O[0]=e.BACK,X=!0);X&&e.drawBuffers(O)}function Qe(v){return N!==v?(e.useProgram(v),N=v,!0):!1}const Ge={[Xt]:e.FUNC_ADD,[Tr]:e.FUNC_SUBTRACT,[xr]:e.FUNC_REVERSE_SUBTRACT};Ge[kr]=e.MIN,Ge[Wr]=e.MAX;const et={[Ar]:e.ZERO,[Rr]:e.ONE,[Cr]:e.SRC_COLOR,[br]:e.SRC_ALPHA,[Pr]:e.SRC_ALPHA_SATURATE,[Lr]:e.DST_COLOR,[Ur]:e.DST_ALPHA,[Dr]:e.ONE_MINUS_SRC_COLOR,[wr]:e.ONE_MINUS_SRC_ALPHA,[Ir]:e.ONE_MINUS_DST_COLOR,[yr]:e.ONE_MINUS_DST_ALPHA,[Nr]:e.CONSTANT_COLOR,[Or]:e.ONE_MINUS_CONSTANT_COLOR,[Fr]:e.CONSTANT_ALPHA,[Br]:e.ONE_MINUS_CONSTANT_ALPHA};function m(v,re,O,X,le,se,Pe,je,at,ze){if(v===Pt){P===!0&&(xe(e.BLEND),P=!1);return}if(P===!1&&(ae(e.BLEND),P=!0),v!==Gr){if(v!==c||ze!==p){if((r!==Xt||_!==Xt)&&(e.blendEquation(e.FUNC_ADD),r=Xt,_=Xt),ze)switch(v){case an:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Jn:e.blendFunc(e.ONE,e.ONE);break;case Qn:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Zn:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}else switch(v){case an:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Jn:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Qn:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Zn:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}I=null,T=null,H=null,U=null,y.set(0,0,0),B=0,c=v,p=ze}return}le=le||re,se=se||O,Pe=Pe||X,(re!==r||le!==_)&&(e.blendEquationSeparate(Ge[re],Ge[le]),r=re,_=le),(O!==I||X!==T||se!==H||Pe!==U)&&(e.blendFuncSeparate(et[O],et[X],et[se],et[Pe]),I=O,T=X,H=se,U=Pe),(je.equals(y)===!1||at!==B)&&(e.blendColor(je.r,je.g,je.b,at),y.copy(je),B=at),c=v,p=!1}function pt(v,re){v.side===Mt?xe(e.CULL_FACE):ae(e.CULL_FACE);let O=v.side===ut;re&&(O=!O),Ne(O),v.blending===an&&v.transparent===!1?m(Pt):m(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),h.setFunc(v.depthFunc),h.setTest(v.depthTest),h.setMask(v.depthWrite),s.setMask(v.colorWrite);const X=v.stencilWrite;f.setTest(X),X&&(f.setMask(v.stencilWriteMask),f.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),f.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),Ke(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):xe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(v){d!==v&&(v?e.frontFace(e.CW):e.frontFace(e.CCW),d=v)}function Oe(v){v!==Hr?(ae(e.CULL_FACE),v!==A&&(v===jn?e.cullFace(e.BACK):v===Vr?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):xe(e.CULL_FACE),A=v}function Se(v){v!==q&&(W&&e.lineWidth(v),q=v)}function Ke(v,re,O){v?(ae(e.POLYGON_OFFSET_FILL),(V!==re||Y!==O)&&(e.polygonOffset(re,O),V=re,Y=O)):xe(e.POLYGON_OFFSET_FILL)}function Ee(v){v?ae(e.SCISSOR_TEST):xe(e.SCISSOR_TEST)}function u(v){v===void 0&&(v=e.TEXTURE0+Q-1),ve!==v&&(e.activeTexture(v),ve=v)}function a(v,re,O){O===void 0&&(ve===null?O=e.TEXTURE0+Q-1:O=ve);let X=Te[O];X===void 0&&(X={type:void 0,texture:void 0},Te[O]=X),(X.type!==v||X.texture!==re)&&(ve!==O&&(e.activeTexture(O),ve=O),e.bindTexture(v,re||_e[v]),X.type=v,X.texture=re)}function L(){const v=Te[ve];v!==void 0&&v.type!==void 0&&(e.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function z(){try{e.compressedTexImage2D.apply(e,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function K(){try{e.compressedTexImage3D.apply(e,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function G(){try{e.texSubImage2D.apply(e,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function ge(){try{e.texSubImage3D.apply(e,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function oe(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function de(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function He(){try{e.texStorage2D.apply(e,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Z(){try{e.texStorage3D.apply(e,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function pe(){try{e.texImage2D.apply(e,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Me(){try{e.texImage3D.apply(e,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Re(v){Je.equals(v)===!1&&(e.scissor(v.x,v.y,v.z,v.w),Je.copy(v))}function he(v){k.equals(v)===!1&&(e.viewport(v.x,v.y,v.z,v.w),k.copy(v))}function Fe(v,re){let O=S.get(re);O===void 0&&(O=new WeakMap,S.set(re,O));let X=O.get(v);X===void 0&&(X=e.getUniformBlockIndex(re,v.name),O.set(v,X))}function Ue(v,re){const X=S.get(re).get(v);C.get(re)!==X&&(e.uniformBlockBinding(re,X,v.__bindingPointIndex),C.set(re,X))}function Ye(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),h.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),b={},ve=null,Te={},R={},E=new WeakMap,x=[],N=null,P=!1,c=null,r=null,I=null,T=null,_=null,H=null,U=null,y=new $e(0,0,0),B=0,p=!1,d=null,A=null,q=null,V=null,Y=null,Je.set(0,0,e.canvas.width,e.canvas.height),k.set(0,0,e.canvas.width,e.canvas.height),s.reset(),h.reset(),f.reset()}return{buffers:{color:s,depth:h,stencil:f},enable:ae,disable:xe,bindFramebuffer:be,drawBuffers:we,useProgram:Qe,setBlending:m,setMaterial:pt,setFlipSided:Ne,setCullFace:Oe,setLineWidth:Se,setPolygonOffset:Ke,setScissorTest:Ee,activeTexture:u,bindTexture:a,unbindTexture:L,compressedTexImage2D:z,compressedTexImage3D:K,texImage2D:pe,texImage3D:Me,updateUBOMapping:Fe,uniformBlockBinding:Ue,texStorage2D:He,texStorage3D:Z,texSubImage2D:G,texSubImage3D:ge,compressedTexSubImage2D:oe,compressedTexSubImage3D:de,scissor:Re,viewport:he,reset:Ye}}function Df(e,n,t,i,l,s,h){const f=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,C=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),S=new st,b=new WeakMap;let R;const E=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function N(u,a){return x?new OffscreenCanvas(u,a):ja("canvas")}function P(u,a,L){let z=1;const K=Ee(u);if((K.width>L||K.height>L)&&(z=L/Math.max(K.width,K.height)),z<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){const G=Math.floor(z*K.width),ge=Math.floor(z*K.height);R===void 0&&(R=N(G,ge));const oe=a?N(G,ge):R;return oe.width=G,oe.height=ge,oe.getContext("2d").drawImage(u,0,0,G,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+G+"x"+ge+")."),oe}else return"data"in u&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),u;return u}function c(u){return u.generateMipmaps}function r(u){e.generateMipmap(u)}function I(u){return u.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?e.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(u,a,L,z,K=!1){if(u!==null){if(e[u]!==void 0)return e[u];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let G=a;if(a===e.RED&&(L===e.FLOAT&&(G=e.R32F),L===e.HALF_FLOAT&&(G=e.R16F),L===e.UNSIGNED_BYTE&&(G=e.R8)),a===e.RED_INTEGER&&(L===e.UNSIGNED_BYTE&&(G=e.R8UI),L===e.UNSIGNED_SHORT&&(G=e.R16UI),L===e.UNSIGNED_INT&&(G=e.R32UI),L===e.BYTE&&(G=e.R8I),L===e.SHORT&&(G=e.R16I),L===e.INT&&(G=e.R32I)),a===e.RG&&(L===e.FLOAT&&(G=e.RG32F),L===e.HALF_FLOAT&&(G=e.RG16F),L===e.UNSIGNED_BYTE&&(G=e.RG8)),a===e.RG_INTEGER&&(L===e.UNSIGNED_BYTE&&(G=e.RG8UI),L===e.UNSIGNED_SHORT&&(G=e.RG16UI),L===e.UNSIGNED_INT&&(G=e.RG32UI),L===e.BYTE&&(G=e.RG8I),L===e.SHORT&&(G=e.RG16I),L===e.INT&&(G=e.RG32I)),a===e.RGB_INTEGER&&(L===e.UNSIGNED_BYTE&&(G=e.RGB8UI),L===e.UNSIGNED_SHORT&&(G=e.RGB16UI),L===e.UNSIGNED_INT&&(G=e.RGB32UI),L===e.BYTE&&(G=e.RGB8I),L===e.SHORT&&(G=e.RGB16I),L===e.INT&&(G=e.RGB32I)),a===e.RGBA_INTEGER&&(L===e.UNSIGNED_BYTE&&(G=e.RGBA8UI),L===e.UNSIGNED_SHORT&&(G=e.RGBA16UI),L===e.UNSIGNED_INT&&(G=e.RGBA32UI),L===e.BYTE&&(G=e.RGBA8I),L===e.SHORT&&(G=e.RGBA16I),L===e.INT&&(G=e.RGBA32I)),a===e.RGB&&L===e.UNSIGNED_INT_5_9_9_9_REV&&(G=e.RGB9_E5),a===e.RGBA){const ge=K?Kn:tt.getTransfer(z);L===e.FLOAT&&(G=e.RGBA32F),L===e.HALF_FLOAT&&(G=e.RGBA16F),L===e.UNSIGNED_BYTE&&(G=ge===qe?e.SRGB8_ALPHA8:e.RGBA8),L===e.UNSIGNED_SHORT_4_4_4_4&&(G=e.RGBA4),L===e.UNSIGNED_SHORT_5_5_5_1&&(G=e.RGB5_A1)}return(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)&&n.get("EXT_color_buffer_float"),G}function _(u,a){let L;return u?a===null||a===qt||a===Kt?L=e.DEPTH24_STENCIL8:a===bt?L=e.DEPTH32F_STENCIL8:a===cn&&(L=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===qt||a===Kt?L=e.DEPTH_COMPONENT24:a===bt?L=e.DEPTH_COMPONENT32F:a===cn&&(L=e.DEPTH_COMPONENT16),L}function H(u,a){return c(u)===!0||u.isFramebufferTexture&&u.minFilter!==zt&&u.minFilter!==yt?Math.log2(Math.max(a.width,a.height))+1:u.mipmaps!==void 0&&u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?a.mipmaps.length:1}function U(u){const a=u.target;a.removeEventListener("dispose",U),B(a),a.isVideoTexture&&b.delete(a)}function y(u){const a=u.target;a.removeEventListener("dispose",y),d(a)}function B(u){const a=i.get(u);if(a.__webglInit===void 0)return;const L=u.source,z=E.get(L);if(z){const K=z[a.__cacheKey];K.usedTimes--,K.usedTimes===0&&p(u),Object.keys(z).length===0&&E.delete(L)}i.remove(u)}function p(u){const a=i.get(u);e.deleteTexture(a.__webglTexture);const L=u.source,z=E.get(L);delete z[a.__cacheKey],h.memory.textures--}function d(u){const a=i.get(u);if(u.depthTexture&&(u.depthTexture.dispose(),i.remove(u.depthTexture)),u.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(a.__webglFramebuffer[z]))for(let K=0;K<a.__webglFramebuffer[z].length;K++)e.deleteFramebuffer(a.__webglFramebuffer[z][K]);else e.deleteFramebuffer(a.__webglFramebuffer[z]);a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer[z])}else{if(Array.isArray(a.__webglFramebuffer))for(let z=0;z<a.__webglFramebuffer.length;z++)e.deleteFramebuffer(a.__webglFramebuffer[z]);else e.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&e.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let z=0;z<a.__webglColorRenderbuffer.length;z++)a.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(a.__webglColorRenderbuffer[z]);a.__webglDepthRenderbuffer&&e.deleteRenderbuffer(a.__webglDepthRenderbuffer)}const L=u.textures;for(let z=0,K=L.length;z<K;z++){const G=i.get(L[z]);G.__webglTexture&&(e.deleteTexture(G.__webglTexture),h.memory.textures--),i.remove(L[z])}i.remove(u)}let A=0;function q(){A=0}function V(){const u=A;return u>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+u+" texture units while this GPU supports only "+l.maxTextures),A+=1,u}function Y(u){const a=[];return a.push(u.wrapS),a.push(u.wrapT),a.push(u.wrapR||0),a.push(u.magFilter),a.push(u.minFilter),a.push(u.anisotropy),a.push(u.internalFormat),a.push(u.format),a.push(u.type),a.push(u.generateMipmaps),a.push(u.premultiplyAlpha),a.push(u.flipY),a.push(u.unpackAlignment),a.push(u.colorSpace),a.join()}function Q(u,a){const L=i.get(u);if(u.isVideoTexture&&Se(u),u.isRenderTargetTexture===!1&&u.version>0&&L.__version!==u.version){const z=u.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(L,u,a);return}}t.bindTexture(e.TEXTURE_2D,L.__webglTexture,e.TEXTURE0+a)}function W(u,a){const L=i.get(u);if(u.version>0&&L.__version!==u.version){k(L,u,a);return}t.bindTexture(e.TEXTURE_2D_ARRAY,L.__webglTexture,e.TEXTURE0+a)}function te(u,a){const L=i.get(u);if(u.version>0&&L.__version!==u.version){k(L,u,a);return}t.bindTexture(e.TEXTURE_3D,L.__webglTexture,e.TEXTURE0+a)}function F(u,a){const L=i.get(u);if(u.version>0&&L.__version!==u.version){J(L,u,a);return}t.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+a)}const ve={[zr]:e.REPEAT,[Xr]:e.CLAMP_TO_EDGE,[Yr]:e.MIRRORED_REPEAT},Te={[zt]:e.NEAREST,[qr]:e.NEAREST_MIPMAP_NEAREST,[sn]:e.NEAREST_MIPMAP_LINEAR,[yt]:e.LINEAR,[xn]:e.LINEAR_MIPMAP_NEAREST,[Yt]:e.LINEAR_MIPMAP_LINEAR},De={[Kr]:e.NEVER,[$r]:e.ALWAYS,[Zr]:e.LESS,[Wn]:e.LEQUAL,[Qr]:e.EQUAL,[Jr]:e.GEQUAL,[jr]:e.GREATER,[ea]:e.NOTEQUAL};function We(u,a){if(a.type===bt&&n.has("OES_texture_float_linear")===!1&&(a.magFilter===yt||a.magFilter===xn||a.magFilter===sn||a.magFilter===Yt||a.minFilter===yt||a.minFilter===xn||a.minFilter===sn||a.minFilter===Yt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(u,e.TEXTURE_WRAP_S,ve[a.wrapS]),e.texParameteri(u,e.TEXTURE_WRAP_T,ve[a.wrapT]),(u===e.TEXTURE_3D||u===e.TEXTURE_2D_ARRAY)&&e.texParameteri(u,e.TEXTURE_WRAP_R,ve[a.wrapR]),e.texParameteri(u,e.TEXTURE_MAG_FILTER,Te[a.magFilter]),e.texParameteri(u,e.TEXTURE_MIN_FILTER,Te[a.minFilter]),a.compareFunction&&(e.texParameteri(u,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(u,e.TEXTURE_COMPARE_FUNC,De[a.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===zt||a.minFilter!==sn&&a.minFilter!==Yt||a.type===bt&&n.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){const L=n.get("EXT_texture_filter_anisotropic");e.texParameterf(u,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function Je(u,a){let L=!1;u.__webglInit===void 0&&(u.__webglInit=!0,a.addEventListener("dispose",U));const z=a.source;let K=E.get(z);K===void 0&&(K={},E.set(z,K));const G=Y(a);if(G!==u.__cacheKey){K[G]===void 0&&(K[G]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,L=!0),K[G].usedTimes++;const ge=K[u.__cacheKey];ge!==void 0&&(K[u.__cacheKey].usedTimes--,ge.usedTimes===0&&p(a)),u.__cacheKey=G,u.__webglTexture=K[G].texture}return L}function k(u,a,L){let z=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(z=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(z=e.TEXTURE_3D);const K=Je(u,a),G=a.source;t.bindTexture(z,u.__webglTexture,e.TEXTURE0+L);const ge=i.get(G);if(G.version!==ge.__version||K===!0){t.activeTexture(e.TEXTURE0+L);const oe=tt.getPrimaries(tt.workingColorSpace),de=a.colorSpace===Nt?null:tt.getPrimaries(a.colorSpace),He=a.colorSpace===Nt||oe===de?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let Z=P(a.image,!1,l.maxTextureSize);Z=Ke(a,Z);const pe=s.convert(a.format,a.colorSpace),Me=s.convert(a.type);let Re=T(a.internalFormat,pe,Me,a.colorSpace,a.isVideoTexture);We(z,a);let he;const Fe=a.mipmaps,Ue=a.isVideoTexture!==!0,Ye=ge.__version===void 0||K===!0,v=G.dataReady,re=H(a,Z);if(a.isDepthTexture)Re=_(a.format===ln,a.type),Ye&&(Ue?t.texStorage2D(e.TEXTURE_2D,1,Re,Z.width,Z.height):t.texImage2D(e.TEXTURE_2D,0,Re,Z.width,Z.height,0,pe,Me,null));else if(a.isDataTexture)if(Fe.length>0){Ue&&Ye&&t.texStorage2D(e.TEXTURE_2D,re,Re,Fe[0].width,Fe[0].height);for(let O=0,X=Fe.length;O<X;O++)he=Fe[O],Ue?v&&t.texSubImage2D(e.TEXTURE_2D,O,0,0,he.width,he.height,pe,Me,he.data):t.texImage2D(e.TEXTURE_2D,O,Re,he.width,he.height,0,pe,Me,he.data);a.generateMipmaps=!1}else Ue?(Ye&&t.texStorage2D(e.TEXTURE_2D,re,Re,Z.width,Z.height),v&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,Z.width,Z.height,pe,Me,Z.data)):t.texImage2D(e.TEXTURE_2D,0,Re,Z.width,Z.height,0,pe,Me,Z.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){Ue&&Ye&&t.texStorage3D(e.TEXTURE_2D_ARRAY,re,Re,Fe[0].width,Fe[0].height,Z.depth);for(let O=0,X=Fe.length;O<X;O++)if(he=Fe[O],a.format!==St)if(pe!==null)if(Ue){if(v)if(a.layerUpdates.size>0){const le=ta(he.width,he.height,a.format,a.type);for(const se of a.layerUpdates){const Pe=he.data.subarray(se*le/he.data.BYTES_PER_ELEMENT,(se+1)*le/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,O,0,0,se,he.width,he.height,1,pe,Pe)}a.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,O,0,0,0,he.width,he.height,Z.depth,pe,he.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,O,Re,he.width,he.height,Z.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?v&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,O,0,0,0,he.width,he.height,Z.depth,pe,Me,he.data):t.texImage3D(e.TEXTURE_2D_ARRAY,O,Re,he.width,he.height,Z.depth,0,pe,Me,he.data)}else{Ue&&Ye&&t.texStorage2D(e.TEXTURE_2D,re,Re,Fe[0].width,Fe[0].height);for(let O=0,X=Fe.length;O<X;O++)he=Fe[O],a.format!==St?pe!==null?Ue?v&&t.compressedTexSubImage2D(e.TEXTURE_2D,O,0,0,he.width,he.height,pe,he.data):t.compressedTexImage2D(e.TEXTURE_2D,O,Re,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?v&&t.texSubImage2D(e.TEXTURE_2D,O,0,0,he.width,he.height,pe,Me,he.data):t.texImage2D(e.TEXTURE_2D,O,Re,he.width,he.height,0,pe,Me,he.data)}else if(a.isDataArrayTexture)if(Ue){if(Ye&&t.texStorage3D(e.TEXTURE_2D_ARRAY,re,Re,Z.width,Z.height,Z.depth),v)if(a.layerUpdates.size>0){const O=ta(Z.width,Z.height,a.format,a.type);for(const X of a.layerUpdates){const le=Z.data.subarray(X*O/Z.data.BYTES_PER_ELEMENT,(X+1)*O/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,X,Z.width,Z.height,1,pe,Me,le)}a.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,pe,Me,Z.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Re,Z.width,Z.height,Z.depth,0,pe,Me,Z.data);else if(a.isData3DTexture)Ue?(Ye&&t.texStorage3D(e.TEXTURE_3D,re,Re,Z.width,Z.height,Z.depth),v&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,pe,Me,Z.data)):t.texImage3D(e.TEXTURE_3D,0,Re,Z.width,Z.height,Z.depth,0,pe,Me,Z.data);else if(a.isFramebufferTexture){if(Ye)if(Ue)t.texStorage2D(e.TEXTURE_2D,re,Re,Z.width,Z.height);else{let O=Z.width,X=Z.height;for(let le=0;le<re;le++)t.texImage2D(e.TEXTURE_2D,le,Re,O,X,0,pe,Me,null),O>>=1,X>>=1}}else if(Fe.length>0){if(Ue&&Ye){const O=Ee(Fe[0]);t.texStorage2D(e.TEXTURE_2D,re,Re,O.width,O.height)}for(let O=0,X=Fe.length;O<X;O++)he=Fe[O],Ue?v&&t.texSubImage2D(e.TEXTURE_2D,O,0,0,pe,Me,he):t.texImage2D(e.TEXTURE_2D,O,Re,pe,Me,he);a.generateMipmaps=!1}else if(Ue){if(Ye){const O=Ee(Z);t.texStorage2D(e.TEXTURE_2D,re,Re,O.width,O.height)}v&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,pe,Me,Z)}else t.texImage2D(e.TEXTURE_2D,0,Re,pe,Me,Z);c(a)&&r(z),ge.__version=G.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function J(u,a,L){if(a.image.length!==6)return;const z=Je(u,a),K=a.source;t.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture,e.TEXTURE0+L);const G=i.get(K);if(K.version!==G.__version||z===!0){t.activeTexture(e.TEXTURE0+L);const ge=tt.getPrimaries(tt.workingColorSpace),oe=a.colorSpace===Nt?null:tt.getPrimaries(a.colorSpace),de=a.colorSpace===Nt||ge===oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const He=a.isCompressedTexture||a.image[0].isCompressedTexture,Z=a.image[0]&&a.image[0].isDataTexture,pe=[];for(let X=0;X<6;X++)!He&&!Z?pe[X]=P(a.image[X],!0,l.maxCubemapSize):pe[X]=Z?a.image[X].image:a.image[X],pe[X]=Ke(a,pe[X]);const Me=pe[0],Re=s.convert(a.format,a.colorSpace),he=s.convert(a.type),Fe=T(a.internalFormat,Re,he,a.colorSpace),Ue=a.isVideoTexture!==!0,Ye=G.__version===void 0||z===!0,v=K.dataReady;let re=H(a,Me);We(e.TEXTURE_CUBE_MAP,a);let O;if(He){Ue&&Ye&&t.texStorage2D(e.TEXTURE_CUBE_MAP,re,Fe,Me.width,Me.height);for(let X=0;X<6;X++){O=pe[X].mipmaps;for(let le=0;le<O.length;le++){const se=O[le];a.format!==St?Re!==null?Ue?v&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,le,0,0,se.width,se.height,Re,se.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,le,Fe,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?v&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,le,0,0,se.width,se.height,Re,he,se.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,le,Fe,se.width,se.height,0,Re,he,se.data)}}}else{if(O=a.mipmaps,Ue&&Ye){O.length>0&&re++;const X=Ee(pe[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,re,Fe,X.width,X.height)}for(let X=0;X<6;X++)if(Z){Ue?v&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,pe[X].width,pe[X].height,Re,he,pe[X].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Fe,pe[X].width,pe[X].height,0,Re,he,pe[X].data);for(let le=0;le<O.length;le++){const Pe=O[le].image[X].image;Ue?v&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,le+1,0,0,Pe.width,Pe.height,Re,he,Pe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,le+1,Fe,Pe.width,Pe.height,0,Re,he,Pe.data)}}else{Ue?v&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Re,he,pe[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Fe,Re,he,pe[X]);for(let le=0;le<O.length;le++){const se=O[le];Ue?v&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,le+1,0,0,Re,he,se.image[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,le+1,Fe,Re,he,se.image[X])}}}c(a)&&r(e.TEXTURE_CUBE_MAP),G.__version=K.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function _e(u,a,L,z,K,G){const ge=s.convert(L.format,L.colorSpace),oe=s.convert(L.type),de=T(L.internalFormat,ge,oe,L.colorSpace),He=i.get(a),Z=i.get(L);if(Z.__renderTarget=a,!He.__hasExternalTextures){const pe=Math.max(1,a.width>>G),Me=Math.max(1,a.height>>G);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?t.texImage3D(K,G,de,pe,Me,a.depth,0,ge,oe,null):t.texImage2D(K,G,de,pe,Me,0,ge,oe,null)}t.bindFramebuffer(e.FRAMEBUFFER,u),Oe(a)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,z,K,Z.__webglTexture,0,Ne(a)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,z,K,Z.__webglTexture,G),t.bindFramebuffer(e.FRAMEBUFFER,null)}function ae(u,a,L){if(e.bindRenderbuffer(e.RENDERBUFFER,u),a.depthBuffer){const z=a.depthTexture,K=z&&z.isDepthTexture?z.type:null,G=_(a.stencilBuffer,K),ge=a.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=Ne(a);Oe(a)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe,G,a.width,a.height):L?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe,G,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,G,a.width,a.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ge,e.RENDERBUFFER,u)}else{const z=a.textures;for(let K=0;K<z.length;K++){const G=z[K],ge=s.convert(G.format,G.colorSpace),oe=s.convert(G.type),de=T(G.internalFormat,ge,oe,G.colorSpace),He=Ne(a);L&&Oe(a)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,He,de,a.width,a.height):Oe(a)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,He,de,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,de,a.width,a.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(u,a){if(a&&a.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,u),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const z=i.get(a.depthTexture);z.__renderTarget=a,(!z.__webglTexture||a.depthTexture.image.width!==a.width||a.depthTexture.image.height!==a.height)&&(a.depthTexture.image.width=a.width,a.depthTexture.image.height=a.height,a.depthTexture.needsUpdate=!0),Q(a.depthTexture,0);const K=z.__webglTexture,G=Ne(a);if(a.depthTexture.format===An)Oe(a)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0);else if(a.depthTexture.format===ln)Oe(a)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function be(u){const a=i.get(u),L=u.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==u.depthTexture){const z=u.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),z){const K=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,z.removeEventListener("dispose",K)};z.addEventListener("dispose",K),a.__depthDisposeCallback=K}a.__boundDepthTexture=z}if(u.depthTexture&&!a.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");xe(a.__webglFramebuffer,u)}else if(L){a.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[z]),a.__webglDepthbuffer[z]===void 0)a.__webglDepthbuffer[z]=e.createRenderbuffer(),ae(a.__webglDepthbuffer[z],u,!1);else{const K=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,G=a.__webglDepthbuffer[z];e.bindRenderbuffer(e.RENDERBUFFER,G),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,G)}}else if(t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=e.createRenderbuffer(),ae(a.__webglDepthbuffer,u,!1);else{const z=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=a.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,K)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function we(u,a,L){const z=i.get(u);a!==void 0&&_e(z.__webglFramebuffer,u,u.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),L!==void 0&&be(u)}function Qe(u){const a=u.texture,L=i.get(u),z=i.get(a);u.addEventListener("dispose",y);const K=u.textures,G=u.isWebGLCubeRenderTarget===!0,ge=K.length>1;if(ge||(z.__webglTexture===void 0&&(z.__webglTexture=e.createTexture()),z.__version=a.version,h.memory.textures++),G){L.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(a.mipmaps&&a.mipmaps.length>0){L.__webglFramebuffer[oe]=[];for(let de=0;de<a.mipmaps.length;de++)L.__webglFramebuffer[oe][de]=e.createFramebuffer()}else L.__webglFramebuffer[oe]=e.createFramebuffer()}else{if(a.mipmaps&&a.mipmaps.length>0){L.__webglFramebuffer=[];for(let oe=0;oe<a.mipmaps.length;oe++)L.__webglFramebuffer[oe]=e.createFramebuffer()}else L.__webglFramebuffer=e.createFramebuffer();if(ge)for(let oe=0,de=K.length;oe<de;oe++){const He=i.get(K[oe]);He.__webglTexture===void 0&&(He.__webglTexture=e.createTexture(),h.memory.textures++)}if(u.samples>0&&Oe(u)===!1){L.__webglMultisampledFramebuffer=e.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let oe=0;oe<K.length;oe++){const de=K[oe];L.__webglColorRenderbuffer[oe]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,L.__webglColorRenderbuffer[oe]);const He=s.convert(de.format,de.colorSpace),Z=s.convert(de.type),pe=T(de.internalFormat,He,Z,de.colorSpace,u.isXRRenderTarget===!0),Me=Ne(u);e.renderbufferStorageMultisample(e.RENDERBUFFER,Me,pe,u.width,u.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,L.__webglColorRenderbuffer[oe])}e.bindRenderbuffer(e.RENDERBUFFER,null),u.depthBuffer&&(L.__webglDepthRenderbuffer=e.createRenderbuffer(),ae(L.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(G){t.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture),We(e.TEXTURE_CUBE_MAP,a);for(let oe=0;oe<6;oe++)if(a.mipmaps&&a.mipmaps.length>0)for(let de=0;de<a.mipmaps.length;de++)_e(L.__webglFramebuffer[oe][de],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,de);else _e(L.__webglFramebuffer[oe],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);c(a)&&r(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let oe=0,de=K.length;oe<de;oe++){const He=K[oe],Z=i.get(He);t.bindTexture(e.TEXTURE_2D,Z.__webglTexture),We(e.TEXTURE_2D,He),_e(L.__webglFramebuffer,u,He,e.COLOR_ATTACHMENT0+oe,e.TEXTURE_2D,0),c(He)&&r(e.TEXTURE_2D)}t.unbindTexture()}else{let oe=e.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(oe=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(oe,z.__webglTexture),We(oe,a),a.mipmaps&&a.mipmaps.length>0)for(let de=0;de<a.mipmaps.length;de++)_e(L.__webglFramebuffer[de],u,a,e.COLOR_ATTACHMENT0,oe,de);else _e(L.__webglFramebuffer,u,a,e.COLOR_ATTACHMENT0,oe,0);c(a)&&r(oe),t.unbindTexture()}u.depthBuffer&&be(u)}function Ge(u){const a=u.textures;for(let L=0,z=a.length;L<z;L++){const K=a[L];if(c(K)){const G=I(u),ge=i.get(K).__webglTexture;t.bindTexture(G,ge),r(G),t.unbindTexture()}}}const et=[],m=[];function pt(u){if(u.samples>0){if(Oe(u)===!1){const a=u.textures,L=u.width,z=u.height;let K=e.COLOR_BUFFER_BIT;const G=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=i.get(u),oe=a.length>1;if(oe)for(let de=0;de<a.length;de++)t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let de=0;de<a.length;de++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),oe){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);const He=i.get(a[de]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,He,0)}e.blitFramebuffer(0,0,L,z,0,0,L,z,K,e.NEAREST),C===!0&&(et.length=0,m.length=0,et.push(e.COLOR_ATTACHMENT0+de),u.depthBuffer&&u.resolveDepthBuffer===!1&&(et.push(G),m.push(G),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,m)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),oe)for(let de=0;de<a.length;de++){t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);const He=i.get(a[de]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,He,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.resolveDepthBuffer===!1&&C){const a=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[a])}}}function Ne(u){return Math.min(l.maxSamples,u.samples)}function Oe(u){const a=i.get(u);return u.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function Se(u){const a=h.render.frame;b.get(u)!==a&&(b.set(u,a),u.update())}function Ke(u,a){const L=u.colorSpace,z=u.format,K=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||L!==rn&&L!==Nt&&(tt.getTransfer(L)===qe?(z!==St||K!==Ct)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),a}function Ee(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(S.width=u.naturalWidth||u.width,S.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(S.width=u.displayWidth,S.height=u.displayHeight):(S.width=u.width,S.height=u.height),S}this.allocateTextureUnit=V,this.resetTextureUnits=q,this.setTexture2D=Q,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=F,this.rebindTextures=we,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Oe}function Ya(e,n){function t(i,l=Nt){let s;const h=tt.getTransfer(l);if(i===Ct)return e.UNSIGNED_BYTE;if(i===ei)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ti)return e.UNSIGNED_SHORT_5_5_5_1;if(i===na)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ia)return e.BYTE;if(i===ra)return e.SHORT;if(i===cn)return e.UNSIGNED_SHORT;if(i===Hn)return e.INT;if(i===qt)return e.UNSIGNED_INT;if(i===bt)return e.FLOAT;if(i===en)return e.HALF_FLOAT;if(i===aa)return e.ALPHA;if(i===oa)return e.RGB;if(i===St)return e.RGBA;if(i===sa)return e.LUMINANCE;if(i===la)return e.LUMINANCE_ALPHA;if(i===An)return e.DEPTH_COMPONENT;if(i===ln)return e.DEPTH_STENCIL;if(i===ca)return e.RED;if(i===ni)return e.RED_INTEGER;if(i===fa)return e.RG;if(i===ii)return e.RG_INTEGER;if(i===ri)return e.RGBA_INTEGER;if(i===Rn||i===Cn||i===bn||i===Pn)if(h===qe)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Rn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Rn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cn)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bn)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pn)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ai||i===oi||i===si||i===li)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ai)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oi)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===si)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===li)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ci||i===fi||i===di)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ci||i===fi)return h===qe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===di)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ui||i===pi||i===hi||i===mi||i===_i||i===gi||i===vi||i===Si||i===Ei||i===Mi||i===Ti||i===xi||i===Ai||i===Ri)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ui)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pi)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hi)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mi)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_i)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gi)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vi)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Si)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ei)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mi)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ti)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xi)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ai)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ri)return h===qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ln||i===Ci||i===bi)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===Ln)return h===qe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ci)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bi)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===da||i===Pi||i===Li||i===Ui)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ln)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pi)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Li)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ui)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kt?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const wf={type:"move"};class Hi{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ke,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ke),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ke,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ke),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const t=this._hand;if(t)for(const i of n.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,t,i){let l=null,s=null,h=null;const f=this._targetRay,C=this._grip,S=this._hand;if(n&&t.session.visibilityState!=="visible-blurred"){if(S&&n.hand){h=!0;for(const P of n.hand.values()){const c=t.getJointPose(P,i),r=this._getHandJoint(S,P);c!==null&&(r.matrix.fromArray(c.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,r.jointRadius=c.radius),r.visible=c!==null}const b=S.joints["index-finger-tip"],R=S.joints["thumb-tip"],E=b.position.distanceTo(R.position),x=.02,N=.005;S.inputState.pinching&&E>x+N?(S.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!S.inputState.pinching&&E<=x-N&&(S.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else C!==null&&n.gripSpace&&(s=t.getPose(n.gripSpace,i),s!==null&&(C.matrix.fromArray(s.transform.matrix),C.matrix.decompose(C.position,C.rotation,C.scale),C.matrixWorldNeedsUpdate=!0,s.linearVelocity?(C.hasLinearVelocity=!0,C.linearVelocity.copy(s.linearVelocity)):C.hasLinearVelocity=!1,s.angularVelocity?(C.hasAngularVelocity=!0,C.angularVelocity.copy(s.angularVelocity)):C.hasAngularVelocity=!1));f!==null&&(l=t.getPose(n.targetRaySpace,i),l===null&&s!==null&&(l=s),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(wf)))}return f!==null&&(f.visible=l!==null),C!==null&&(C.visible=s!==null),S!==null&&(S.visible=h!==null),this}_getHandJoint(n,t){if(n.joints[t.jointName]===void 0){const i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,n.joints[t.jointName]=i,n.add(i)}return n.joints[t.jointName]}}const If=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yf=`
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

}`;class Nf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t,i){if(this.texture===null){const l=new zn,s=n.properties.get(l);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=l}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Rt({vertexShader:If,fragmentShader:yf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Of extends ua{constructor(n,t){super();const i=this;let l=null,s=1,h=null,f="local-floor",C=1,S=null,b=null,R=null,E=null,x=null,N=null;const P=new Nf,c=t.getContextAttributes();let r=null,I=null;const T=[],_=[],H=new st;let U=null;const y=new tn;y.viewport=new lt;const B=new tn;B.viewport=new lt;const p=[y,B],d=new pa;let A=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let J=T[k];return J===void 0&&(J=new Hi,T[k]=J),J.getTargetRaySpace()},this.getControllerGrip=function(k){let J=T[k];return J===void 0&&(J=new Hi,T[k]=J),J.getGripSpace()},this.getHand=function(k){let J=T[k];return J===void 0&&(J=new Hi,T[k]=J),J.getHandSpace()};function V(k){const J=_.indexOf(k.inputSource);if(J===-1)return;const _e=T[J];_e!==void 0&&(_e.update(k.inputSource,k.frame,S||h),_e.dispatchEvent({type:k.type,data:k.inputSource}))}function Y(){l.removeEventListener("select",V),l.removeEventListener("selectstart",V),l.removeEventListener("selectend",V),l.removeEventListener("squeeze",V),l.removeEventListener("squeezestart",V),l.removeEventListener("squeezeend",V),l.removeEventListener("end",Y),l.removeEventListener("inputsourceschange",Q);for(let k=0;k<T.length;k++){const J=_[k];J!==null&&(_[k]=null,T[k].disconnect(J))}A=null,q=null,P.reset(),n.setRenderTarget(r),x=null,E=null,R=null,l=null,I=null,Je.stop(),i.isPresenting=!1,n.setPixelRatio(U),n.setSize(H.width,H.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){f=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return S||h},this.setReferenceSpace=function(k){S=k},this.getBaseLayer=function(){return E!==null?E:x},this.getBinding=function(){return R},this.getFrame=function(){return N},this.getSession=function(){return l},this.setSession=async function(k){if(l=k,l!==null){if(r=n.getRenderTarget(),l.addEventListener("select",V),l.addEventListener("selectstart",V),l.addEventListener("selectend",V),l.addEventListener("squeeze",V),l.addEventListener("squeezestart",V),l.addEventListener("squeezeend",V),l.addEventListener("end",Y),l.addEventListener("inputsourceschange",Q),c.xrCompatible!==!0&&await t.makeXRCompatible(),U=n.getPixelRatio(),n.getSize(H),l.renderState.layers===void 0){const J={antialias:c.antialias,alpha:!0,depth:c.depth,stencil:c.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(l,t,J),l.updateRenderState({baseLayer:x}),n.setPixelRatio(1),n.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new It(x.framebufferWidth,x.framebufferHeight,{format:St,type:Ct,colorSpace:n.outputColorSpace,stencilBuffer:c.stencil})}else{let J=null,_e=null,ae=null;c.depth&&(ae=c.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=c.stencil?ln:An,_e=c.stencil?Kt:qt);const xe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};R=new XRWebGLBinding(l,t),E=R.createProjectionLayer(xe),l.updateRenderState({layers:[E]}),n.setPixelRatio(1),n.setSize(E.textureWidth,E.textureHeight,!1),I=new It(E.textureWidth,E.textureHeight,{format:St,type:Ct,depthTexture:new Xn(E.textureWidth,E.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:c.stencil,colorSpace:n.outputColorSpace,samples:c.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(C),S=null,h=await l.requestReferenceSpace(f),Je.setContext(l),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return P.getDepthTexture()};function Q(k){for(let J=0;J<k.removed.length;J++){const _e=k.removed[J],ae=_.indexOf(_e);ae>=0&&(_[ae]=null,T[ae].disconnect(_e))}for(let J=0;J<k.added.length;J++){const _e=k.added[J];let ae=_.indexOf(_e);if(ae===-1){for(let be=0;be<T.length;be++)if(be>=_.length){_.push(_e),ae=be;break}else if(_[be]===null){_[be]=_e,ae=be;break}if(ae===-1)break}const xe=T[ae];xe&&xe.connect(_e)}}const W=new ke,te=new ke;function F(k,J,_e){W.setFromMatrixPosition(J.matrixWorld),te.setFromMatrixPosition(_e.matrixWorld);const ae=W.distanceTo(te),xe=J.projectionMatrix.elements,be=_e.projectionMatrix.elements,we=xe[14]/(xe[10]-1),Qe=xe[14]/(xe[10]+1),Ge=(xe[9]+1)/xe[5],et=(xe[9]-1)/xe[5],m=(xe[8]-1)/xe[0],pt=(be[8]+1)/be[0],Ne=we*m,Oe=we*pt,Se=ae/(-m+pt),Ke=Se*-m;if(J.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ke),k.translateZ(Se),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),xe[10]===-1)k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Ee=we+Se,u=Qe+Se,a=Ne-Ke,L=Oe+(ae-Ke),z=Ge*Qe/u*Ee,K=et*Qe/u*Ee;k.projectionMatrix.makePerspective(a,L,z,K,Ee,u),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function ve(k,J){J===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(J.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(l===null)return;let J=k.near,_e=k.far;P.texture!==null&&(P.depthNear>0&&(J=P.depthNear),P.depthFar>0&&(_e=P.depthFar)),d.near=B.near=y.near=J,d.far=B.far=y.far=_e,(A!==d.near||q!==d.far)&&(l.updateRenderState({depthNear:d.near,depthFar:d.far}),A=d.near,q=d.far),y.layers.mask=k.layers.mask|2,B.layers.mask=k.layers.mask|4,d.layers.mask=y.layers.mask|B.layers.mask;const ae=k.parent,xe=d.cameras;ve(d,ae);for(let be=0;be<xe.length;be++)ve(xe[be],ae);xe.length===2?F(d,y,B):d.projectionMatrix.copy(y.projectionMatrix),Te(k,d,ae)};function Te(k,J,_e){_e===null?k.matrix.copy(J.matrixWorld):(k.matrix.copy(_e.matrixWorld),k.matrix.invert(),k.matrix.multiply(J.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=eo*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return d},this.getFoveation=function(){if(!(E===null&&x===null))return C},this.setFoveation=function(k){C=k,E!==null&&(E.fixedFoveation=k),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=k)},this.hasDepthSensing=function(){return P.texture!==null},this.getDepthSensingMesh=function(){return P.getMesh(d)};let De=null;function We(k,J){if(b=J.getViewerPose(S||h),N=J,b!==null){const _e=b.views;x!==null&&(n.setRenderTargetFramebuffer(I,x.framebuffer),n.setRenderTarget(I));let ae=!1;_e.length!==d.cameras.length&&(d.cameras.length=0,ae=!0);for(let be=0;be<_e.length;be++){const we=_e[be];let Qe=null;if(x!==null)Qe=x.getViewport(we);else{const et=R.getViewSubImage(E,we);Qe=et.viewport,be===0&&(n.setRenderTargetTextures(I,et.colorTexture,E.ignoreDepthValues?void 0:et.depthStencilTexture),n.setRenderTarget(I))}let Ge=p[be];Ge===void 0&&(Ge=new tn,Ge.layers.enable(be),Ge.viewport=new lt,p[be]=Ge),Ge.matrix.fromArray(we.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(we.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),be===0&&(d.matrix.copy(Ge.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale)),ae===!0&&d.cameras.push(Ge)}const xe=l.enabledFeatures;if(xe&&xe.includes("depth-sensing")){const be=R.getDepthInformation(_e[0]);be&&be.isValid&&be.texture&&P.init(n,be,l.renderState)}}for(let _e=0;_e<T.length;_e++){const ae=_[_e],xe=T[_e];ae!==null&&xe!==void 0&&xe.update(ae,J,S||h)}De&&De(k,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),N=null}const Je=new va;Je.setAnimationLoop(We),this.setAnimationLoop=function(k){De=k},this.dispose=function(){}}}const Gt=new Gn,Ff=new Dt;function Bf(e,n){function t(c,r){c.matrixAutoUpdate===!0&&c.updateMatrix(),r.value.copy(c.matrix)}function i(c,r){r.color.getRGB(c.fogColor.value,$i(e)),r.isFog?(c.fogNear.value=r.near,c.fogFar.value=r.far):r.isFogExp2&&(c.fogDensity.value=r.density)}function l(c,r,I,T,_){r.isMeshBasicMaterial||r.isMeshLambertMaterial?s(c,r):r.isMeshToonMaterial?(s(c,r),R(c,r)):r.isMeshPhongMaterial?(s(c,r),b(c,r)):r.isMeshStandardMaterial?(s(c,r),E(c,r),r.isMeshPhysicalMaterial&&x(c,r,_)):r.isMeshMatcapMaterial?(s(c,r),N(c,r)):r.isMeshDepthMaterial?s(c,r):r.isMeshDistanceMaterial?(s(c,r),P(c,r)):r.isMeshNormalMaterial?s(c,r):r.isLineBasicMaterial?(h(c,r),r.isLineDashedMaterial&&f(c,r)):r.isPointsMaterial?C(c,r,I,T):r.isSpriteMaterial?S(c,r):r.isShadowMaterial?(c.color.value.copy(r.color),c.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}function s(c,r){c.opacity.value=r.opacity,r.color&&c.diffuse.value.copy(r.color),r.emissive&&c.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(c.map.value=r.map,t(r.map,c.mapTransform)),r.alphaMap&&(c.alphaMap.value=r.alphaMap,t(r.alphaMap,c.alphaMapTransform)),r.bumpMap&&(c.bumpMap.value=r.bumpMap,t(r.bumpMap,c.bumpMapTransform),c.bumpScale.value=r.bumpScale,r.side===ut&&(c.bumpScale.value*=-1)),r.normalMap&&(c.normalMap.value=r.normalMap,t(r.normalMap,c.normalMapTransform),c.normalScale.value.copy(r.normalScale),r.side===ut&&c.normalScale.value.negate()),r.displacementMap&&(c.displacementMap.value=r.displacementMap,t(r.displacementMap,c.displacementMapTransform),c.displacementScale.value=r.displacementScale,c.displacementBias.value=r.displacementBias),r.emissiveMap&&(c.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,c.emissiveMapTransform)),r.specularMap&&(c.specularMap.value=r.specularMap,t(r.specularMap,c.specularMapTransform)),r.alphaTest>0&&(c.alphaTest.value=r.alphaTest);const I=n.get(r),T=I.envMap,_=I.envMapRotation;T&&(c.envMap.value=T,Gt.copy(_),Gt.x*=-1,Gt.y*=-1,Gt.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Gt.y*=-1,Gt.z*=-1),c.envMapRotation.value.setFromMatrix4(Ff.makeRotationFromEuler(Gt)),c.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,c.reflectivity.value=r.reflectivity,c.ior.value=r.ior,c.refractionRatio.value=r.refractionRatio),r.lightMap&&(c.lightMap.value=r.lightMap,c.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,c.lightMapTransform)),r.aoMap&&(c.aoMap.value=r.aoMap,c.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,c.aoMapTransform))}function h(c,r){c.diffuse.value.copy(r.color),c.opacity.value=r.opacity,r.map&&(c.map.value=r.map,t(r.map,c.mapTransform))}function f(c,r){c.dashSize.value=r.dashSize,c.totalSize.value=r.dashSize+r.gapSize,c.scale.value=r.scale}function C(c,r,I,T){c.diffuse.value.copy(r.color),c.opacity.value=r.opacity,c.size.value=r.size*I,c.scale.value=T*.5,r.map&&(c.map.value=r.map,t(r.map,c.uvTransform)),r.alphaMap&&(c.alphaMap.value=r.alphaMap,t(r.alphaMap,c.alphaMapTransform)),r.alphaTest>0&&(c.alphaTest.value=r.alphaTest)}function S(c,r){c.diffuse.value.copy(r.color),c.opacity.value=r.opacity,c.rotation.value=r.rotation,r.map&&(c.map.value=r.map,t(r.map,c.mapTransform)),r.alphaMap&&(c.alphaMap.value=r.alphaMap,t(r.alphaMap,c.alphaMapTransform)),r.alphaTest>0&&(c.alphaTest.value=r.alphaTest)}function b(c,r){c.specular.value.copy(r.specular),c.shininess.value=Math.max(r.shininess,1e-4)}function R(c,r){r.gradientMap&&(c.gradientMap.value=r.gradientMap)}function E(c,r){c.metalness.value=r.metalness,r.metalnessMap&&(c.metalnessMap.value=r.metalnessMap,t(r.metalnessMap,c.metalnessMapTransform)),c.roughness.value=r.roughness,r.roughnessMap&&(c.roughnessMap.value=r.roughnessMap,t(r.roughnessMap,c.roughnessMapTransform)),r.envMap&&(c.envMapIntensity.value=r.envMapIntensity)}function x(c,r,I){c.ior.value=r.ior,r.sheen>0&&(c.sheenColor.value.copy(r.sheenColor).multiplyScalar(r.sheen),c.sheenRoughness.value=r.sheenRoughness,r.sheenColorMap&&(c.sheenColorMap.value=r.sheenColorMap,t(r.sheenColorMap,c.sheenColorMapTransform)),r.sheenRoughnessMap&&(c.sheenRoughnessMap.value=r.sheenRoughnessMap,t(r.sheenRoughnessMap,c.sheenRoughnessMapTransform))),r.clearcoat>0&&(c.clearcoat.value=r.clearcoat,c.clearcoatRoughness.value=r.clearcoatRoughness,r.clearcoatMap&&(c.clearcoatMap.value=r.clearcoatMap,t(r.clearcoatMap,c.clearcoatMapTransform)),r.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=r.clearcoatRoughnessMap,t(r.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),r.clearcoatNormalMap&&(c.clearcoatNormalMap.value=r.clearcoatNormalMap,t(r.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(r.clearcoatNormalScale),r.side===ut&&c.clearcoatNormalScale.value.negate())),r.dispersion>0&&(c.dispersion.value=r.dispersion),r.iridescence>0&&(c.iridescence.value=r.iridescence,c.iridescenceIOR.value=r.iridescenceIOR,c.iridescenceThicknessMinimum.value=r.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=r.iridescenceThicknessRange[1],r.iridescenceMap&&(c.iridescenceMap.value=r.iridescenceMap,t(r.iridescenceMap,c.iridescenceMapTransform)),r.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=r.iridescenceThicknessMap,t(r.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),r.transmission>0&&(c.transmission.value=r.transmission,c.transmissionSamplerMap.value=I.texture,c.transmissionSamplerSize.value.set(I.width,I.height),r.transmissionMap&&(c.transmissionMap.value=r.transmissionMap,t(r.transmissionMap,c.transmissionMapTransform)),c.thickness.value=r.thickness,r.thicknessMap&&(c.thicknessMap.value=r.thicknessMap,t(r.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=r.attenuationDistance,c.attenuationColor.value.copy(r.attenuationColor)),r.anisotropy>0&&(c.anisotropyVector.value.set(r.anisotropy*Math.cos(r.anisotropyRotation),r.anisotropy*Math.sin(r.anisotropyRotation)),r.anisotropyMap&&(c.anisotropyMap.value=r.anisotropyMap,t(r.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=r.specularIntensity,c.specularColor.value.copy(r.specularColor),r.specularColorMap&&(c.specularColorMap.value=r.specularColorMap,t(r.specularColorMap,c.specularColorMapTransform)),r.specularIntensityMap&&(c.specularIntensityMap.value=r.specularIntensityMap,t(r.specularIntensityMap,c.specularIntensityMapTransform))}function N(c,r){r.matcap&&(c.matcap.value=r.matcap)}function P(c,r){const I=n.get(r).light;c.referencePosition.value.setFromMatrixPosition(I.matrixWorld),c.nearDistance.value=I.shadow.camera.near,c.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:l}}function Gf(e,n,t,i){let l={},s={},h=[];const f=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function C(I,T){const _=T.program;i.uniformBlockBinding(I,_)}function S(I,T){let _=l[I.id];_===void 0&&(N(I),_=b(I),l[I.id]=_,I.addEventListener("dispose",c));const H=T.program;i.updateUBOMapping(I,H);const U=n.render.frame;s[I.id]!==U&&(E(I),s[I.id]=U)}function b(I){const T=R();I.__bindingPointIndex=T;const _=e.createBuffer(),H=I.__size,U=I.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,H,U),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,T,_),_}function R(){for(let I=0;I<f;I++)if(h.indexOf(I)===-1)return h.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function E(I){const T=l[I.id],_=I.uniforms,H=I.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let U=0,y=_.length;U<y;U++){const B=Array.isArray(_[U])?_[U]:[_[U]];for(let p=0,d=B.length;p<d;p++){const A=B[p];if(x(A,U,p,H)===!0){const q=A.__offset,V=Array.isArray(A.value)?A.value:[A.value];let Y=0;for(let Q=0;Q<V.length;Q++){const W=V[Q],te=P(W);typeof W=="number"||typeof W=="boolean"?(A.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,q+Y,A.__data)):W.isMatrix3?(A.__data[0]=W.elements[0],A.__data[1]=W.elements[1],A.__data[2]=W.elements[2],A.__data[3]=0,A.__data[4]=W.elements[3],A.__data[5]=W.elements[4],A.__data[6]=W.elements[5],A.__data[7]=0,A.__data[8]=W.elements[6],A.__data[9]=W.elements[7],A.__data[10]=W.elements[8],A.__data[11]=0):(W.toArray(A.__data,Y),Y+=te.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,q,A.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(I,T,_,H){const U=I.value,y=T+"_"+_;if(H[y]===void 0)return typeof U=="number"||typeof U=="boolean"?H[y]=U:H[y]=U.clone(),!0;{const B=H[y];if(typeof U=="number"||typeof U=="boolean"){if(B!==U)return H[y]=U,!0}else if(B.equals(U)===!1)return B.copy(U),!0}return!1}function N(I){const T=I.uniforms;let _=0;const H=16;for(let y=0,B=T.length;y<B;y++){const p=Array.isArray(T[y])?T[y]:[T[y]];for(let d=0,A=p.length;d<A;d++){const q=p[d],V=Array.isArray(q.value)?q.value:[q.value];for(let Y=0,Q=V.length;Y<Q;Y++){const W=V[Y],te=P(W),F=_%H,ve=F%te.boundary,Te=F+ve;_+=ve,Te!==0&&H-Te<te.storage&&(_+=H-Te),q.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=_,_+=te.storage}}}const U=_%H;return U>0&&(_+=H-U),I.__size=_,I.__cache={},this}function P(I){const T={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(T.boundary=4,T.storage=4):I.isVector2?(T.boundary=8,T.storage=8):I.isVector3||I.isColor?(T.boundary=16,T.storage=12):I.isVector4?(T.boundary=16,T.storage=16):I.isMatrix3?(T.boundary=48,T.storage=48):I.isMatrix4?(T.boundary=64,T.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),T}function c(I){const T=I.target;T.removeEventListener("dispose",c);const _=h.indexOf(T.__bindingPointIndex);h.splice(_,1),e.deleteBuffer(l[T.id]),delete l[T.id],delete s[T.id]}function r(){for(const I in l)e.deleteBuffer(l[I]);h=[],l={},s={}}return{bind:C,update:S,dispose:r}}class Hf{constructor(n={}){const{canvas:t=ha(),context:i=null,depth:l=!0,stencil:s=!1,alpha:h=!1,antialias:f=!1,premultipliedAlpha:C=!0,preserveDrawingBuffer:S=!1,powerPreference:b="default",failIfMajorPerformanceCaveat:R=!1,reverseDepthBuffer:E=!1}=n;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=h;const N=new Uint32Array(4),P=new Int32Array(4);let c=null,r=null;const I=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!1,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ma,this.toneMapping=At,this.toneMappingExposure=1;const _=this;let H=!1,U=0,y=0,B=null,p=-1,d=null;const A=new lt,q=new lt;let V=null;const Y=new $e(0);let Q=0,W=t.width,te=t.height,F=1,ve=null,Te=null;const De=new lt(0,0,W,te),We=new lt(0,0,W,te);let Je=!1;const k=new $n;let J=!1,_e=!1;const ae=new Dt,xe=new Dt,be=new ke,we=new lt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function et(){return B===null?F:1}let m=i;function pt(o,g){return t.getContext(o,g)}try{const o={alpha:!0,depth:l,stencil:s,antialias:f,premultipliedAlpha:C,preserveDrawingBuffer:S,powerPreference:b,failIfMajorPerformanceCaveat:R};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_a}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",se,!1),m===null){const g="webgl2";if(m=pt(g,o),m===null)throw pt(g)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(o){throw console.error("THREE.WebGLRenderer: "+o.message),o}let Ne,Oe,Se,Ke,Ee,u,a,L,z,K,G,ge,oe,de,He,Z,pe,Me,Re,he,Fe,Ue,Ye,v;function re(){Ne=new $l(m),Ne.init(),Ue=new Ya(m,Ne),Oe=new Wl(m,Ne,n,Ue),Se=new Uf(m,Ne),Oe.reverseDepthBuffer&&E&&Se.buffers.depth.setReversed(!0),Ke=new Jl(m),Ee=new gf,u=new Df(m,Ne,Se,Ee,Oe,Ue,Ke),a=new Xl(_),L=new Kl(_),z=new ro(m),Ye=new Vl(m,z),K=new Zl(m,z,Ke,Ye),G=new ec(m,K,z,Ke),Re=new jl(m,Oe,u),Z=new zl(Ee),ge=new _f(_,a,L,Ne,Oe,Ye,Z),oe=new Bf(_,Ee),de=new Sf,He=new Rf(Ne),Me=new Hl(_,a,L,Se,G,x,C),pe=new Pf(_,G,Oe),v=new Gf(m,Ke,Oe,Se),he=new kl(m,Ne,Ke),Fe=new Ql(m,Ne,Ke),Ke.programs=ge.programs,_.capabilities=Oe,_.extensions=Ne,_.properties=Ee,_.renderLists=de,_.shadowMap=pe,_.state=Se,_.info=Ke}re();const O=new Of(_,m);this.xr=O,this.getContext=function(){return m},this.getContextAttributes=function(){return m.getContextAttributes()},this.forceContextLoss=function(){const o=Ne.get("WEBGL_lose_context");o&&o.loseContext()},this.forceContextRestore=function(){const o=Ne.get("WEBGL_lose_context");o&&o.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(o){o!==void 0&&(F=o,this.setSize(W,te,!1))},this.getSize=function(o){return o.set(W,te)},this.setSize=function(o,g,D=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=o,te=g,t.width=Math.floor(o*F),t.height=Math.floor(g*F),D===!0&&(t.style.width=o+"px",t.style.height=g+"px"),this.setViewport(0,0,o,g)},this.getDrawingBufferSize=function(o){return o.set(W*F,te*F).floor()},this.setDrawingBufferSize=function(o,g,D){W=o,te=g,F=D,t.width=Math.floor(o*D),t.height=Math.floor(g*D),this.setViewport(0,0,o,g)},this.getCurrentViewport=function(o){return o.copy(A)},this.getViewport=function(o){return o.copy(De)},this.setViewport=function(o,g,D,w){o.isVector4?De.set(o.x,o.y,o.z,o.w):De.set(o,g,D,w),Se.viewport(A.copy(De).multiplyScalar(F).round())},this.getScissor=function(o){return o.copy(We)},this.setScissor=function(o,g,D,w){o.isVector4?We.set(o.x,o.y,o.z,o.w):We.set(o,g,D,w),Se.scissor(q.copy(We).multiplyScalar(F).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(o){Se.setScissorTest(Je=o)},this.setOpaqueSort=function(o){ve=o},this.setTransparentSort=function(o){Te=o},this.getClearColor=function(o){return o.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor.apply(Me,arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha.apply(Me,arguments)},this.clear=function(o=!0,g=!0,D=!0){let w=0;if(o){let M=!1;if(B!==null){const $=B.texture.format;M=$===ri||$===ii||$===ni}if(M){const $=B.texture.type,j=$===Ct||$===qt||$===cn||$===Kt||$===ei||$===ti,ne=Me.getClearColor(),ue=Me.getClearAlpha(),Ae=ne.r,ce=ne.g,ie=ne.b;j?(N[0]=Ae,N[1]=ce,N[2]=ie,N[3]=ue,m.clearBufferuiv(m.COLOR,0,N)):(P[0]=Ae,P[1]=ce,P[2]=ie,P[3]=ue,m.clearBufferiv(m.COLOR,0,P))}else w|=m.COLOR_BUFFER_BIT}g&&(w|=m.DEPTH_BUFFER_BIT),D&&(w|=m.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),m.clear(w)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Me.dispose(),de.dispose(),He.dispose(),Ee.dispose(),a.dispose(),L.dispose(),G.dispose(),Ye.dispose(),v.dispose(),ge.dispose(),O.dispose(),O.removeEventListener("sessionstart",Vi),O.removeEventListener("sessionend",ki),Lt.stop()};function X(o){o.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const o=Ke.autoReset,g=pe.enabled,D=pe.autoUpdate,w=pe.needsUpdate,M=pe.type;re(),Ke.autoReset=o,pe.enabled=g,pe.autoUpdate=D,pe.needsUpdate=w,pe.type=M}function se(o){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",o.statusMessage)}function Pe(o){const g=o.target;g.removeEventListener("dispose",Pe),je(g)}function je(o){at(o),Ee.remove(o)}function at(o){const g=Ee.get(o).programs;g!==void 0&&(g.forEach(function(D){ge.releaseProgram(D)}),o.isShaderMaterial&&ge.releaseShaderCache(o))}this.renderBufferDirect=function(o,g,D,w,M,$){g===null&&(g=Qe);const j=M.isMesh&&M.matrixWorld.determinant()<0,ne=qa(o,g,D,w,M);Se.setMaterial(w,j);let ue=D.index,Ae=1;if(w.wireframe===!0){if(ue=K.getWireframeAttribute(D),ue===void 0)return;Ae=2}const ce=D.drawRange,ie=D.attributes.position;let Ce=ce.start*Ae,fe=(ce.start+ce.count)*Ae;$!==null&&(Ce=Math.max(Ce,$.start*Ae),fe=Math.min(fe,($.start+$.count)*Ae)),ue!==null?(Ce=Math.max(Ce,0),fe=Math.min(fe,ue.count)):ie!=null&&(Ce=Math.max(Ce,0),fe=Math.min(fe,ie.count));const Be=fe-Ce;if(Be<0||Be===1/0)return;Ye.setup(M,w,ne,D,ue);let Xe,Ie=he;if(ue!==null&&(Xe=z.get(ue),Ie=Fe,Ie.setIndex(Xe)),M.isMesh)w.wireframe===!0?(Se.setLineWidth(w.wireframeLinewidth*et()),Ie.setMode(m.LINES)):Ie.setMode(m.TRIANGLES);else if(M.isLine){let me=w.linewidth;me===void 0&&(me=1),Se.setLineWidth(me*et()),M.isLineSegments?Ie.setMode(m.LINES):M.isLineLoop?Ie.setMode(m.LINE_LOOP):Ie.setMode(m.LINE_STRIP)}else M.isPoints?Ie.setMode(m.POINTS):M.isSprite&&Ie.setMode(m.TRIANGLES);if(M.isBatchedMesh)if(M._multiDrawInstances!==null)Ie.renderMultiDrawInstances(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount,M._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))Ie.renderMultiDraw(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount);else{const me=M._multiDrawStarts,nt=M._multiDrawCounts,ye=M._multiDrawCount,gt=ue?z.get(ue).bytesPerElement:1,Ht=Ee.get(w).currentProgram.getUniforms();for(let dt=0;dt<ye;dt++)Ht.setValue(m,"_gl_DrawID",dt),Ie.render(me[dt]/gt,nt[dt])}else if(M.isInstancedMesh)Ie.renderInstances(Ce,Be,M.count);else if(D.isInstancedBufferGeometry){const me=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,nt=Math.min(D.instanceCount,me);Ie.renderInstances(Ce,Be,nt)}else Ie.render(Ce,Be)};function ze(o,g,D){o.transparent===!0&&o.side===Mt&&o.forceSinglePass===!1?(o.side=ut,o.needsUpdate=!0,pn(o,g,D),o.side=Vt,o.needsUpdate=!0,pn(o,g,D),o.side=Mt):pn(o,g,D)}this.compile=function(o,g,D=null){/*sp:once*/if(globalThis.__spTarget&&this.getRenderTarget()===null){const g=this.getRenderTarget;this.getRenderTarget=()=>({isXRRenderTarget:!1,isWebGLRenderTarget:!0,textures:[],texture:{}});try{return this.compile(o,g,D)}finally{this.getRenderTarget=g}}D===null&&(D=o),r=He.get(D),r.init(g),T.push(r),D.traverseVisible(function(M){M.isLight&&M.layers.test(g.layers)&&(r.pushLight(M),M.castShadow&&r.pushShadow(M))}),o!==D&&o.traverseVisible(function(M){M.isLight&&M.layers.test(g.layers)&&(r.pushLight(M),M.castShadow&&r.pushShadow(M))}),r.setupLights();const w=new Set;return o.traverse(function(M){if(!(M.isMesh||M.isPoints||M.isLine||M.isSprite))return;const $=M.material;if($)if(Array.isArray($))for(let j=0;j<$.length;j++){const ne=$[j];ze(ne,D,M),w.add(ne)}else ze($,D,M),w.add($)}),T.pop(),r=null,w},this.compileAsync=function(o,g,D=null){const w=this.compile(o,g,D);return new Promise(M=>{function $(){if(w.forEach(function(j){Ee.get(j).currentProgram.isReady()&&w.delete(j)}),w.size===0){M(o);return}setTimeout($,10)}Ne.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let _t=null;function Tt(o){_t&&_t(o)}function Vi(){Lt.stop()}function ki(){Lt.start()}const Lt=new va;Lt.setAnimationLoop(Tt),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(o){_t=o,O.setAnimationLoop(o),o===null?Lt.stop():Lt.start()},O.addEventListener("sessionstart",Vi),O.addEventListener("sessionend",ki),this.render=function(o,g){if(o.isScene&&!o.__sp&&o.children.length>1){o.__sp=1;try{o.updateMatrixWorld(),g.parent||g.updateMatrixWorld();const $=g.projectionMatrix.elements,j=g.matrixWorldInverse.elements,ne=[],ue=[];for(let ce=0;ce<4;ce++)for(let ie=0;ie<4;ie++)ne[ce*4+ie]=$[ie]*j[ce*4]+$[ie+4]*j[ce*4+1]+$[ie+8]*j[ce*4+2]+$[ie+12]*j[ce*4+3];for(let ce=0;ce<6;ce++){const ie=ce>>1,Ce=ce&1?-1:1,fe=ne[3]+Ce*ne[ie],Be=ne[7]+Ce*ne[ie+4],Xe=ne[11]+Ce*ne[ie+8],Ie=ne[15]+Ce*ne[ie+12],me=Math.sqrt(fe*fe+Be*Be+Xe*Xe)||1;ue.push([fe/me,Be/me,Xe/me,Ie/me])}const Ae=ce=>{if(!ce.layers.test(g.layers))return!1;if(!ce.frustumCulled||ce.isSprite)return!0;const ie=ce.geometry;if(!ie)return!1;let Ce=ce.boundingSphere;Ce===void 0?(ie.boundingSphere||ie.computeBoundingSphere(),Ce=ie.boundingSphere):Ce===null&&(ce.computeBoundingSphere(),Ce=ce.boundingSphere);const fe=ce.matrixWorld.elements,Be=Ce.center,Xe=fe[0]*Be.x+fe[4]*Be.y+fe[8]*Be.z+fe[12],Ie=fe[1]*Be.x+fe[5]*Be.y+fe[9]*Be.z+fe[13],me=fe[2]*Be.x+fe[6]*Be.y+fe[10]*Be.z+fe[14],nt=Ce.radius*Math.sqrt(Math.max(fe[0]*fe[0]+fe[1]*fe[1]+fe[2]*fe[2],fe[4]*fe[4]+fe[5]*fe[5]+fe[6]*fe[6],fe[8]*fe[8]+fe[9]*fe[9]+fe[10]*fe[10]));for(const ye of ue)if(ye[0]*Xe+ye[1]*Ie+ye[2]*me+ye[3]<-nt)return!1;return!0};o.traverse=ce=>o.traverseVisible(ie=>{ie.material&&Ae(ie)&&ce(ie)}),this.compile(o,g)}catch{}delete o.traverse}if(g!==void 0&&g.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(o.matrixWorldAutoUpdate===!0&&o.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(g),g=O.getCamera()),o.isScene===!0&&o.onBeforeRender(_,o,g,B),r=He.get(o,T.length),r.init(g),T.push(r),xe.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),k.setFromProjectionMatrix(xe),_e=this.localClippingEnabled,J=Z.init(this.clippingPlanes,_e),c=de.get(o,I.length),c.init(),I.push(c),O.enabled===!0&&O.isPresenting===!0){const $=_.xr.getDepthSensingMesh();$!==null&&Nn($,g,-1/0,_.sortObjects)}Nn(o,g,0,_.sortObjects),c.finish(),_.sortObjects===!0&&c.sort(ve,Te),Ge=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,Ge&&Me.addToRenderList(c,o),this.info.render.frame++,J===!0&&Z.beginShadows();const D=r.state.shadowsArray;pe.render(D,o,g),J===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();const w=c.opaque,M=c.transmissive;if(r.setupLights(),__spR=this,__spA([c.opaque,c.transmissive||[],c.transparent],o),g.isArrayCamera){const $=g.cameras;if(M.length>0)for(let j=0,ne=$.length;j<ne;j++){const ue=$[j];zi(w,M,o,ue)}Ge&&Me.render(o);for(let j=0,ne=$.length;j<ne;j++){const ue=$[j];Wi(c,o,ue,ue.viewport)}}else M.length>0&&zi(w,M,o,g),Ge&&Me.render(o),Wi(c,o,g);B!==null&&(u.updateMultisampleRenderTarget(B),u.updateRenderTargetMipmap(B)),o.isScene===!0&&o.onAfterRender(_,o,g),Ye.resetDefaultState(),p=-1,d=null,T.pop(),T.length>0?(r=T[T.length-1],J===!0&&Z.setGlobalState(_.clippingPlanes,r.state.camera)):r=null,I.pop(),I.length>0?c=I[I.length-1]:c=null};function Nn(o,g,D,w){if(o.visible===!1)return;if(o.layers.test(g.layers)){if(o.isGroup)D=o.renderOrder;else if(o.isLOD)o.autoUpdate===!0&&o.update(g);else if(o.isLight)r.pushLight(o),o.castShadow&&r.pushShadow(o);else if(o.isSprite){if(!o.frustumCulled||k.intersectsSprite(o)){w&&we.setFromMatrixPosition(o.matrixWorld).applyMatrix4(xe);const j=G.update(o),ne=o.material;ne.visible&&c.push(o,j,ne,D,we.z,null)}}else if((o.isMesh||o.isLine||o.isPoints)&&(!o.frustumCulled||k.intersectsObject(o))){const j=G.update(o),ne=o.material;if(w&&(o.boundingSphere!==void 0?(o.boundingSphere===null&&o.computeBoundingSphere(),we.copy(o.boundingSphere.center)):(j.boundingSphere===null&&j.computeBoundingSphere(),we.copy(j.boundingSphere.center)),we.applyMatrix4(o.matrixWorld).applyMatrix4(xe)),Array.isArray(ne)){const ue=j.groups;for(let Ae=0,ce=ue.length;Ae<ce;Ae++){const ie=ue[Ae],Ce=ne[ie.materialIndex];Ce&&Ce.visible&&c.push(o,j,Ce,D,we.z,ie)}}else ne.visible&&c.push(o,j,ne,D,we.z,null)}}const $=o.children;for(let j=0,ne=$.length;j<ne;j++)Nn($[j],g,D,w)}function Wi(o,g,D,w){const M=o.opaque,$=o.transmissive,j=o.transparent;r.setupLightsView(D),J===!0&&Z.setGlobalState(_.clippingPlanes,D),w&&Se.viewport(A.copy(w)),M.length>0&&un(M,g,D),$.length>0&&un($,g,D),j.length>0&&un(j,g,D),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function zi(o,g,D,w){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;r.state.transmissionRenderTarget[w.id]===void 0&&(r.state.transmissionRenderTarget[w.id]=new It(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?en:Ct,minFilter:Yt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const $=r.state.transmissionRenderTarget[w.id],j=w.viewport||A;$.setSize(j.z,j.w);const ne=_.getRenderTarget();_.setRenderTarget($),_.getClearColor(Y),Q=_.getClearAlpha(),Q<1&&_.setClearColor(16777215,.5),_.clear(),Ge&&Me.render(D);const ue=_.toneMapping;_.toneMapping=At;const Ae=w.viewport;if(w.viewport!==void 0&&(w.viewport=void 0),r.setupLightsView(w),J===!0&&Z.setGlobalState(_.clippingPlanes,w),un(o,D,w),u.updateMultisampleRenderTarget($),u.updateRenderTargetMipmap($),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let ie=0,Ce=g.length;ie<Ce;ie++){const fe=g[ie],Be=fe.object,Xe=fe.geometry,Ie=fe.material,me=fe.group;if(Ie.side===Mt&&Be.layers.test(w.layers)){const nt=Ie.side;Ie.side=ut,Ie.needsUpdate=!0,Xi(Be,D,w,Xe,Ie,me),Ie.side=nt,Ie.needsUpdate=!0,ce=!0}}ce===!0&&(u.updateMultisampleRenderTarget($),u.updateRenderTargetMipmap($))}_.setRenderTarget(ne),_.setClearColor(Y,Q),Ae!==void 0&&(w.viewport=Ae),_.toneMapping=ue}/*sp:ahead*/function __spA(L,s){const r=__spR;if(!r||s.isScene&&s.overrideMaterial||r.localClippingEnabled||r.clippingPlanes.length||r.xr.isPresenting)return;const t=r.getRenderTarget()===null?8:0;let N=null;for(const l of L)for(let i=0;i<l.length;i++){const q=l[i],m=q.material,o=q.object;if(m.isNodeMaterial)continue;const k=1<<t+(o.isInstancedMesh?1:0)+(o.isSkinnedMesh?2:0)+(o.receiveShadow?4:0),w=m.__sk|0;if(!(w&k)){m.__sk=w|k;(N||(N=[])).push(q)}}if(N&&N.length>1)for(const q of N){const m=q.material,o=q.object;try{if(m.transparent===!0&&m.side===2&&m.forceSinglePass===!1){m.side=1;m.needsUpdate=!0;pn(m,s,o);m.side=0;m.needsUpdate=!0;pn(m,s,o);m.side=2}else pn(m,s,o)}catch(_){}}}var __spR;function un(o,g,D){__spA([o],g);const w=g.isScene===!0?g.overrideMaterial:null;for(let M=0,$=o.length;M<$;M++){const j=o[M],ne=j.object,ue=j.geometry,Ae=w===null?j.material:w,ce=j.group;ne.layers.test(D.layers)&&Xi(ne,g,D,ue,Ae,ce)}}function Xi(o,g,D,w,M,$){o.onBeforeRender(_,g,D,w,M,$),o.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,o.matrixWorld),o.normalMatrix.getNormalMatrix(o.modelViewMatrix),M.onBeforeRender(_,g,D,w,o,$),M.transparent===!0&&M.side===Mt&&M.forceSinglePass===!1?(M.side=ut,M.needsUpdate=!0,_.renderBufferDirect(D,g,w,M,o,$),M.side=Vt,M.needsUpdate=!0,_.renderBufferDirect(D,g,w,M,o,$),M.side=Mt):_.renderBufferDirect(D,g,w,M,o,$),o.onAfterRender(_,g,D,w,M,$)}function pn(o,g,D){g.isScene!==!0&&(g=Qe);const w=Ee.get(o),M=r.state.lights,$=r.state.shadowsArray,j=M.state.version,ne=ge.getParameters(o,M.state,$,g,D),ue=ge.getProgramCacheKey(ne);let Ae=w.programs;w.environment=o.isMeshStandardMaterial?g.environment:null,w.fog=g.fog,w.envMap=(o.isMeshStandardMaterial?L:a).get(o.envMap||w.environment),w.envMapRotation=w.environment!==null&&o.envMap===null?g.environmentRotation:o.envMapRotation,Ae===void 0&&(o.addEventListener("dispose",Pe),Ae=new Map,w.programs=Ae);let ce=Ae.get(ue);if(ce!==void 0){if(w.currentProgram===ce&&w.lightsStateVersion===j)return qi(o,ne),ce}else ne.uniforms=ge.getUniforms(o),o.onBeforeCompile(ne,_),ce=ge.acquireProgram(ne,ue),Ae.set(ue,ce),w.uniforms=ne.uniforms;const ie=w.uniforms;return(!o.isShaderMaterial&&!o.isRawShaderMaterial||o.clipping===!0)&&(ie.clippingPlanes=Z.uniform),qi(o,ne),w.needsLights=$a(o),w.lightsStateVersion=j,w.needsLights&&(ie.ambientLightColor.value=M.state.ambient,ie.lightProbe.value=M.state.probe,ie.directionalLights.value=M.state.directional,ie.directionalLightShadows.value=M.state.directionalShadow,ie.spotLights.value=M.state.spot,ie.spotLightShadows.value=M.state.spotShadow,ie.rectAreaLights.value=M.state.rectArea,ie.ltc_1.value=M.state.rectAreaLTC1,ie.ltc_2.value=M.state.rectAreaLTC2,ie.pointLights.value=M.state.point,ie.pointLightShadows.value=M.state.pointShadow,ie.hemisphereLights.value=M.state.hemi,ie.directionalShadowMap.value=M.state.directionalShadowMap,ie.directionalShadowMatrix.value=M.state.directionalShadowMatrix,ie.spotShadowMap.value=M.state.spotShadowMap,ie.spotLightMatrix.value=M.state.spotLightMatrix,ie.spotLightMap.value=M.state.spotLightMap,ie.pointShadowMap.value=M.state.pointShadowMap,ie.pointShadowMatrix.value=M.state.pointShadowMatrix),w.currentProgram=ce,w.uniformsList=null,ce}function Yi(o){if(o.uniformsList===null){const g=o.currentProgram.getUniforms();o.uniformsList=In.seqWithValue(g.seq,o.uniforms)}return o.uniformsList}function qi(o,g){const D=Ee.get(o);D.outputColorSpace=g.outputColorSpace,D.batching=g.batching,D.batchingColor=g.batchingColor,D.instancing=g.instancing,D.instancingColor=g.instancingColor,D.instancingMorph=g.instancingMorph,D.skinning=g.skinning,D.morphTargets=g.morphTargets,D.morphNormals=g.morphNormals,D.morphColors=g.morphColors,D.morphTargetsCount=g.morphTargetsCount,D.numClippingPlanes=g.numClippingPlanes,D.numIntersection=g.numClipIntersection,D.vertexAlphas=g.vertexAlphas,D.vertexTangents=g.vertexTangents,D.toneMapping=g.toneMapping}function qa(o,g,D,w,M){g.isScene!==!0&&(g=Qe),u.resetTextureUnits();const $=g.fog,j=w.isMeshStandardMaterial?g.environment:null,ne=B===null?_.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:rn,ue=(w.isMeshStandardMaterial?L:a).get(w.envMap||j),Ae=w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,ce=!!D.attributes.tangent&&(!!w.normalMap||w.anisotropy>0),ie=!!D.morphAttributes.position,Ce=!!D.morphAttributes.normal,fe=!!D.morphAttributes.color;let Be=At;w.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Be=_.toneMapping);const Xe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Ie=Xe!==void 0?Xe.length:0,me=Ee.get(w),nt=r.state.lights;if(J===!0&&(_e===!0||o!==d)){const ot=o===d&&w.id===p;Z.setState(w,o,ot)}let ye=!1;w.version===me.__version?(me.needsLights&&me.lightsStateVersion!==nt.state.version||me.outputColorSpace!==ne||M.isBatchedMesh&&me.batching===!1||!M.isBatchedMesh&&me.batching===!0||M.isBatchedMesh&&me.batchingColor===!0&&M.colorTexture===null||M.isBatchedMesh&&me.batchingColor===!1&&M.colorTexture!==null||M.isInstancedMesh&&me.instancing===!1||!M.isInstancedMesh&&me.instancing===!0||M.isSkinnedMesh&&me.skinning===!1||!M.isSkinnedMesh&&me.skinning===!0||M.isInstancedMesh&&me.instancingColor===!0&&M.instanceColor===null||M.isInstancedMesh&&me.instancingColor===!1&&M.instanceColor!==null||M.isInstancedMesh&&me.instancingMorph===!0&&M.morphTexture===null||M.isInstancedMesh&&me.instancingMorph===!1&&M.morphTexture!==null||me.envMap!==ue||w.fog===!0&&me.fog!==$||me.numClippingPlanes!==void 0&&(me.numClippingPlanes!==Z.numPlanes||me.numIntersection!==Z.numIntersection)||me.vertexAlphas!==Ae||me.vertexTangents!==ce||me.morphTargets!==ie||me.morphNormals!==Ce||me.morphColors!==fe||me.toneMapping!==Be||me.morphTargetsCount!==Ie)&&(ye=!0):(ye=!0,me.__version=w.version);let gt=me.currentProgram;ye===!0&&(gt=pn(w,g,M));let Ht=!1,dt=!1,Jt=!1;const Ze=gt.getUniforms(),ht=me.uniforms;if(Se.useProgram(gt.program)&&(Ht=!0,dt=!0,Jt=!0),w.id!==p&&(p=w.id,dt=!0),Ht||d!==o){Se.buffers.depth.getReversed()?(ae.copy(o.projectionMatrix),to(ae),no(ae),Ze.setValue(m,"projectionMatrix",ae)):Ze.setValue(m,"projectionMatrix",o.projectionMatrix),Ze.setValue(m,"viewMatrix",o.matrixWorldInverse);const ct=Ze.map.cameraPosition;ct!==void 0&&ct.setValue(m,be.setFromMatrixPosition(o.matrixWorld)),Oe.logarithmicDepthBuffer&&Ze.setValue(m,"logDepthBufFC",2/(Math.log(o.far+1)/Math.LN2)),(w.isMeshPhongMaterial||w.isMeshToonMaterial||w.isMeshLambertMaterial||w.isMeshBasicMaterial||w.isMeshStandardMaterial||w.isShaderMaterial)&&Ze.setValue(m,"isOrthographic",o.isOrthographicCamera===!0),d!==o&&(d=o,dt=!0,Jt=!0)}if(M.isSkinnedMesh){Ze.setOptional(m,M,"bindMatrix"),Ze.setOptional(m,M,"bindMatrixInverse");const ot=M.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),Ze.setValue(m,"boneTexture",ot.boneTexture,u))}M.isBatchedMesh&&(Ze.setOptional(m,M,"batchingTexture"),Ze.setValue(m,"batchingTexture",M._matricesTexture,u),Ze.setOptional(m,M,"batchingIdTexture"),Ze.setValue(m,"batchingIdTexture",M._indirectTexture,u),Ze.setOptional(m,M,"batchingColorTexture"),M._colorsTexture!==null&&Ze.setValue(m,"batchingColorTexture",M._colorsTexture,u));const mt=D.morphAttributes;if((mt.position!==void 0||mt.normal!==void 0||mt.color!==void 0)&&Re.update(M,D,gt),(dt||me.receiveShadow!==M.receiveShadow)&&(me.receiveShadow=M.receiveShadow,Ze.setValue(m,"receiveShadow",M.receiveShadow)),w.isMeshGouraudMaterial&&w.envMap!==null&&(ht.envMap.value=ue,ht.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),w.isMeshStandardMaterial&&w.envMap===null&&g.environment!==null&&(ht.envMapIntensity.value=g.environmentIntensity),dt&&(Ze.setValue(m,"toneMappingExposure",_.toneMappingExposure),me.needsLights&&Ka(ht,Jt),$&&w.fog===!0&&oe.refreshFogUniforms(ht,$),oe.refreshMaterialUniforms(ht,w,F,te,r.state.transmissionRenderTarget[o.id]),In.upload(m,Yi(me),ht,u)),w.isShaderMaterial&&w.uniformsNeedUpdate===!0&&(In.upload(m,Yi(me),ht,u),w.uniformsNeedUpdate=!1),w.isSpriteMaterial&&Ze.setValue(m,"center",M.center),Ze.setValue(m,"modelViewMatrix",M.modelViewMatrix),Ze.setValue(m,"normalMatrix",M.normalMatrix),Ze.setValue(m,"modelMatrix",M.matrixWorld),w.isShaderMaterial||w.isRawShaderMaterial){const ot=w.uniformsGroups;for(let ct=0,On=ot.length;ct<On;ct++){const Ut=ot[ct];v.update(Ut,gt),v.bind(Ut,gt)}}return gt}function Ka(o,g){o.ambientLightColor.needsUpdate=g,o.lightProbe.needsUpdate=g,o.directionalLights.needsUpdate=g,o.directionalLightShadows.needsUpdate=g,o.pointLights.needsUpdate=g,o.pointLightShadows.needsUpdate=g,o.spotLights.needsUpdate=g,o.spotLightShadows.needsUpdate=g,o.rectAreaLights.needsUpdate=g,o.hemisphereLights.needsUpdate=g}function $a(o){return o.isMeshLambertMaterial||o.isMeshToonMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isShadowMaterial||o.isShaderMaterial&&o.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(o,g,D){Ee.get(o.texture).__webglTexture=g,Ee.get(o.depthTexture).__webglTexture=D;const w=Ee.get(o);w.__hasExternalTextures=!0,w.__autoAllocateDepthBuffer=D===void 0,w.__autoAllocateDepthBuffer||Ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),w.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(o,g){const D=Ee.get(o);D.__webglFramebuffer=g,D.__useDefaultFramebuffer=g===void 0},this.setRenderTarget=function(o,g=0,D=0){B=o,U=g,y=D;let w=!0,M=null,$=!1,j=!1;if(o){const ue=Ee.get(o);if(ue.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(m.FRAMEBUFFER,null),w=!1;else if(ue.__webglFramebuffer===void 0)u.setupRenderTarget(o);else if(ue.__hasExternalTextures)u.rebindTextures(o,Ee.get(o.texture).__webglTexture,Ee.get(o.depthTexture).__webglTexture);else if(o.depthBuffer){const ie=o.depthTexture;if(ue.__boundDepthTexture!==ie){if(ie!==null&&Ee.has(ie)&&(o.width!==ie.image.width||o.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");u.setupDepthRenderbuffer(o)}}const Ae=o.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(j=!0);const ce=Ee.get(o).__webglFramebuffer;o.isWebGLCubeRenderTarget?(Array.isArray(ce[g])?M=ce[g][D]:M=ce[g],$=!0):o.samples>0&&u.useMultisampledRTT(o)===!1?M=Ee.get(o).__webglMultisampledFramebuffer:Array.isArray(ce)?M=ce[D]:M=ce,A.copy(o.viewport),q.copy(o.scissor),V=o.scissorTest}else A.copy(De).multiplyScalar(F).floor(),q.copy(We).multiplyScalar(F).floor(),V=Je;if(Se.bindFramebuffer(m.FRAMEBUFFER,M)&&w&&Se.drawBuffers(o,M),Se.viewport(A),Se.scissor(q),Se.setScissorTest(V),$){const ue=Ee.get(o.texture);m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_CUBE_MAP_POSITIVE_X+g,ue.__webglTexture,D)}else if(j){const ue=Ee.get(o.texture),Ae=g||0;m.framebufferTextureLayer(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,ue.__webglTexture,D||0,Ae)}p=-1},this.readRenderTargetPixels=function(o,g,D,w,M,$,j){if(!(o&&o.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ne=Ee.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&j!==void 0&&(ne=ne[j]),ne){Se.bindFramebuffer(m.FRAMEBUFFER,ne);try{const ue=o.texture,Ae=ue.format,ce=ue.type;if(!Oe.textureFormatReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}g>=0&&g<=o.width-w&&D>=0&&D<=o.height-M&&m.readPixels(g,D,w,M,Ue.convert(Ae),Ue.convert(ce),$)}finally{const ue=B!==null?Ee.get(B).__webglFramebuffer:null;Se.bindFramebuffer(m.FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(o,g,D,w,M,$,j){if(!(o&&o.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ne=Ee.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&j!==void 0&&(ne=ne[j]),ne){const ue=o.texture,Ae=ue.format,ce=ue.type;if(!Oe.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(g>=0&&g<=o.width-w&&D>=0&&D<=o.height-M){Se.bindFramebuffer(m.FRAMEBUFFER,ne);const ie=m.createBuffer();m.bindBuffer(m.PIXEL_PACK_BUFFER,ie),m.bufferData(m.PIXEL_PACK_BUFFER,$.byteLength,m.STREAM_READ),m.readPixels(g,D,w,M,Ue.convert(Ae),Ue.convert(ce),0);const Ce=B!==null?Ee.get(B).__webglFramebuffer:null;Se.bindFramebuffer(m.FRAMEBUFFER,Ce);const fe=m.fenceSync(m.SYNC_GPU_COMMANDS_COMPLETE,0);return m.flush(),await io(m,fe,4),m.bindBuffer(m.PIXEL_PACK_BUFFER,ie),m.getBufferSubData(m.PIXEL_PACK_BUFFER,0,$),m.deleteBuffer(ie),m.deleteSync(fe),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(o,g=null,D=0){o.isTexture!==!0&&(Wt("WebGLRenderer: copyFramebufferToTexture function signature has changed."),g=arguments[0]||null,o=arguments[1]);const w=Math.pow(2,-D),M=Math.floor(o.image.width*w),$=Math.floor(o.image.height*w),j=g!==null?g.x:0,ne=g!==null?g.y:0;u.setTexture2D(o,0),m.copyTexSubImage2D(m.TEXTURE_2D,D,0,0,j,ne,M,$),Se.unbindTexture()};const Za=m.createFramebuffer(),Qa=m.createFramebuffer();this.copyTextureToTexture=function(o,g,D=null,w=null,M=0,$=null){o.isTexture!==!0&&(Wt("WebGLRenderer: copyTextureToTexture function signature has changed."),w=arguments[0]||null,o=arguments[1],g=arguments[2],$=arguments[3]||0,D=null),$===null&&(M!==0?(Wt("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),$=M,M=0):$=0);let j,ne,ue,Ae,ce,ie,Ce,fe,Be;const Xe=o.isCompressedTexture?o.mipmaps[$]:o.image;if(D!==null)j=D.max.x-D.min.x,ne=D.max.y-D.min.y,ue=D.isBox3?D.max.z-D.min.z:1,Ae=D.min.x,ce=D.min.y,ie=D.isBox3?D.min.z:0;else{const mt=Math.pow(2,-M);j=Math.floor(Xe.width*mt),ne=Math.floor(Xe.height*mt),o.isDataArrayTexture?ue=Xe.depth:o.isData3DTexture?ue=Math.floor(Xe.depth*mt):ue=1,Ae=0,ce=0,ie=0}w!==null?(Ce=w.x,fe=w.y,Be=w.z):(Ce=0,fe=0,Be=0);const Ie=Ue.convert(g.format),me=Ue.convert(g.type);let nt;g.isData3DTexture?(u.setTexture3D(g,0),nt=m.TEXTURE_3D):g.isDataArrayTexture||g.isCompressedArrayTexture?(u.setTexture2DArray(g,0),nt=m.TEXTURE_2D_ARRAY):(u.setTexture2D(g,0),nt=m.TEXTURE_2D),m.pixelStorei(m.UNPACK_FLIP_Y_WEBGL,g.flipY),m.pixelStorei(m.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),m.pixelStorei(m.UNPACK_ALIGNMENT,g.unpackAlignment);const ye=m.getParameter(m.UNPACK_ROW_LENGTH),gt=m.getParameter(m.UNPACK_IMAGE_HEIGHT),Ht=m.getParameter(m.UNPACK_SKIP_PIXELS),dt=m.getParameter(m.UNPACK_SKIP_ROWS),Jt=m.getParameter(m.UNPACK_SKIP_IMAGES);m.pixelStorei(m.UNPACK_ROW_LENGTH,Xe.width),m.pixelStorei(m.UNPACK_IMAGE_HEIGHT,Xe.height),m.pixelStorei(m.UNPACK_SKIP_PIXELS,Ae),m.pixelStorei(m.UNPACK_SKIP_ROWS,ce),m.pixelStorei(m.UNPACK_SKIP_IMAGES,ie);const Ze=o.isDataArrayTexture||o.isData3DTexture,ht=g.isDataArrayTexture||g.isData3DTexture;if(o.isDepthTexture){const mt=Ee.get(o),ot=Ee.get(g),ct=Ee.get(mt.__renderTarget),On=Ee.get(ot.__renderTarget);Se.bindFramebuffer(m.READ_FRAMEBUFFER,ct.__webglFramebuffer),Se.bindFramebuffer(m.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Ut=0;Ut<ue;Ut++)Ze&&(m.framebufferTextureLayer(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,Ee.get(o).__webglTexture,M,ie+Ut),m.framebufferTextureLayer(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,Ee.get(g).__webglTexture,$,Be+Ut)),m.blitFramebuffer(Ae,ce,j,ne,Ce,fe,j,ne,m.DEPTH_BUFFER_BIT,m.NEAREST);Se.bindFramebuffer(m.READ_FRAMEBUFFER,null),Se.bindFramebuffer(m.DRAW_FRAMEBUFFER,null)}else if(M!==0||o.isRenderTargetTexture||Ee.has(o)){const mt=Ee.get(o),ot=Ee.get(g);Se.bindFramebuffer(m.READ_FRAMEBUFFER,Za),Se.bindFramebuffer(m.DRAW_FRAMEBUFFER,Qa);for(let ct=0;ct<ue;ct++)Ze?m.framebufferTextureLayer(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,mt.__webglTexture,M,ie+ct):m.framebufferTexture2D(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,mt.__webglTexture,M),ht?m.framebufferTextureLayer(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,ot.__webglTexture,$,Be+ct):m.framebufferTexture2D(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,ot.__webglTexture,$),M!==0?m.blitFramebuffer(Ae,ce,j,ne,Ce,fe,j,ne,m.COLOR_BUFFER_BIT,m.NEAREST):ht?m.copyTexSubImage3D(nt,$,Ce,fe,Be+ct,Ae,ce,j,ne):m.copyTexSubImage2D(nt,$,Ce,fe,Ae,ce,j,ne);Se.bindFramebuffer(m.READ_FRAMEBUFFER,null),Se.bindFramebuffer(m.DRAW_FRAMEBUFFER,null)}else ht?o.isDataTexture||o.isData3DTexture?m.texSubImage3D(nt,$,Ce,fe,Be,j,ne,ue,Ie,me,Xe.data):g.isCompressedArrayTexture?m.compressedTexSubImage3D(nt,$,Ce,fe,Be,j,ne,ue,Ie,Xe.data):m.texSubImage3D(nt,$,Ce,fe,Be,j,ne,ue,Ie,me,Xe):o.isDataTexture?m.texSubImage2D(m.TEXTURE_2D,$,Ce,fe,j,ne,Ie,me,Xe.data):o.isCompressedTexture?m.compressedTexSubImage2D(m.TEXTURE_2D,$,Ce,fe,Xe.width,Xe.height,Ie,Xe.data):m.texSubImage2D(m.TEXTURE_2D,$,Ce,fe,j,ne,Ie,me,Xe);m.pixelStorei(m.UNPACK_ROW_LENGTH,ye),m.pixelStorei(m.UNPACK_IMAGE_HEIGHT,gt),m.pixelStorei(m.UNPACK_SKIP_PIXELS,Ht),m.pixelStorei(m.UNPACK_SKIP_ROWS,dt),m.pixelStorei(m.UNPACK_SKIP_IMAGES,Jt),$===0&&g.generateMipmaps&&m.generateMipmap(nt),Se.unbindTexture()},this.copyTextureToTexture3D=function(o,g,D=null,w=null,M=0){return o.isTexture!==!0&&(Wt("WebGLRenderer: copyTextureToTexture3D function signature has changed."),D=arguments[0]||null,w=arguments[1]||null,o=arguments[2],g=arguments[3],M=arguments[4]||0),Wt('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(o,g,D,w,M)},this.initRenderTarget=function(o){Ee.get(o).__webglFramebuffer===void 0&&u.setupRenderTarget(o)},this.initTexture=function(o){o.isCubeTexture?u.setTextureCube(o,0):o.isData3DTexture?u.setTexture3D(o,0):o.isDataArrayTexture||o.isCompressedArrayTexture?u.setTexture2DArray(o,0):u.setTexture2D(o,0),Se.unbindTexture()},this.resetState=function(){U=0,y=0,B=null,Se.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ga}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(n),t.unpackColorSpace=tt._getUnpackColorSpace()}}export{sr as ACESFilmicToneMapping,Xt as AddEquation,ur as AddOperation,Jn as AdditiveBlending,or as AgXToneMapping,aa as AlphaFormat,$r as AlwaysCompare,Mn as AlwaysDepth,pa as ArrayCamera,ut as BackSide,Fn as BoxGeometry,nn as BufferAttribute,Vn as BufferGeometry,ia as ByteType,lr as CineonToneMapping,Xr as ClampToEdgeWrapping,$e as Color,tt as ColorManagement,Fr as ConstantAlphaFactor,Nr as ConstantColorFactor,kt as CubeReflectionMapping,wt as CubeRefractionMapping,ir as CubeTexture,jt as CubeUVReflectionMapping,jn as CullFaceBack,Vr as CullFaceFront,Hr as CullFaceNone,Gr as CustomBlending,rr as CustomToneMapping,nr as Data3DTexture,kn as DataArrayTexture,An as DepthFormat,ln as DepthStencilFormat,Xn as DepthTexture,Mt as DoubleSide,Ur as DstAlphaFactor,Lr as DstColorFactor,Qr as EqualCompare,Sn as EqualDepth,hn as EquirectangularReflectionMapping,mn as EquirectangularRefractionMapping,Gn as Euler,ua as EventDispatcher,bt as FloatType,Vt as FrontSide,$n as Frustum,Yn as GLSL3,jr as GreaterCompare,gn as GreaterDepth,Jr as GreaterEqualCompare,vn as GreaterEqualDepth,fn as Group,en as HalfFloatType,Hn as IntType,vr as Layers,Zr as LessCompare,En as LessDepth,Wn as LessEqualCompare,on as LessEqualDepth,yt as LinearFilter,Yt as LinearMipmapLinearFilter,xn as LinearMipmapNearestFilter,rn as LinearSRGBColorSpace,fr as LinearToneMapping,Kn as LinearTransfer,la as LuminanceAlphaFormat,sa as LuminanceFormat,Ve as Matrix3,Dt as Matrix4,Wr as MaxEquation,xt as Mesh,Ji as MeshBasicMaterial,Sr as MeshDepthMaterial,Mr as MeshDistanceMaterial,kr as MinEquation,Yr as MirroredRepeatWrapping,pr as MixOperation,Zn as MultiplyBlending,hr as MultiplyOperation,zt as NearestFilter,sn as NearestMipmapLinearFilter,qr as NearestMipmapNearestFilter,ar as NeutralToneMapping,Kr as NeverCompare,Tn as NeverDepth,Pt as NoBlending,Nt as NoColorSpace,At as NoToneMapping,an as NormalBlending,ea as NotEqualCompare,_n as NotEqualDepth,mr as ObjectSpaceNormalMap,Rr as OneFactor,Br as OneMinusConstantAlphaFactor,Or as OneMinusConstantColorFactor,yr as OneMinusDstAlphaFactor,Ir as OneMinusDstColorFactor,wr as OneMinusSrcAlphaFactor,Dr as OneMinusSrcColorFactor,ji as OrthographicCamera,qn as PCFShadowMap,dr as PCFSoftShadowMap,Oi as PMREMGenerator,tn as PerspectiveCamera,Zi as Plane,Bn as PlaneGeometry,Li as RED_GREEN_RGTC2_Format,da as RED_RGTC1_Format,_a as REVISION,Er as RGBADepthPacking,St as RGBAFormat,ri as RGBAIntegerFormat,xi as RGBA_ASTC_10x10_Format,Ei as RGBA_ASTC_10x5_Format,Mi as RGBA_ASTC_10x6_Format,Ti as RGBA_ASTC_10x8_Format,Ai as RGBA_ASTC_12x10_Format,Ri as RGBA_ASTC_12x12_Format,ui as RGBA_ASTC_4x4_Format,pi as RGBA_ASTC_5x4_Format,hi as RGBA_ASTC_5x5_Format,mi as RGBA_ASTC_6x5_Format,_i as RGBA_ASTC_6x6_Format,gi as RGBA_ASTC_8x5_Format,vi as RGBA_ASTC_8x6_Format,Si as RGBA_ASTC_8x8_Format,Ln as RGBA_BPTC_Format,di as RGBA_ETC2_EAC_Format,li as RGBA_PVRTC_2BPPV1_Format,si as RGBA_PVRTC_4BPPV1_Format,Cn as RGBA_S3TC_DXT1_Format,bn as RGBA_S3TC_DXT3_Format,Pn as RGBA_S3TC_DXT5_Format,oa as RGBFormat,Ci as RGB_BPTC_SIGNED_Format,bi as RGB_BPTC_UNSIGNED_Format,ci as RGB_ETC1_Format,fi as RGB_ETC2_Format,oi as RGB_PVRTC_2BPPV1_Format,ai as RGB_PVRTC_4BPPV1_Format,Rn as RGB_S3TC_DXT1_Format,fa as RGFormat,ii as RGIntegerFormat,ca as RedFormat,ni as RedIntegerFormat,cr as ReinhardToneMapping,zr as RepeatWrapping,xr as ReverseSubtractEquation,Ui as SIGNED_RED_GREEN_RGTC2_Format,Pi as SIGNED_RED_RGTC1_Format,ma as SRGBColorSpace,qe as SRGBTransfer,Le as ShaderChunk,vt as ShaderLib,Rt as ShaderMaterial,ra as ShortType,br as SrcAlphaFactor,Pr as SrcAlphaSaturateFactor,Cr as SrcColorFactor,Tr as SubtractEquation,Qn as SubtractiveBlending,_r as TangentSpaceNormalMap,zn as Texture,tr as Uint16BufferAttribute,er as Uint32BufferAttribute,ee as UniformsLib,gr as UniformsUtils,Ct as UnsignedByteType,Kt as UnsignedInt248Type,na as UnsignedInt5999Type,qt as UnsignedIntType,ei as UnsignedShort4444Type,ti as UnsignedShort5551Type,cn as UnsignedShortType,Et as VSMShadowMap,st as Vector2,ke as Vector3,lt as Vector4,ga as WebGLCoordinateSystem,Qi as WebGLCubeRenderTarget,It as WebGLRenderTarget,Hf as WebGLRenderer,Ya as WebGLUtils,Ar as ZeroFactor,ha as createCanvasElement};
