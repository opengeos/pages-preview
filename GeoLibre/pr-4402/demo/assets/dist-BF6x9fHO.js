import{_ as Cr,a as Ne,c as mt,d as Ar,h as Ee,m as yr,n as Q,p as dt,r as F,s as ht,t as Nr,u as gt,v as Er}from"./mesh-simplification-CZ7nv30-.js";import{s as Lr,t as Ur}from"./model-0RfU-umb.js";import{t as Pr}from"./lighting-D5qaBi8U.js";import{_ as B,b as L,u as k}from"./array-utils-flat-MvV6nFbL.js";import{c as Or,d as wr,l as G,u as Fr}from"./get-attribute-from-layouts-BjcRIdAC.js";import{i as pe,t as Vr}from"./normalize-byte-colors-CSH6MYEm.js";var Dr={props:{},uniforms:{},bindings:{},name:"skin",bindingLayout:[{name:"skin",group:0},{name:"skinJointMatrices",group:0,visibility:1}],dependencies:[],source:`
struct skinUniforms {
  jointMatrix: array<mat4x4<f32>, 64>,
};

@group(0) @binding(auto) var<uniform> skin: skinUniforms;

#ifdef HAS_INSTANCED_SKIN
@group(0) @binding(auto) var<storage, read> skinJointMatrices: array<mat4x4<f32>>;

fn getInstancedSkinMatrix(
  weights: vec4f,
  joints: vec4u,
  instanceIndex: u32,
  jointsPerInstance: u32
) -> mat4x4<f32> {
  let firstJoint = instanceIndex * jointsPerInstance;
  return (weights.x * skinJointMatrices[firstJoint + joints.x])
       + (weights.y * skinJointMatrices[firstJoint + joints.y])
       + (weights.z * skinJointMatrices[firstJoint + joints.z])
       + (weights.w * skinJointMatrices[firstJoint + joints.w]);
}
#endif

fn getSkinMatrix(weights: vec4f, joints: vec4u) -> mat4x4<f32> {
  return (weights.x * skin.jointMatrix[joints.x])
       + (weights.y * skin.jointMatrix[joints.y])
       + (weights.z * skin.jointMatrix[joints.z])
       + (weights.w * skin.jointMatrix[joints.w]);
}
`,vs:`
layout(std140) uniform skinUniforms {
  mat4 jointMatrix[SKIN_MAX_JOINTS];
} skin;

#ifdef HAS_INSTANCED_SKIN
uniform highp sampler2D skinJointMatrices;

mat4 getInstancedJointMatrix(uint jointIndex, uint instanceIndex) {
  int firstColumn = int(jointIndex * 4u);
  int row = int(instanceIndex);
  return mat4(
    texelFetch(skinJointMatrices, ivec2(firstColumn, row), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 1, row), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 2, row), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 3, row), 0)
  );
}

mat4 getInstancedSkinMatrix(
  vec4 weights,
  uvec4 joints,
  uint instanceIndex,
  uint jointsPerInstance
) {
  return (weights.x * getInstancedJointMatrix(joints.x, instanceIndex))
       + (weights.y * getInstancedJointMatrix(joints.y, instanceIndex))
       + (weights.z * getInstancedJointMatrix(joints.z, instanceIndex))
       + (weights.w * getInstancedJointMatrix(joints.w, instanceIndex));
}
#endif

mat4 getSkinMatrix(vec4 weights, uvec4 joints) {
  return (weights.x * skin.jointMatrix[joints.x])
       + (weights.y * skin.jointMatrix[joints.y])
       + (weights.z * skin.jointMatrix[joints.z])
       + (weights.w * skin.jointMatrix[joints.w]);
}

`,fs:"",defines:{SKIN_MAX_JOINTS:64},getUniforms:(e={},t)=>{const{jointMatrices:r,skinJointMatrices:n,scenegraphsFromGLTF:i,skinIndex:o=0,meshWorldMatrix:a}=e,s=n?{skinJointMatrices:n}:{};if(r)return{jointMatrix:Br(r),...s};const c=i?.gltf?.skins?.[o];if(!c)return{jointMatrix:[],...s};const{inverseBindMatrices:l,joints:p,skeleton:m}=c,f=i.gltfNodeIndexToNodeMap,u=new Map,d=m===void 0?void 0:f?.get(m),h=d?[d]:i.scenes||[];for(const S of h)S.preorderTraversal((v,{worldMatrix:R})=>{u.set(v.id,R)});const g=a?new pe(a).invert():null,b=new Float32Array(1024),_=l?.value;for(let S=0;S<Math.min(p.length,64);S++){const v=f?.get(p[S]);if(!v)continue;const R=u.get(v.id)||v.matrix,T=g?new pe(g).multiplyRight(R):new pe(R);_&&_.length>=(S+1)*16&&T.multiplyRight(new pe(Array.from(_.slice(S*16,(S+1)*16)))),b.set(T,S*16)}return{jointMatrix:b,...s}},uniformTypes:{jointMatrix:["mat4x4<f32>",64]}};function Br(e){const t=new Float32Array(1024);return t.set(e instanceof Float32Array?e.subarray(0,t.length):e.slice(0,t.length)),t}var Hr={name:"gpuAnimation",props:{},uniforms:{},bindings:{},source:`
#ifdef HAS_GPU_CROWD_ANIMATION
@group(0) @binding(auto) var<storage, read> gpuAnimationFrames: array<vec4f>;

fn readGPUAnimationFrame(frame: u32, offset: u32, frameStride: u32) -> vec4f {
  return gpuAnimationFrames[frame * frameStride + offset];
}

fn sampleGPUAnimationFrame(
  frames: vec4f,
  blend: vec4f,
  offset: u32,
  frameStride: u32
) -> vec4f {
  let first = mix(
    readGPUAnimationFrame(u32(frames.x), offset, frameStride),
    readGPUAnimationFrame(u32(frames.y), offset, frameStride),
    frames.z
  );
  if (blend.w <= 0.0) {
    return first;
  }
  let second = mix(
    readGPUAnimationFrame(u32(blend.x), offset, frameStride),
    readGPUAnimationFrame(u32(blend.y), offset, frameStride),
    blend.z
  );
  return mix(first, second, blend.w);
}

fn sampleGPUAnimationMatrix(
  frames: vec4f,
  blend: vec4f,
  firstColumn: u32,
  frameStride: u32
) -> mat4x4f {
  return mat4x4f(
    sampleGPUAnimationFrame(frames, blend, firstColumn, frameStride),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 1u, frameStride),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 2u, frameStride),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 3u, frameStride)
  );
}

fn getGPUAnimatedSkinMatrix(
  weights: vec4f,
  joints: vec4u,
  frames: vec4f,
  blend: vec4f,
  frameStride: u32
) -> mat4x4f {
  return weights.x * sampleGPUAnimationMatrix(frames, blend, 4u + joints.x * 4u, frameStride)
       + weights.y * sampleGPUAnimationMatrix(frames, blend, 4u + joints.y * 4u, frameStride)
       + weights.z * sampleGPUAnimationMatrix(frames, blend, 4u + joints.z * 4u, frameStride)
       + weights.w * sampleGPUAnimationMatrix(frames, blend, 4u + joints.w * 4u, frameStride);
}
#endif

#ifdef HAS_INSTANCED_MORPH
@group(0) @binding(auto) var<storage, read> gpuMorphTargets: array<vec4f>;

#ifndef HAS_GPU_CROWD_ANIMATION
@group(0) @binding(auto) var<storage, read> gpuMorphWeights: array<vec4f>;
#endif

fn getGPUCrowdMorphWeight(
  instanceIndex: u32,
  targetIndex: u32,
  targetCount: u32,
  jointsPerInstance: u32,
  frames: vec4f,
  blend: vec4f,
  frameStride: u32
) -> f32 {
#ifdef HAS_GPU_CROWD_ANIMATION
  let offset = 4u + jointsPerInstance * 4u + targetIndex;
  return sampleGPUAnimationFrame(frames, blend, offset, frameStride).x;
#else
  let packedCount = (targetCount + 3u) / 4u;
  let packedWeights = gpuMorphWeights[instanceIndex * packedCount + targetIndex / 4u];
  return packedWeights[targetIndex % 4u];
#endif
}

fn getGPUCrowdMorphDelta(
  instanceIndex: u32,
  vertexIndex: u32,
  attributeIndex: u32,
  vertexCount: u32,
  targetCount: u32,
  jointsPerInstance: u32,
  frames: vec4f,
  blend: vec4f,
  frameStride: u32
) -> vec3f {
  var result = vec3f(0.0);
  for (var targetIndex = 0u; targetIndex < targetCount; targetIndex++) {
    let weight = getGPUCrowdMorphWeight(
      instanceIndex,
      targetIndex,
      targetCount,
      jointsPerInstance,
      frames,
      blend,
      frameStride
    );
    let offset = (targetIndex * 3u + attributeIndex) * vertexCount + vertexIndex;
    result += gpuMorphTargets[offset].xyz * weight;
  }
  return result;
}
#endif
`,vs:`
#ifdef HAS_GPU_CROWD_ANIMATION
uniform highp sampler2D gpuAnimationFrames;

vec4 sampleGPUAnimationFrame(vec4 frames, vec4 blend, int offset) {
  vec4 first = mix(
    texelFetch(gpuAnimationFrames, ivec2(offset, int(frames.x)), 0),
    texelFetch(gpuAnimationFrames, ivec2(offset, int(frames.y)), 0),
    frames.z
  );
  if (blend.w <= 0.0) {
    return first;
  }
  vec4 second = mix(
    texelFetch(gpuAnimationFrames, ivec2(offset, int(blend.x)), 0),
    texelFetch(gpuAnimationFrames, ivec2(offset, int(blend.y)), 0),
    blend.z
  );
  return mix(first, second, blend.w);
}

mat4 sampleGPUAnimationMatrix(vec4 frames, vec4 blend, int firstColumn) {
  return mat4(
    sampleGPUAnimationFrame(frames, blend, firstColumn),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 1),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 2),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 3)
  );
}

mat4 getGPUAnimatedSkinMatrix(vec4 weights, uvec4 joints, vec4 frames, vec4 blend) {
  return weights.x * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.x) * 4)
       + weights.y * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.y) * 4)
       + weights.z * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.z) * 4)
       + weights.w * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.w) * 4);
}
#endif

#ifdef HAS_INSTANCED_MORPH
uniform highp sampler2D gpuMorphTargets;

#ifndef HAS_GPU_CROWD_ANIMATION
uniform highp sampler2D gpuMorphWeights;
#endif

float getGPUCrowdMorphWeight(
  uint instanceIndex,
  uint targetIndex,
  uint jointsPerInstance,
  vec4 frames,
  vec4 blend
) {
#ifdef HAS_GPU_CROWD_ANIMATION
  int offset = 4 + int(jointsPerInstance) * 4 + int(targetIndex);
  return sampleGPUAnimationFrame(frames, blend, offset).x;
#else
  vec4 packedWeights = texelFetch(
    gpuMorphWeights,
    ivec2(int(targetIndex / 4u), int(instanceIndex)),
    0
  );
  return packedWeights[int(targetIndex % 4u)];
#endif
}

vec3 getGPUCrowdMorphDelta(
  uint instanceIndex,
  uint vertexIndex,
  uint attributeIndex,
  uint targetCount,
  uint jointsPerInstance,
  vec4 frames,
  vec4 blend
) {
  vec3 result = vec3(0.0);
  for (uint targetIndex = 0u; targetIndex < targetCount; targetIndex++) {
    float weight = getGPUCrowdMorphWeight(
      instanceIndex,
      targetIndex,
      jointsPerInstance,
      frames,
      blend
    );
    result += texelFetch(
      gpuMorphTargets,
      ivec2(int(vertexIndex), int(targetIndex * 3u + attributeIndex)),
      0
    ).xyz * weight;
  }
  return result;
}
#endif
`,fs:"",bindingLayout:[{name:"gpuAnimationFrames",group:0,visibility:1},{name:"gpuMorphTargets",group:0,visibility:1},{name:"gpuMorphWeights",group:0,visibility:1}],getUniforms(e={}){return e}},kr=`#ifdef USE_IBL
@group(2) @binding(auto) var pbr_diffuseEnvSampler: texture_cube<f32>;
@group(2) @binding(auto) var pbr_diffuseEnvSamplerSampler: sampler;
@group(2) @binding(auto) var pbr_specularEnvSampler: texture_cube<f32>;
@group(2) @binding(auto) var pbr_specularEnvSamplerSampler: sampler;
@group(2) @binding(auto) var pbr_brdfLUT: texture_2d<f32>;
@group(2) @binding(auto) var pbr_brdfLUTSampler: sampler;
#endif
`,bt=`#ifdef USE_IBL
uniform samplerCube pbr_diffuseEnvSampler;
uniform samplerCube pbr_specularEnvSampler;
uniform sampler2D pbr_brdfLUT;
#endif
`,Gr={name:"ibl",firstBindingSlot:32,bindingLayout:[{name:"pbr_diffuseEnvSampler",group:2},{name:"pbr_specularEnvSampler",group:2},{name:"pbr_brdfLUT",group:2}],source:kr,vs:bt,fs:bt},zr=`out vec3 pbr_vPosition;
out vec2 pbr_vUV0;
out vec2 pbr_vUV1;

#ifdef HAS_NORMALS
# ifdef HAS_TANGENTS
out mat3 pbr_vTBN;
# else
out vec3 pbr_vNormal;
# endif
#endif

void pbr_setPositionNormalTangentUV(
  vec4 position,
  vec4 normal,
  vec4 tangent,
  vec2 uv0,
  vec2 uv1
)
{
  vec4 pos = pbrProjection.modelMatrix * position;
  pbr_vPosition = vec3(pos.xyz) / pos.w;

#ifdef HAS_NORMALS
#ifdef HAS_TANGENTS
  vec3 normalW = normalize(vec3(pbrProjection.normalMatrix * vec4(normal.xyz, 0.0)));
  vec3 tangentW = normalize(vec3(pbrProjection.modelMatrix * vec4(tangent.xyz, 0.0)));
  vec3 bitangentW = cross(normalW, tangentW) * tangent.w;
  pbr_vTBN = mat3(tangentW, bitangentW, normalW);
#else // HAS_TANGENTS != 1
  pbr_vNormal = normalize(vec3(pbrProjection.modelMatrix * vec4(normal.xyz, 0.0)));
#endif
#endif

#ifdef HAS_UV
  pbr_vUV0 = uv0;
#else
  pbr_vUV0 = vec2(0.,0.);
#endif

  pbr_vUV1 = uv1;
}
`,Wr=`precision highp float;

layout(std140) uniform pbrMaterialUniforms {
  // Material is unlit
  bool unlit;

  // Base color map
  bool baseColorMapEnabled;
  vec4 baseColorFactor;

  bool normalMapEnabled;  
  float normalScale; // #ifdef HAS_NORMALMAP

  bool emissiveMapEnabled;
  vec3 emissiveFactor; // #ifdef HAS_EMISSIVEMAP

  vec2 metallicRoughnessValues;
  bool metallicRoughnessMapEnabled;

  bool occlusionMapEnabled;
  float occlusionStrength; // #ifdef HAS_OCCLUSIONMAP
  
  bool alphaCutoffEnabled;
  float alphaCutoff; // #ifdef ALPHA_CUTOFF

  vec3 specularColorFactor;
  float specularIntensityFactor;
  bool specularColorMapEnabled;
  bool specularIntensityMapEnabled;

  float ior;

  float transmissionFactor;
  bool transmissionMapEnabled;

  float thicknessFactor;
  float attenuationDistance;
  vec3 attenuationColor;

  float clearcoatFactor;
  float clearcoatRoughnessFactor;
  bool clearcoatMapEnabled;
  bool clearcoatRoughnessMapEnabled;

  vec3 sheenColorFactor;
  float sheenRoughnessFactor;
  bool sheenColorMapEnabled;
  bool sheenRoughnessMapEnabled;

  float iridescenceFactor;
  float iridescenceIor;
  vec2 iridescenceThicknessRange;
  bool iridescenceMapEnabled;

  float anisotropyStrength;
  float anisotropyRotation;
  vec2 anisotropyDirection;
  bool anisotropyMapEnabled;

  float emissiveStrength;
  float dispersion;
  
  // IBL
  bool IBLenabled;
  vec2 scaleIBLAmbient; // #ifdef USE_IBL
  
  // debugging flags used for shader output of intermediate PBR variables
  // #ifdef PBR_DEBUG
  vec4 scaleDiffBaseMR;
  vec4 scaleFGDSpec;
  // #endif

  int baseColorUVSet;
  mat3 baseColorUVTransform;
  int metallicRoughnessUVSet;
  mat3 metallicRoughnessUVTransform;
  int normalUVSet;
  mat3 normalUVTransform;
  int occlusionUVSet;
  mat3 occlusionUVTransform;
  int emissiveUVSet;
  mat3 emissiveUVTransform;
  int specularColorUVSet;
  mat3 specularColorUVTransform;
  int specularIntensityUVSet;
  mat3 specularIntensityUVTransform;
  int transmissionUVSet;
  mat3 transmissionUVTransform;
  int thicknessUVSet;
  mat3 thicknessUVTransform;
  int clearcoatUVSet;
  mat3 clearcoatUVTransform;
  int clearcoatRoughnessUVSet;
  mat3 clearcoatRoughnessUVTransform;
  int clearcoatNormalUVSet;
  mat3 clearcoatNormalUVTransform;
  int sheenColorUVSet;
  mat3 sheenColorUVTransform;
  int sheenRoughnessUVSet;
  mat3 sheenRoughnessUVTransform;
  int iridescenceUVSet;
  mat3 iridescenceUVTransform;
  int iridescenceThicknessUVSet;
  mat3 iridescenceThicknessUVTransform;
  int anisotropyUVSet;
  mat3 anisotropyUVTransform;

  float bumpFactor;
  bool bumpMapEnabled;
  float diffuseTransmissionFactor;
  bool diffuseTransmissionMapEnabled;
  vec3 diffuseTransmissionColorFactor;
  bool diffuseTransmissionColorMapEnabled;
  vec3 multiscatterColorFactor;
  bool multiscatterColorMapEnabled;
  float scatterAnisotropy;

  int bumpUVSet;
  mat3 bumpUVTransform;
  int diffuseTransmissionUVSet;
  mat3 diffuseTransmissionUVTransform;
  int diffuseTransmissionColorUVSet;
  mat3 diffuseTransmissionColorUVTransform;
  int multiscatterColorUVSet;
  mat3 multiscatterColorUVTransform;
} pbrMaterial;

// Samplers
#ifdef HAS_BASECOLORMAP
uniform sampler2D pbr_baseColorSampler;
#endif
#ifdef HAS_NORMALMAP
uniform sampler2D pbr_normalSampler;
#endif
#ifdef HAS_EMISSIVEMAP
uniform sampler2D pbr_emissiveSampler;
#endif
#ifdef HAS_METALROUGHNESSMAP
uniform sampler2D pbr_metallicRoughnessSampler;
#endif
#ifdef HAS_OCCLUSIONMAP
uniform sampler2D pbr_occlusionSampler;
#endif
#ifdef HAS_SPECULARCOLORMAP
uniform sampler2D pbr_specularColorSampler;
#endif
#ifdef HAS_SPECULARINTENSITYMAP
uniform sampler2D pbr_specularIntensitySampler;
#endif
#ifdef HAS_TRANSMISSIONMAP
uniform sampler2D pbr_transmissionSampler;
#endif
#ifdef HAS_THICKNESSMAP
uniform sampler2D pbr_thicknessSampler;
#endif
#ifdef HAS_CLEARCOATMAP
uniform sampler2D pbr_clearcoatSampler;
#endif
#ifdef HAS_CLEARCOATROUGHNESSMAP
uniform sampler2D pbr_clearcoatRoughnessSampler;
#endif
#ifdef HAS_CLEARCOATNORMALMAP
uniform sampler2D pbr_clearcoatNormalSampler;
#endif
#ifdef HAS_SHEENCOLORMAP
uniform sampler2D pbr_sheenColorSampler;
#endif
#ifdef HAS_SHEENROUGHNESSMAP
uniform sampler2D pbr_sheenRoughnessSampler;
#endif
#ifdef HAS_IRIDESCENCEMAP
uniform sampler2D pbr_iridescenceSampler;
#endif
#ifdef HAS_IRIDESCENCETHICKNESSMAP
uniform sampler2D pbr_iridescenceThicknessSampler;
#endif
#ifdef HAS_ANISOTROPYMAP
uniform sampler2D pbr_anisotropySampler;
#endif
#ifdef HAS_BUMPMAP
uniform sampler2D pbr_bumpSampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONMAP
uniform sampler2D pbr_diffuseTransmissionSampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
uniform sampler2D pbr_diffuseTransmissionColorSampler;
#endif
#ifdef HAS_MULTISCATTERCOLORMAP
uniform sampler2D pbr_multiscatterColorSampler;
#endif
// Inputs from vertex shader

in vec3 pbr_vPosition;
in vec2 pbr_vUV0;
in vec2 pbr_vUV1;

#ifdef HAS_NORMALS
#ifdef HAS_TANGENTS
in mat3 pbr_vTBN;
#else
in vec3 pbr_vNormal;
#endif
#endif

// Encapsulate the various inputs used by the various functions in the shading equation
// We store values in this struct to simplify the integration of alternative implementations
// of the shading terms, outlined in the Readme.MD Appendix.
struct PBRInfo {
  float NdotL;                  // cos angle between normal and light direction
  float NdotV;                  // cos angle between normal and view direction
  float NdotH;                  // cos angle between normal and half vector
  float LdotH;                  // cos angle between light direction and half vector
  float VdotH;                  // cos angle between view direction and half vector
  float perceptualRoughness;    // roughness value, as authored by the model creator (input to shader)
  float metalness;              // metallic value at the surface
  vec3 reflectance0;            // full reflectance color (normal incidence angle)
  vec3 reflectance90;           // reflectance color at grazing angle
  float alphaRoughness;         // roughness mapped to a more linear change in the roughness (proposed by [2])
  vec3 diffuseColor;            // color contribution from diffuse lighting
  vec3 specularColor;           // color contribution from specular lighting
  vec3 n;                       // normal at surface point
  vec3 v;                       // vector from surface point to camera
  vec3 l;                       // direction from the surface toward the current light
  vec3 h;                       // half vector between the current light and camera
};

const float M_PI = 3.141592653589793;
const float c_MinRoughness = 0.04;

// Widen sub-pixel specular lobes using the screen-space normal footprint.
// This is geometric specular antialiasing: the normal variance is converted
// into an additional squared perceptual roughness before evaluating BRDFs.
float widenSpecularRoughness(float perceptualRoughness, vec3 normal)
{
  vec3 normalDerivativeX = dFdx(normal);
  vec3 normalDerivativeY = dFdy(normal);
  float normalVariance =
    dot(normalDerivativeX, normalDerivativeX) +
    dot(normalDerivativeY, normalDerivativeY);
  float kernelRoughnessSquared = min(2.0 * normalVariance, 1.0);
  return clamp(
    sqrt(perceptualRoughness * perceptualRoughness + kernelRoughnessSquared),
    c_MinRoughness,
    1.0
  );
}

vec3 calculateFinalColor(PBRInfo pbrInfo, vec3 lightColor);

vec4 SRGBtoLINEAR(vec4 srgbIn)
{
#ifdef MANUAL_SRGB
#ifdef SRGB_FAST_APPROXIMATION
  vec3 linOut = pow(srgbIn.xyz,vec3(2.2));
#else // SRGB_FAST_APPROXIMATION
  vec3 bLess = step(vec3(0.04045),srgbIn.xyz);
  vec3 linOut = mix( srgbIn.xyz/vec3(12.92), pow((srgbIn.xyz+vec3(0.055))/vec3(1.055),vec3(2.4)), bLess );
#endif //SRGB_FAST_APPROXIMATION
  return vec4(linOut,srgbIn.w);;
#else //MANUAL_SRGB
  return srgbIn;
#endif //MANUAL_SRGB
}

vec2 getMaterialUV(int uvSet, mat3 uvTransform)
{
  vec2 baseUV = uvSet == 1 ? pbr_vUV1 : pbr_vUV0;
  return (uvTransform * vec3(baseUV, 1.0)).xy;
}

// Build the tangent basis from interpolated attributes or screen-space derivatives.
mat3 getTBN(vec2 uv)
{
#ifndef HAS_TANGENTS
  vec3 pos_dx = dFdx(pbr_vPosition);
  vec3 pos_dy = dFdy(pbr_vPosition);
  vec3 tex_dx = dFdx(vec3(uv, 0.0));
  vec3 tex_dy = dFdy(vec3(uv, 0.0));
  vec3 t = (tex_dy.t * pos_dx - tex_dx.t * pos_dy) / (tex_dx.s * tex_dy.t - tex_dy.s * tex_dx.t);

#ifdef HAS_NORMALS
  vec3 ng = normalize(pbr_vNormal);
#else
  vec3 ng = cross(pos_dx, pos_dy);
#endif

  t = normalize(t - ng * dot(ng, t));
  vec3 b = normalize(cross(ng, t));
  mat3 tbn = mat3(t, b, ng);
#else // HAS_TANGENTS
  mat3 tbn = pbr_vTBN;
#endif

  return tbn;
}

// Find the normal for this fragment, pulling either from a predefined normal map
// or from the interpolated mesh normal and tangent attributes.
vec3 getMappedNormal(sampler2D normalSampler, mat3 tbn, float normalScale, vec2 uv)
{
  vec3 n = texture(normalSampler, uv).rgb;
  return normalize(tbn * ((2.0 * n - 1.0) * vec3(normalScale, normalScale, 1.0)));
}

vec3 getNormal(mat3 tbn, vec2 uv)
{
#ifdef HAS_NORMALMAP
  vec3 n = getMappedNormal(pbr_normalSampler, tbn, pbrMaterial.normalScale, uv);
#else
  // The tbn matrix is linearly interpolated, so we need to re-normalize
  vec3 n = normalize(tbn[2].xyz);
#endif

#ifdef HAS_BUMPMAP
  vec2 bumpUV = getMaterialUV(pbrMaterial.bumpUVSet, pbrMaterial.bumpUVTransform);
  vec2 bumpTexelSize = 1.0 / vec2(textureSize(pbr_bumpSampler, 0));
  float bumpHeight = texture(pbr_bumpSampler, bumpUV).r;
  vec2 bumpGradient = vec2(
    texture(pbr_bumpSampler, bumpUV + vec2(bumpTexelSize.x, 0.0)).r - bumpHeight,
    texture(pbr_bumpSampler, bumpUV + vec2(0.0, bumpTexelSize.y)).r - bumpHeight
  );
  n = normalize(n - pbrMaterial.bumpFactor *
    (tbn[0] * bumpGradient.x + tbn[1] * bumpGradient.y));
#endif

  return n;
}

vec3 getClearcoatNormal(mat3 tbn, vec3 baseNormal, vec2 uv)
{
#ifdef HAS_CLEARCOATNORMALMAP
  return getMappedNormal(pbr_clearcoatNormalSampler, tbn, 1.0, uv);
#else
  return baseNormal;
#endif
}

// Calculation of the lighting contribution from an optional Image Based Light source.
// Precomputed Environment Maps are required uniform inputs and are computed as outlined in [1].
// See our README.md on Environment Maps [3] for additional discussion.
#ifdef USE_IBL
vec3 getIBLContribution(PBRInfo pbrInfo, vec3 n, vec3 reflection)
{
#ifdef USE_SCENE_ENVIRONMENT
  float maximumMipLevel = max(pbrScene.environmentMipCount - 1.0, 0.0);
  float rotationSine = sin(pbrScene.environmentRotation);
  float rotationCosine = cos(pbrScene.environmentRotation);
  mat2 environmentRotation = mat2(rotationCosine, rotationSine, -rotationSine, rotationCosine);
  vec3 environmentNormal = vec3(environmentRotation * n.xz, n.y).xzy;
  vec3 environmentReflection = vec3(environmentRotation * reflection.xz, reflection.y).xzy;
#else
  float maximumMipLevel = 9.0;
  vec3 environmentNormal = n;
  vec3 environmentReflection = reflection;
#endif
  float lod = pbrInfo.perceptualRoughness * maximumMipLevel;
  // retrieve a scale and bias to F0. See [1], Figure 3
  vec4 brdfSample = texture(pbr_brdfLUT,
    vec2(pbrInfo.NdotV, 1.0 - pbrInfo.perceptualRoughness));
  vec4 diffuseSample = texture(pbr_diffuseEnvSampler, environmentNormal);

#ifdef USE_TEX_LOD
  vec4 specularSample = textureLod(pbr_specularEnvSampler, environmentReflection, lod);
#else
  vec4 specularSample = texture(pbr_specularEnvSampler, environmentReflection);
#endif

#ifdef USE_SCENE_ENVIRONMENT
  vec3 brdf = brdfSample.rgb;
  vec3 diffuseLight = diffuseSample.rgb;
  vec3 specularLight = specularSample.rgb;
#else
  vec3 brdf = SRGBtoLINEAR(brdfSample).rgb;
  vec3 diffuseLight = SRGBtoLINEAR(diffuseSample).rgb;
  vec3 specularLight = SRGBtoLINEAR(specularSample).rgb;
#endif

  vec3 diffuse = diffuseLight * pbrInfo.diffuseColor;
  vec3 specular = specularLight * (pbrInfo.specularColor * brdf.x + brdf.y);

  // For presentation, this allows us to disable IBL terms
  diffuse *= pbrMaterial.scaleIBLAmbient.x;
  specular *= pbrMaterial.scaleIBLAmbient.y;

#ifdef USE_SCENE_ENVIRONMENT
  return (diffuse + specular) * max(pbrScene.environmentIntensity, 0.0);
#else
  return diffuse + specular;
#endif
}
#endif

// Basic Lambertian diffuse
// Implementation from Lambert's Photometria https://archive.org/details/lambertsphotome00lambgoog
// See also [1], Equation 1
vec3 diffuse(PBRInfo pbrInfo)
{
  return pbrInfo.diffuseColor / M_PI;
}

// The following equation models the Fresnel reflectance term of the spec equation (aka F())
// Implementation of fresnel from [4], Equation 15
vec3 specularReflection(PBRInfo pbrInfo)
{
  return pbrInfo.reflectance0 +
    (pbrInfo.reflectance90 - pbrInfo.reflectance0) *
    pow(clamp(1.0 - pbrInfo.VdotH, 0.0, 1.0), 5.0);
}

// This calculates the specular geometric attenuation (aka G()),
// where rougher material will reflect less light back to the viewer.
// This implementation is based on [1] Equation 4, and we adopt their modifications to
// alphaRoughness as input as originally proposed in [2].
float geometricOcclusion(PBRInfo pbrInfo)
{
  float NdotL = pbrInfo.NdotL;
  float NdotV = pbrInfo.NdotV;
  float r = pbrInfo.alphaRoughness;

  float attenuationL = 2.0 * NdotL / (NdotL + sqrt(r * r + (1.0 - r * r) * (NdotL * NdotL)));
  float attenuationV = 2.0 * NdotV / (NdotV + sqrt(r * r + (1.0 - r * r) * (NdotV * NdotV)));
  return attenuationL * attenuationV;
}

// The following equation(s) model the distribution of microfacet normals across
// the area being drawn (aka D())
// Implementation from "Average Irregularity Representation of a Roughened Surface
// for Ray Reflection" by T. S. Trowbridge, and K. P. Reitz
// Follows the distribution function recommended in the SIGGRAPH 2013 course notes
// from EPIC Games [1], Equation 3.
float microfacetDistribution(PBRInfo pbrInfo)
{
  float roughnessSq = pbrInfo.alphaRoughness * pbrInfo.alphaRoughness;
  float f = (pbrInfo.NdotH * roughnessSq - pbrInfo.NdotH) * pbrInfo.NdotH + 1.0;
  return roughnessSq / (M_PI * f * f);
}

float maxComponent(vec3 value)
{
  return max(max(value.r, value.g), value.b);
}

float getDielectricF0(float ior)
{
  float clampedIor = max(ior, 1.0);
  float ratio = (clampedIor - 1.0) / (clampedIor + 1.0);
  return ratio * ratio;
}

vec2 normalizeDirection(vec2 direction)
{
  float directionLength = length(direction);
  return directionLength > 0.0001 ? direction / directionLength : vec2(1.0, 0.0);
}

vec2 rotateDirection(vec2 direction, float rotation)
{
  float s = sin(rotation);
  float c = cos(rotation);
  return vec2(direction.x * c - direction.y * s, direction.x * s + direction.y * c);
}

vec3 encodeLinearSRGB(vec3 linearColor)
{
  vec3 positiveColor = max(linearColor, vec3(0.0));
  return mix(
    positiveColor * 12.92,
    1.055 * pow(positiveColor, vec3(1.0 / 2.4)) - 0.055,
    greaterThan(positiveColor, vec3(0.0031308))
  );
}

vec3 toneMapKhronosPBRNeutral(vec3 color)
{
  const float startCompression = 0.76;
  float darkestChannel = min(color.r, min(color.g, color.b));
  float offset = darkestChannel < 0.08
    ? darkestChannel - 6.25 * darkestChannel * darkestChannel
    : 0.04;
  color -= vec3(offset);

  float peak = maxComponent(color);
  if (peak < startCompression) {
    return color;
  }

  float compressionRange = 1.0 - startCompression;
  float compressedPeak = 1.0 - compressionRange * compressionRange /
    (peak + compressionRange - startCompression);
  color *= compressedPeak / max(peak, 0.0001);
  float desaturation = 1.0 - 1.0 / (0.15 * (peak - compressedPeak) + 1.0);
  return mix(color, vec3(compressedPeak), desaturation);
}

vec3 applySceneColorManagement(vec3 sceneColor)
{
#ifdef USE_SCENE_COLOR_MANAGEMENT
  vec3 color = max(sceneColor, vec3(0.0)) * max(pbrScene.exposure, 0.0);
  if (pbrScene.toneMapMode == 1) {
    color /= vec3(1.0) + color;
  } else if (pbrScene.toneMapMode == 2) {
    color = toneMapKhronosPBRNeutral(color);
  } else if (pbrScene.toneMapMode == 3) {
    color = clamp(
      (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14),
      vec3(0.0),
      vec3(1.0)
    );
  }
  return pbrScene.outputEncoding == 0 ? color : encodeLinearSRGB(color);
#else
  return pow(max(sceneColor, vec3(0.0)), vec3(1.0 / 2.2));
#endif
}

float dielectricSchlick(float reflectance, float cosine)
{
  return reflectance + (1.0 - reflectance) * pow(clamp(1.0 - cosine, 0.0, 1.0), 5.0);
}

vec3 evaluateIridescenceSensitivity(float opticalPathDifference, vec3 phaseShift)
{
  float phase = 2.0 * M_PI * opticalPathDifference * 1.0e-9;
  vec3 sensitivity = vec3(5.4856e-13, 4.4201e-13, 5.2481e-13);
  vec3 position = vec3(1.6810e6, 1.7953e6, 2.2084e6);
  vec3 variance = vec3(4.3278e9, 9.3046e9, 6.6121e9);
  vec3 xyz = sensitivity * sqrt(2.0 * M_PI * variance) *
    cos(position * phase + phaseShift) * exp(-phase * phase * variance);
  xyz.x += 9.7470e-14 * sqrt(2.0 * M_PI * 4.5282e9) *
    cos(2.2399e6 * phase + phaseShift.x) * exp(-4.5282e9 * phase * phase);
  xyz /= 1.0685e-7;
  return mat3(
    3.2404542, -0.9692660, 0.0556434,
    -1.5371385, 1.8760108, -0.2040259,
    -0.4985314, 0.0415560, 1.0572252
  ) * xyz;
}

vec3 getIridescenceTint(float iridescence, float thickness, float NdotV, vec3 baseReflectance)
{
  if (iridescence <= 0.0 || thickness <= 0.0) {
    return baseReflectance;
  }

  float filmIor = max(pbrMaterial.iridescenceIor, 1.0);
  float sineSquared = (1.0 - NdotV * NdotV) / (filmIor * filmIor);
  float cosineSquared = 1.0 - sineSquared;
  if (cosineSquared <= 0.0) {
    return mix(baseReflectance, vec3(1.0), iridescence);
  }
  float filmCosine = sqrt(cosineSquared);
  float firstInterfaceReflectance = dielectricSchlick(getDielectricF0(filmIor), NdotV);
  float transmittedEnergy = 1.0 - firstInterfaceReflectance;

  vec3 baseIor = (vec3(1.0) + sqrt(clamp(baseReflectance, vec3(0.0), vec3(0.9999)))) /
    (vec3(1.0) - sqrt(clamp(baseReflectance, vec3(0.0), vec3(0.9999))));
  vec3 secondInterfaceF0 = (baseIor - vec3(filmIor)) / (baseIor + vec3(filmIor));
  secondInterfaceF0 *= secondInterfaceF0;
  vec3 secondInterfaceReflectance = secondInterfaceF0 +
    (vec3(1.0) - secondInterfaceF0) * pow(1.0 - filmCosine, 5.0);
  vec3 phaseShift = vec3(M_PI);
  phaseShift += mix(vec3(0.0), vec3(M_PI), lessThan(baseIor, vec3(filmIor)));
  float opticalPathDifference = 2.0 * filmIor * thickness * filmCosine;
  vec3 combinedReflectance = clamp(
    firstInterfaceReflectance * secondInterfaceReflectance,
    vec3(0.00001),
    vec3(0.9999)
  );
  vec3 recurringAmplitude = sqrt(combinedReflectance);
  vec3 interfaceResponse = transmittedEnergy * transmittedEnergy * secondInterfaceReflectance /
    (vec3(1.0) - combinedReflectance);
  vec3 reflectedSpectrum = vec3(firstInterfaceReflectance) + interfaceResponse;
  vec3 harmonicAmplitude = interfaceResponse - vec3(transmittedEnergy);
  for (int harmonic = 1; harmonic <= 2; harmonic++) {
    harmonicAmplitude *= recurringAmplitude;
    reflectedSpectrum += harmonicAmplitude * 2.0 * evaluateIridescenceSensitivity(
      float(harmonic) * opticalPathDifference,
      float(harmonic) * phaseShift
    );
  }
  return mix(baseReflectance, clamp(reflectedSpectrum, vec3(0.0), vec3(1.0)), iridescence);
}

vec3 getVolumeAttenuation(float thickness)
{
  if (thickness <= 0.0) {
    return vec3(1.0);
  }

  vec3 attenuationCoefficient =
    -log(max(pbrMaterial.attenuationColor, vec3(0.0001))) /
    max(pbrMaterial.attenuationDistance, 0.0001);
  return exp(-attenuationCoefficient * thickness);
}

// KHR_materials_volume_scatter is an active draft. This evaluates a local,
// thickness-aware single-scattering approximation rather than random walk.
vec3 getDiffuseTransmissionAttenuation(
  PBRInfo pbrInfo,
  vec3 multiscatterColor,
  float thickness
)
{
  vec3 volumeAttenuation = getVolumeAttenuation(thickness);
  float scatteringStrength = maxComponent(multiscatterColor);
  if (thickness <= 0.0 || scatteringStrength <= 0.0001) {
    return volumeAttenuation;
  }

  float anisotropy = clamp(pbrMaterial.scatterAnisotropy, -0.95, 0.95);
  float scatteringCosine = clamp(dot(-pbrInfo.v, pbrInfo.l), -1.0, 1.0);
  float phaseDenominator = max(
    1.0 + anisotropy * anisotropy - 2.0 * anisotropy * scatteringCosine,
    0.0001
  );
  float phaseWeight = clamp(
    (1.0 - anisotropy * anisotropy) / pow(phaseDenominator, 1.5),
    0.0,
    4.0
  );
  float scatteringDepth = thickness / max(pbrMaterial.attenuationDistance, 0.0001);
  float scatteringProbability = 1.0 - exp(-scatteringDepth);
  vec3 scatteringColor = clamp(multiscatterColor, vec3(0.0), vec3(1.0));
  return mix(
    volumeAttenuation,
    volumeAttenuation * mix(vec3(1.0), scatteringColor * phaseWeight, scatteringColor),
    scatteringProbability
  );
}

vec3 calculateDiffuseTransmissionLight(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 diffuseTransmissionColor,
  float diffuseTransmission,
  vec3 multiscatterColor,
  float thickness
)
{
  float oppositeHemisphere = max(dot(-pbrInfo.n, pbrInfo.l), 0.0);
  if (oppositeHemisphere <= 0.0 || diffuseTransmission <= 0.0) {
    return vec3(0.0);
  }

  vec3 nonReflectedEnergy = vec3(1.0) - clamp(pbrInfo.reflectance0, vec3(0.0), vec3(1.0));
  vec3 attenuatedColor = getDiffuseTransmissionAttenuation(
    pbrInfo,
    multiscatterColor,
    thickness
  );
  return lightColor * diffuseTransmissionColor * nonReflectedEnergy *
    attenuatedColor * (diffuseTransmission * oppositeHemisphere / M_PI);
}

#ifdef USE_IBL
vec3 calculateDiffuseTransmissionIBL(
  PBRInfo pbrInfo,
  vec3 diffuseTransmissionColor,
  float diffuseTransmission,
  vec3 multiscatterColor,
  float thickness
)
{
  if (diffuseTransmission <= 0.0) {
    return vec3(0.0);
  }

#ifdef USE_SCENE_ENVIRONMENT
  float rotationSine = sin(pbrScene.environmentRotation);
  float rotationCosine = cos(pbrScene.environmentRotation);
  mat2 environmentRotation = mat2(rotationCosine, rotationSine, -rotationSine, rotationCosine);
  vec3 oppositeNormal = vec3(environmentRotation * -pbrInfo.n.xz, -pbrInfo.n.y).xzy;
  vec3 environmentColor = texture(pbr_diffuseEnvSampler, oppositeNormal).rgb *
    max(pbrScene.environmentIntensity, 0.0);
#else
  vec3 environmentColor = SRGBtoLINEAR(texture(pbr_diffuseEnvSampler, -pbrInfo.n)).rgb;
#endif
  vec3 nonReflectedEnergy = vec3(1.0) - clamp(pbrInfo.reflectance0, vec3(0.0), vec3(1.0));
  return environmentColor * diffuseTransmissionColor * nonReflectedEnergy *
    getDiffuseTransmissionAttenuation(pbrInfo, multiscatterColor, thickness) *
    diffuseTransmission * pbrMaterial.scaleIBLAmbient.x;
}
#endif

#ifdef USE_TRANSMISSION_FRAMEBUFFER
vec3 sampleTransmittedSceneColor(
  vec3 position,
  vec3 normal,
  vec3 viewDirection,
  float thickness,
  float perceptualRoughness,
  float indexOfRefraction
)
{
  vec3 refractionDirection = refract(
    -viewDirection,
    normal,
    1.0 / max(indexOfRefraction, 1.0)
  );
  vec3 refractedPosition = position + refractionDirection * thickness;
  vec4 clipPosition = pbrScene.projectionMatrix *
    pbrScene.viewMatrix * vec4(refractedPosition, 1.0);
  vec2 textureCoordinate = clipPosition.xy / max(clipPosition.w, 0.0001) * 0.5 + 0.5;
  textureCoordinate = clamp(textureCoordinate, vec2(0.001), vec2(0.999));

  vec2 blurRadius = perceptualRoughness * perceptualRoughness * 8.0 /
    max(pbrScene.framebufferSize, vec2(1.0));
  vec3 sceneColor = texture(pbr_transmissionFramebufferSampler, textureCoordinate).rgb * 0.4;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate + vec2(blurRadius.x, 0.0)
  ).rgb * 0.15;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate - vec2(blurRadius.x, 0.0)
  ).rgb * 0.15;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate + vec2(0.0, blurRadius.y)
  ).rgb * 0.15;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate - vec2(0.0, blurRadius.y)
  ).rgb * 0.15;
  return max(sceneColor, vec3(0.0));
}

vec3 getTransmittedSceneColor(
  vec3 position,
  vec3 normal,
  vec3 viewDirection,
  float thickness,
  float perceptualRoughness
)
{
  if (pbrMaterial.dispersion <= 0.0) {
    return sampleTransmittedSceneColor(
      position,
      normal,
      viewDirection,
      thickness,
      perceptualRoughness,
      pbrMaterial.ior
    );
  }

  float halfSpread = (max(pbrMaterial.ior, 1.0) - 1.0) * 0.025 * pbrMaterial.dispersion;
  vec3 indicesOfRefraction = max(
    vec3(pbrMaterial.ior - halfSpread, pbrMaterial.ior, pbrMaterial.ior + halfSpread),
    vec3(1.0)
  );
  return vec3(
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.r
    ).r,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.g
    ).g,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.b
    ).b
  );
}
#endif

PBRInfo createClearcoatPBRInfo(PBRInfo basePBRInfo, vec3 clearcoatNormal, float clearcoatRoughness)
{
  float perceptualRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
  float alphaRoughness = perceptualRoughness * perceptualRoughness;
  float NdotV = clamp(abs(dot(clearcoatNormal, basePBRInfo.v)), 0.001, 1.0);

  return PBRInfo(
    basePBRInfo.NdotL,
    NdotV,
    basePBRInfo.NdotH,
    basePBRInfo.LdotH,
    basePBRInfo.VdotH,
    perceptualRoughness,
    0.0,
    vec3(0.04),
    vec3(1.0),
    alphaRoughness,
    vec3(0.0),
    vec3(0.04),
    clearcoatNormal,
    basePBRInfo.v,
    basePBRInfo.l,
    basePBRInfo.h
  );
}

vec3 calculateClearcoatContribution(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 clearcoatNormal,
  float clearcoatFactor,
  float clearcoatRoughness
) {
  if (clearcoatFactor <= 0.0) {
    return vec3(0.0);
  }

  PBRInfo clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return calculateFinalColor(clearcoatPBRInfo, lightColor) * clearcoatFactor;
}

#ifdef USE_IBL
vec3 calculateClearcoatIBLContribution(
  PBRInfo pbrInfo,
  vec3 clearcoatNormal,
  vec3 reflection,
  float clearcoatFactor,
  float clearcoatRoughness
) {
  if (clearcoatFactor <= 0.0) {
    return vec3(0.0);
  }

  PBRInfo clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return getIBLContribution(clearcoatPBRInfo, clearcoatNormal, reflection) * clearcoatFactor;
}
#endif

vec3 calculateSheenContribution(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 sheenColor,
  float sheenRoughness
) {
  if (maxComponent(sheenColor) <= 0.0) {
    return vec3(0.0);
  }

  float alpha = max(sheenRoughness * sheenRoughness, 0.0001);
  float inverseAlpha = 1.0 / alpha;
  float sineSquared = max(1.0 - pbrInfo.NdotH * pbrInfo.NdotH, 0.0);
  float distribution = (2.0 + inverseAlpha) * pow(sineSquared, inverseAlpha * 0.5) /
    (2.0 * M_PI);
  float visibility = 1.0 / max(
    4.0 * (pbrInfo.NdotL + pbrInfo.NdotV - pbrInfo.NdotL * pbrInfo.NdotV),
    0.0001
  );
  return pbrInfo.NdotL * lightColor * sheenColor * distribution * visibility *
    (1.0 - pbrInfo.metalness);
}

vec3 calculateAnisotropicLightColor(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 anisotropyTangent,
  float anisotropyStrength
) {
  if (anisotropyStrength <= 0.0) {
    return calculateFinalColor(pbrInfo, lightColor);
  }

  vec3 anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  float tangentRoughness = mix(
    pbrInfo.alphaRoughness,
    1.0,
    anisotropyStrength * anisotropyStrength
  );
  float bitangentRoughness = clamp(pbrInfo.alphaRoughness, 0.001, 1.0);
  float roughnessProduct = tangentRoughness * bitangentRoughness;
  vec3 distributionVector = vec3(
    bitangentRoughness * dot(anisotropyTangent, pbrInfo.h),
    tangentRoughness * dot(anisotropyBitangent, pbrInfo.h),
    roughnessProduct * pbrInfo.NdotH
  );
  float distributionFactor = roughnessProduct /
    max(dot(distributionVector, distributionVector), 0.000001);
  float distribution = roughnessProduct * distributionFactor * distributionFactor / M_PI;
  float viewMask = pbrInfo.NdotL * length(vec3(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.v),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.v),
    pbrInfo.NdotV
  ));
  float lightMask = pbrInfo.NdotV * length(vec3(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.l),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.l),
    pbrInfo.NdotL
  ));
  float visibility = clamp(0.5 / max(viewMask + lightMask, 0.000001), 0.0, 1.0);
  vec3 fresnel = specularReflection(pbrInfo);
  vec3 diffuseContribution = (vec3(1.0) - fresnel) * diffuse(pbrInfo);
  return pbrInfo.NdotL * lightColor *
    (diffuseContribution + fresnel * distribution * visibility);
}

vec3 getAnisotropicReflection(PBRInfo pbrInfo, vec3 anisotropyTangent, float anisotropyStrength)
{
  if (anisotropyStrength <= 0.0) {
    return -normalize(reflect(pbrInfo.v, pbrInfo.n));
  }
  vec3 anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  vec3 anisotropicNormal = normalize(cross(anisotropyBitangent, pbrInfo.v));
  anisotropicNormal = normalize(cross(anisotropicNormal, anisotropyBitangent));
  float bend = anisotropyStrength * (1.0 - pbrInfo.perceptualRoughness);
  return -normalize(reflect(pbrInfo.v, normalize(mix(pbrInfo.n, anisotropicNormal, bend))));
}

vec3 calculateMaterialLightColor(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 clearcoatNormal,
  float clearcoatFactor,
  float clearcoatRoughness,
  vec3 sheenColor,
  float sheenRoughness,
  vec3 anisotropyTangent,
  float anisotropyStrength
) {
  vec3 color = calculateAnisotropicLightColor(
    pbrInfo,
    lightColor,
    anisotropyTangent,
    anisotropyStrength
  );
  color += calculateClearcoatContribution(
    pbrInfo,
    lightColor,
    clearcoatNormal,
    clearcoatFactor,
    clearcoatRoughness
  );
  color += calculateSheenContribution(pbrInfo, lightColor, sheenColor, sheenRoughness);
  return color;
}

void PBRInfo_setAmbientLight(inout PBRInfo pbrInfo) {
  pbrInfo.NdotL = 1.0;
  pbrInfo.NdotH = 0.0;
  pbrInfo.LdotH = 0.0;
  pbrInfo.VdotH = 1.0;
  pbrInfo.l = pbrInfo.n;
  pbrInfo.h = pbrInfo.n;
}

void PBRInfo_setDirectionalLight(inout PBRInfo pbrInfo, vec3 lightDirection) {
  vec3 n = pbrInfo.n;
  vec3 v = pbrInfo.v;
  vec3 l = normalize(lightDirection);             // Vector from surface point to light
  vec3 h = normalize(l+v);                        // Half vector between both l and v

  pbrInfo.NdotL = clamp(dot(n, l), 0.001, 1.0);
  pbrInfo.NdotH = clamp(dot(n, h), 0.0, 1.0);
  pbrInfo.LdotH = clamp(dot(l, h), 0.0, 1.0);
  pbrInfo.VdotH = clamp(dot(v, h), 0.0, 1.0);
  pbrInfo.l = l;
  pbrInfo.h = h;
}

void PBRInfo_setPointLight(inout PBRInfo pbrInfo, PointLight pointLight) {
  vec3 light_direction = normalize(pointLight.position - pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

void PBRInfo_setSpotLight(inout PBRInfo pbrInfo, SpotLight spotLight) {
  vec3 light_direction = normalize(spotLight.position - pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

vec3 calculateFinalColor(PBRInfo pbrInfo, vec3 lightColor) {
  // Calculate the shading terms for the microfacet specular shading model
  vec3 F = specularReflection(pbrInfo);
  float G = geometricOcclusion(pbrInfo);
  float D = microfacetDistribution(pbrInfo);

  // Calculation of analytical lighting contribution
  vec3 diffuseContrib = (1.0 - F) * diffuse(pbrInfo);
  vec3 specContrib = F * G * D / (4.0 * pbrInfo.NdotL * pbrInfo.NdotV);
  // Obtain final intensity as reflectance (BRDF) scaled by the energy of the light (cosine law)
  return pbrInfo.NdotL * lightColor * (diffuseContrib + specContrib);
}

vec4 pbr_filterColor(vec4 vertexColor)
{
  vec2 baseColorUV = getMaterialUV(pbrMaterial.baseColorUVSet, pbrMaterial.baseColorUVTransform);
  vec2 metallicRoughnessUV = getMaterialUV(
    pbrMaterial.metallicRoughnessUVSet,
    pbrMaterial.metallicRoughnessUVTransform
  );
  vec2 normalUV = getMaterialUV(pbrMaterial.normalUVSet, pbrMaterial.normalUVTransform);
  vec2 occlusionUV = getMaterialUV(pbrMaterial.occlusionUVSet, pbrMaterial.occlusionUVTransform);
  vec2 emissiveUV = getMaterialUV(pbrMaterial.emissiveUVSet, pbrMaterial.emissiveUVTransform);
  vec2 specularColorUV = getMaterialUV(
    pbrMaterial.specularColorUVSet,
    pbrMaterial.specularColorUVTransform
  );
  vec2 specularIntensityUV = getMaterialUV(
    pbrMaterial.specularIntensityUVSet,
    pbrMaterial.specularIntensityUVTransform
  );
  vec2 transmissionUV = getMaterialUV(
    pbrMaterial.transmissionUVSet,
    pbrMaterial.transmissionUVTransform
  );
  vec2 thicknessUV = getMaterialUV(pbrMaterial.thicknessUVSet, pbrMaterial.thicknessUVTransform);
  vec2 clearcoatUV = getMaterialUV(pbrMaterial.clearcoatUVSet, pbrMaterial.clearcoatUVTransform);
  vec2 clearcoatRoughnessUV = getMaterialUV(
    pbrMaterial.clearcoatRoughnessUVSet,
    pbrMaterial.clearcoatRoughnessUVTransform
  );
  vec2 clearcoatNormalUV = getMaterialUV(
    pbrMaterial.clearcoatNormalUVSet,
    pbrMaterial.clearcoatNormalUVTransform
  );
  vec2 sheenColorUV = getMaterialUV(
    pbrMaterial.sheenColorUVSet,
    pbrMaterial.sheenColorUVTransform
  );
  vec2 sheenRoughnessUV = getMaterialUV(
    pbrMaterial.sheenRoughnessUVSet,
    pbrMaterial.sheenRoughnessUVTransform
  );
  vec2 iridescenceUV = getMaterialUV(
    pbrMaterial.iridescenceUVSet,
    pbrMaterial.iridescenceUVTransform
  );
  vec2 iridescenceThicknessUV = getMaterialUV(
    pbrMaterial.iridescenceThicknessUVSet,
    pbrMaterial.iridescenceThicknessUVTransform
  );
  vec2 anisotropyUV = getMaterialUV(
    pbrMaterial.anisotropyUVSet,
    pbrMaterial.anisotropyUVTransform
  );
  vec2 diffuseTransmissionUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionUVSet,
    pbrMaterial.diffuseTransmissionUVTransform
  );
  vec2 diffuseTransmissionColorUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionColorUVSet,
    pbrMaterial.diffuseTransmissionColorUVTransform
  );
  vec2 multiscatterColorUV = getMaterialUV(
    pbrMaterial.multiscatterColorUVSet,
    pbrMaterial.multiscatterColorUVTransform
  );

  // The albedo may be defined from a base texture or a flat color
#ifdef HAS_BASECOLORMAP
  vec4 baseColor =
    SRGBtoLINEAR(texture(pbr_baseColorSampler, baseColorUV)) *
    pbrMaterial.baseColorFactor * vertexColor;
#else
  vec4 baseColor = pbrMaterial.baseColorFactor * vertexColor;
#endif

#ifdef ALPHA_CUTOFF
  if (baseColor.a < pbrMaterial.alphaCutoff) {
    discard;
  }
#endif

  vec3 color = vec3(0, 0, 0);

  float transmission = 0.0;

  if(pbrMaterial.unlit){
    color.rgb = baseColor.rgb;
  }
  else{
    // Metallic and Roughness material properties are packed together
    // In glTF, these factors can be specified by fixed scalar values
    // or from a metallic-roughness map
    float perceptualRoughness = pbrMaterial.metallicRoughnessValues.y;
    float metallic = pbrMaterial.metallicRoughnessValues.x;
#ifdef HAS_METALROUGHNESSMAP
    // Roughness is stored in the 'g' channel, metallic is stored in the 'b' channel.
    // This layout intentionally reserves the 'r' channel for (optional) occlusion map data
    vec4 mrSample = texture(pbr_metallicRoughnessSampler, metallicRoughnessUV);
    perceptualRoughness = mrSample.g * perceptualRoughness;
    metallic = mrSample.b * metallic;
#endif
    perceptualRoughness = clamp(perceptualRoughness, c_MinRoughness, 1.0);
    metallic = clamp(metallic, 0.0, 1.0);
    mat3 tbn = getTBN(normalUV);
    vec3 n = getNormal(tbn, normalUV);                          // normal at surface point
    perceptualRoughness = widenSpecularRoughness(perceptualRoughness, n);
    vec3 v = normalize(pbrProjection.camera - pbr_vPosition);  // Vector from surface point to camera
    float NdotV = clamp(abs(dot(n, v)), 0.001, 1.0);
#ifdef USE_MATERIAL_EXTENSIONS
    bool useExtendedPBR =
      pbrMaterial.specularColorMapEnabled ||
      pbrMaterial.specularIntensityMapEnabled ||
      abs(pbrMaterial.specularIntensityFactor - 1.0) > 0.0001 ||
      maxComponent(abs(pbrMaterial.specularColorFactor - vec3(1.0))) > 0.0001 ||
      abs(pbrMaterial.ior - 1.5) > 0.0001 ||
      pbrMaterial.dispersion > 0.0001 ||
      pbrMaterial.transmissionMapEnabled ||
      pbrMaterial.transmissionFactor > 0.0001 ||
      pbrMaterial.diffuseTransmissionMapEnabled ||
      pbrMaterial.diffuseTransmissionColorMapEnabled ||
      pbrMaterial.diffuseTransmissionFactor > 0.0001 ||
      pbrMaterial.multiscatterColorMapEnabled ||
      maxComponent(pbrMaterial.multiscatterColorFactor) > 0.0001 ||
      pbrMaterial.clearcoatMapEnabled ||
      pbrMaterial.clearcoatRoughnessMapEnabled ||
      pbrMaterial.clearcoatFactor > 0.0001 ||
      pbrMaterial.clearcoatRoughnessFactor > 0.0001 ||
      pbrMaterial.sheenColorMapEnabled ||
      pbrMaterial.sheenRoughnessMapEnabled ||
      maxComponent(pbrMaterial.sheenColorFactor) > 0.0001 ||
      pbrMaterial.sheenRoughnessFactor > 0.0001 ||
      pbrMaterial.iridescenceMapEnabled ||
      pbrMaterial.iridescenceFactor > 0.0001 ||
      abs(pbrMaterial.iridescenceIor - 1.3) > 0.0001 ||
      abs(pbrMaterial.iridescenceThicknessRange.x - 100.0) > 0.0001 ||
      abs(pbrMaterial.iridescenceThicknessRange.y - 400.0) > 0.0001 ||
      pbrMaterial.anisotropyMapEnabled ||
      pbrMaterial.anisotropyStrength > 0.0001 ||
      abs(pbrMaterial.anisotropyRotation) > 0.0001 ||
      length(pbrMaterial.anisotropyDirection - vec2(1.0, 0.0)) > 0.0001;
#else
    bool useExtendedPBR = false;
#endif

    if (!useExtendedPBR) {
      // Keep the baseline metallic-roughness implementation byte-for-byte equivalent in behavior.
      float alphaRoughness = perceptualRoughness * perceptualRoughness;

      vec3 f0 = vec3(0.04);
      vec3 diffuseColor = baseColor.rgb * (vec3(1.0) - f0);
      diffuseColor *= 1.0 - metallic;
      vec3 specularColor = mix(f0, baseColor.rgb, metallic);

      float reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);
      float reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
      vec3 specularEnvironmentR0 = specularColor.rgb;
      vec3 specularEnvironmentR90 = vec3(1.0, 1.0, 1.0) * reflectance90;
      vec3 reflection = -normalize(reflect(v, n));

      PBRInfo pbrInfo = PBRInfo(
        0.0, // NdotL
        NdotV,
        0.0, // NdotH
        0.0, // LdotH
        0.0, // VdotH
        perceptualRoughness,
        metallic,
        specularEnvironmentR0,
        specularEnvironmentR90,
        alphaRoughness,
        diffuseColor,
        specularColor,
        n,
        v,
        n,
        n
      );

#ifdef USE_LIGHTS
      PBRInfo_setAmbientLight(pbrInfo);
      color += calculateFinalColor(pbrInfo, lighting.ambientColor);

      for(int i = 0; i < lighting.directionalLightCount; i++) {
        if (i < lighting.directionalLightCount) {
          PBRInfo_setDirectionalLight(pbrInfo, lighting_getDirectionalLight(i).direction);
          color += calculateFinalColor(pbrInfo, lighting_getDirectionalLight(i).color);
        }
      }

      for(int i = 0; i < lighting.pointLightCount; i++) {
        if (i < lighting.pointLightCount) {
          PBRInfo_setPointLight(pbrInfo, lighting_getPointLight(i));
          float attenuation = getPointLightAttenuation(lighting_getPointLight(i), distance(lighting_getPointLight(i).position, pbr_vPosition));
          color += calculateFinalColor(pbrInfo, lighting_getPointLight(i).color / attenuation);
        }
      }

      for(int i = 0; i < lighting.spotLightCount; i++) {
        if (i < lighting.spotLightCount) {
          PBRInfo_setSpotLight(pbrInfo, lighting_getSpotLight(i));
          float attenuation = getSpotLightAttenuation(lighting_getSpotLight(i), pbr_vPosition);
          color += calculateFinalColor(pbrInfo, lighting_getSpotLight(i).color / attenuation);
        }
      }
#endif

#ifdef USE_IBL
      if (pbrMaterial.IBLenabled) {
        color += getIBLContribution(pbrInfo, n, reflection);
      }
#endif

#ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled) {
        float ao = texture(pbr_occlusionSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
#endif

      vec3 emissive = pbrMaterial.emissiveFactor;
#ifdef HAS_EMISSIVEMAP
      if (pbrMaterial.emissiveMapEnabled) {
        emissive *= SRGBtoLINEAR(texture(pbr_emissiveSampler, emissiveUV)).rgb;
      }
#endif
      color += emissive * pbrMaterial.emissiveStrength;

#ifdef PBR_DEBUG
      color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
      color = mix(color, vec3(metallic), pbrMaterial.scaleDiffBaseMR.z);
      color = mix(color, vec3(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
#endif

      return vec4(applySceneColorManagement(color), baseColor.a);
    }

    float specularIntensity = pbrMaterial.specularIntensityFactor;
#ifdef HAS_SPECULARINTENSITYMAP
    if (pbrMaterial.specularIntensityMapEnabled) {
      specularIntensity *= texture(pbr_specularIntensitySampler, specularIntensityUV).a;
    }
#endif

    vec3 specularFactor = pbrMaterial.specularColorFactor;
#ifdef HAS_SPECULARCOLORMAP
    if (pbrMaterial.specularColorMapEnabled) {
      specularFactor *= SRGBtoLINEAR(texture(pbr_specularColorSampler, specularColorUV)).rgb;
    }
#endif

    transmission = pbrMaterial.transmissionFactor;
#ifdef HAS_TRANSMISSIONMAP
    if (pbrMaterial.transmissionMapEnabled) {
      transmission *= texture(pbr_transmissionSampler, transmissionUV).r;
    }
#endif
    transmission = clamp(transmission * (1.0 - metallic), 0.0, 1.0);
    float thickness = max(pbrMaterial.thicknessFactor, 0.0);
#ifdef HAS_THICKNESSMAP
    thickness *= texture(pbr_thicknessSampler, thicknessUV).g;
#endif

    float diffuseTransmission = clamp(pbrMaterial.diffuseTransmissionFactor, 0.0, 1.0);
#ifdef HAS_DIFFUSETRANSMISSIONMAP
    if (pbrMaterial.diffuseTransmissionMapEnabled) {
      diffuseTransmission *= texture(pbr_diffuseTransmissionSampler, diffuseTransmissionUV).a;
    }
#endif
    diffuseTransmission *= (1.0 - metallic) * (1.0 - transmission);
    vec3 diffuseTransmissionColor = pbrMaterial.diffuseTransmissionColorFactor;
#ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
    if (pbrMaterial.diffuseTransmissionColorMapEnabled) {
      diffuseTransmissionColor *= SRGBtoLINEAR(
        texture(pbr_diffuseTransmissionColorSampler, diffuseTransmissionColorUV)
      ).rgb;
    }
#endif
    vec3 multiscatterColor = pbrMaterial.multiscatterColorFactor;
#ifdef HAS_MULTISCATTERCOLORMAP
    if (pbrMaterial.multiscatterColorMapEnabled) {
      multiscatterColor *= SRGBtoLINEAR(
        texture(pbr_multiscatterColorSampler, multiscatterColorUV)
      ).rgb;
    }
#endif

    float clearcoatFactor = pbrMaterial.clearcoatFactor;
    float clearcoatRoughness = pbrMaterial.clearcoatRoughnessFactor;
#ifdef HAS_CLEARCOATMAP
    if (pbrMaterial.clearcoatMapEnabled) {
      clearcoatFactor *= texture(pbr_clearcoatSampler, clearcoatUV).r;
    }
#endif
#ifdef HAS_CLEARCOATROUGHNESSMAP
    if (pbrMaterial.clearcoatRoughnessMapEnabled) {
      clearcoatRoughness *= texture(pbr_clearcoatRoughnessSampler, clearcoatRoughnessUV).g;
    }
#endif
    clearcoatFactor = clamp(clearcoatFactor, 0.0, 1.0);
    clearcoatRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
    vec3 clearcoatNormal = getClearcoatNormal(getTBN(clearcoatNormalUV), n, clearcoatNormalUV);
    clearcoatRoughness = widenSpecularRoughness(clearcoatRoughness, clearcoatNormal);

    vec3 sheenColor = pbrMaterial.sheenColorFactor;
    float sheenRoughness = pbrMaterial.sheenRoughnessFactor;
#ifdef HAS_SHEENCOLORMAP
    if (pbrMaterial.sheenColorMapEnabled) {
      sheenColor *= SRGBtoLINEAR(texture(pbr_sheenColorSampler, sheenColorUV)).rgb;
    }
#endif
#ifdef HAS_SHEENROUGHNESSMAP
    if (pbrMaterial.sheenRoughnessMapEnabled) {
      sheenRoughness *= texture(pbr_sheenRoughnessSampler, sheenRoughnessUV).a;
    }
#endif
    sheenRoughness = clamp(sheenRoughness, c_MinRoughness, 1.0);

    float iridescence = pbrMaterial.iridescenceFactor;
#ifdef HAS_IRIDESCENCEMAP
    if (pbrMaterial.iridescenceMapEnabled) {
      iridescence *= texture(pbr_iridescenceSampler, iridescenceUV).r;
    }
#endif
    iridescence = clamp(iridescence, 0.0, 1.0);
    float iridescenceThickness = mix(
      pbrMaterial.iridescenceThicknessRange.x,
      pbrMaterial.iridescenceThicknessRange.y,
      0.5
    );
#ifdef HAS_IRIDESCENCETHICKNESSMAP
    iridescenceThickness = mix(
      pbrMaterial.iridescenceThicknessRange.x,
      pbrMaterial.iridescenceThicknessRange.y,
      texture(pbr_iridescenceThicknessSampler, iridescenceThicknessUV).g
    );
#endif

    float anisotropyStrength = clamp(pbrMaterial.anisotropyStrength, 0.0, 1.0);
    vec2 anisotropyDirection = normalizeDirection(pbrMaterial.anisotropyDirection);
#ifdef HAS_ANISOTROPYMAP
    if (pbrMaterial.anisotropyMapEnabled) {
      vec3 anisotropySample = texture(pbr_anisotropySampler, anisotropyUV).rgb;
      anisotropyStrength *= anisotropySample.b;
      vec2 mappedDirection = anisotropySample.rg * 2.0 - 1.0;
      if (length(mappedDirection) > 0.0001) {
        anisotropyDirection = normalize(mappedDirection);
      }
    }
#endif
    anisotropyDirection = rotateDirection(anisotropyDirection, pbrMaterial.anisotropyRotation);
    vec3 anisotropyTangent = normalize(tbn[0] * anisotropyDirection.x + tbn[1] * anisotropyDirection.y);
    if (length(anisotropyTangent) < 0.0001) {
      anisotropyTangent = normalize(tbn[0]);
    }
    // Roughness is authored as perceptual roughness; as is convention,
    // convert to material roughness by squaring the perceptual roughness [2].
    float alphaRoughness = perceptualRoughness * perceptualRoughness;

    float dielectricF0 = getDielectricF0(pbrMaterial.ior);
    vec3 dielectricSpecularF0 = min(
      vec3(dielectricF0) * specularFactor * specularIntensity,
      vec3(1.0)
    );
    dielectricSpecularF0 = getIridescenceTint(
      iridescence,
      iridescenceThickness,
      NdotV,
      dielectricSpecularF0
    );
    vec3 diffuseColor = baseColor.rgb * (vec3(1.0) - dielectricSpecularF0);
    diffuseColor *= (1.0 - metallic) * (1.0 - transmission) * (1.0 - diffuseTransmission);
    vec3 specularColor = mix(dielectricSpecularF0, baseColor.rgb, metallic);

    float clearcoatViewFresnel = dielectricSchlick(
      0.04,
      clamp(abs(dot(clearcoatNormal, v)), 0.0, 1.0)
    );
    float sheenDirectionalAlbedo = maxComponent(sheenColor) *
      (0.157 + 0.343 * (1.0 - NdotV)) * (1.0 - sheenRoughness * 0.5);
    float baseLayerEnergy = (1.0 - clearcoatFactor * clearcoatViewFresnel) *
      (1.0 - clamp(sheenDirectionalAlbedo, 0.0, 1.0));
    diffuseColor *= baseLayerEnergy;
    specularColor *= baseLayerEnergy;

    // Compute reflectance.
    float reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);

    // For typical incident reflectance range (between 4% to 100%) set the grazing
    // reflectance to 100% for typical fresnel effect.
    // For very low reflectance range on highly diffuse objects (below 4%),
    // incrementally reduce grazing reflecance to 0%.
    float reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
    vec3 specularEnvironmentR0 = specularColor.rgb;
    vec3 specularEnvironmentR90 = vec3(1.0, 1.0, 1.0) * reflectance90;
    vec3 reflection = -normalize(reflect(v, n));

    PBRInfo pbrInfo = PBRInfo(
      0.0, // NdotL
      NdotV,
      0.0, // NdotH
      0.0, // LdotH
      0.0, // VdotH
      perceptualRoughness,
      metallic,
      specularEnvironmentR0,
      specularEnvironmentR90,
      alphaRoughness,
      diffuseColor,
      specularColor,
      n,
      v,
      n,
      n
    );


#ifdef USE_LIGHTS
    // Apply ambient light
    PBRInfo_setAmbientLight(pbrInfo);
    color += calculateMaterialLightColor(
      pbrInfo,
      lighting.ambientColor,
      clearcoatNormal,
      clearcoatFactor,
      clearcoatRoughness,
      sheenColor,
      sheenRoughness,
      anisotropyTangent,
      anisotropyStrength
    );

    // Apply directional light
    for(int i = 0; i < lighting.directionalLightCount; i++) {
      if (i < lighting.directionalLightCount) {
        PBRInfo_setDirectionalLight(pbrInfo, lighting_getDirectionalLight(i).direction);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getDirectionalLight(i).color,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getDirectionalLight(i).color,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    // Apply point light
    for(int i = 0; i < lighting.pointLightCount; i++) {
      if (i < lighting.pointLightCount) {
        PBRInfo_setPointLight(pbrInfo, lighting_getPointLight(i));
        float attenuation = getPointLightAttenuation(lighting_getPointLight(i), distance(lighting_getPointLight(i).position, pbr_vPosition));
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getPointLight(i).color / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getPointLight(i).color / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    for(int i = 0; i < lighting.spotLightCount; i++) {
      if (i < lighting.spotLightCount) {
        PBRInfo_setSpotLight(pbrInfo, lighting_getSpotLight(i));
        float attenuation = getSpotLightAttenuation(lighting_getSpotLight(i), pbr_vPosition);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getSpotLight(i).color / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getSpotLight(i).color / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }
#endif

    // Calculate lighting contribution from image based lighting source (IBL)
#ifdef USE_IBL
    if (pbrMaterial.IBLenabled) {
      color += getIBLContribution(
        pbrInfo,
        n,
        getAnisotropicReflection(pbrInfo, anisotropyTangent, anisotropyStrength)
      );
      color += calculateClearcoatIBLContribution(
        pbrInfo,
        clearcoatNormal,
        -normalize(reflect(v, clearcoatNormal)),
        clearcoatFactor,
        clearcoatRoughness
      );
      color += calculateDiffuseTransmissionIBL(
        pbrInfo,
        diffuseTransmissionColor,
        diffuseTransmission,
        multiscatterColor,
        thickness
      );
      color += sheenColor * pbrMaterial.scaleIBLAmbient.x * (1.0 - sheenRoughness) * 0.25;
    }
#endif

 // Apply optional PBR terms for additional (optional) shading
#ifdef HAS_OCCLUSIONMAP
    if (pbrMaterial.occlusionMapEnabled) {
      float ao = texture(pbr_occlusionSampler, occlusionUV).r;
      color = mix(color, color * ao, pbrMaterial.occlusionStrength);
    }
#endif

    vec3 emissive = pbrMaterial.emissiveFactor;
#ifdef HAS_EMISSIVEMAP
    if (pbrMaterial.emissiveMapEnabled) {
      emissive *= SRGBtoLINEAR(texture(pbr_emissiveSampler, emissiveUV)).rgb;
    }
#endif
    color += emissive * pbrMaterial.emissiveStrength;

    if (transmission > 0.0) {
#ifdef USE_TRANSMISSION_FRAMEBUFFER
      float dielectricFresnel = getDielectricF0(pbrMaterial.ior);
      float transmissionFresnel = dielectricFresnel +
        (1.0 - dielectricFresnel) * pow(1.0 - NdotV, 5.0);
      vec3 transmittedColor = getTransmittedSceneColor(
        pbr_vPosition,
        n,
        v,
        thickness,
        perceptualRoughness
      );
      color += transmittedColor * getVolumeAttenuation(thickness) *
        transmission * (1.0 - transmissionFresnel);
#else
      color = mix(color, color * getVolumeAttenuation(thickness), transmission);
#endif
    }

    // This section uses mix to override final color for reference app visualization
    // of various parameters in the lighting equation.
#ifdef PBR_DEBUG
    // TODO: Figure out how to debug multiple lights

    // color = mix(color, F, pbr_scaleFGDSpec.x);
    // color = mix(color, vec3(G), pbr_scaleFGDSpec.y);
    // color = mix(color, vec3(D), pbr_scaleFGDSpec.z);
    // color = mix(color, specContrib, pbr_scaleFGDSpec.w);

    // color = mix(color, diffuseContrib, pbr_scaleDiffBaseMR.x);
    color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
    color = mix(color, vec3(metallic), pbrMaterial.scaleDiffBaseMR.z);
    color = mix(color, vec3(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
#endif

  }

#ifdef USE_TRANSMISSION_FRAMEBUFFER
  float alpha = clamp(baseColor.a, 0.0, 1.0);
#else
  float alpha = clamp(baseColor.a * (1.0 - transmission), 0.0, 1.0);
#endif
  return vec4(applySceneColorManagement(color), alpha);
}
`,Kr=`struct PBRFragmentInputs {
  pbr_vPosition: vec3f,
  pbr_vUV0: vec2f,
  pbr_vUV1: vec2f,
  pbr_vTBN: mat3x3f,
  pbr_vNormal: vec3f
};

var<private> fragmentInputs: PBRFragmentInputs;

fn pbr_setPositionNormalTangentUV(
  position: vec4f,
  normal: vec4f,
  tangent: vec4f,
  uv0: vec2f,
  uv1: vec2f
)
{
  var pos: vec4f = pbrProjection.modelMatrix * position;
  fragmentInputs.pbr_vPosition = pos.xyz / pos.w;
  fragmentInputs.pbr_vNormal = vec3f(0.0, 0.0, 1.0);
  fragmentInputs.pbr_vTBN = mat3x3f(
    vec3f(1.0, 0.0, 0.0),
    vec3f(0.0, 1.0, 0.0),
    vec3f(0.0, 0.0, 1.0)
  );
  fragmentInputs.pbr_vUV0 = vec2f(0.0, 0.0);
  fragmentInputs.pbr_vUV1 = uv1;

#ifdef HAS_NORMALS
  let normalW: vec3f = normalize((pbrProjection.normalMatrix * vec4f(normal.xyz, 0.0)).xyz);
  fragmentInputs.pbr_vNormal = normalW;
#ifdef HAS_TANGENTS
  let tangentW: vec3f = normalize((pbrProjection.modelMatrix * vec4f(tangent.xyz, 0.0)).xyz);
  let bitangentW: vec3f = cross(normalW, tangentW) * tangent.w;
  fragmentInputs.pbr_vTBN = mat3x3f(tangentW, bitangentW, normalW);
#endif
#endif

#ifdef HAS_UV
  fragmentInputs.pbr_vUV0 = uv0;
#endif
}

struct pbrMaterialUniforms {
  // Material is unlit
  unlit: u32,

  // Base color map
  baseColorMapEnabled: u32,
  baseColorFactor: vec4f,

  normalMapEnabled : u32,
  normalScale: f32,  // #ifdef HAS_NORMALMAP

  emissiveMapEnabled: u32,
  emissiveFactor: vec3f, // #ifdef HAS_EMISSIVEMAP

  metallicRoughnessValues: vec2f,
  metallicRoughnessMapEnabled: u32,

  occlusionMapEnabled: i32,
  occlusionStrength: f32, // #ifdef HAS_OCCLUSIONMAP
  
  alphaCutoffEnabled: i32,
  alphaCutoff: f32, // #ifdef ALPHA_CUTOFF

  specularColorFactor: vec3f,
  specularIntensityFactor: f32,
  specularColorMapEnabled: i32,
  specularIntensityMapEnabled: i32,

  ior: f32,

  transmissionFactor: f32,
  transmissionMapEnabled: i32,

  thicknessFactor: f32,
  attenuationDistance: f32,
  attenuationColor: vec3f,

  clearcoatFactor: f32,
  clearcoatRoughnessFactor: f32,
  clearcoatMapEnabled: i32,
  clearcoatRoughnessMapEnabled: i32,

  sheenColorFactor: vec3f,
  sheenRoughnessFactor: f32,
  sheenColorMapEnabled: i32,
  sheenRoughnessMapEnabled: i32,

  iridescenceFactor: f32,
  iridescenceIor: f32,
  iridescenceThicknessRange: vec2f,
  iridescenceMapEnabled: i32,

  anisotropyStrength: f32,
  anisotropyRotation: f32,
  anisotropyDirection: vec2f,
  anisotropyMapEnabled: i32,

  emissiveStrength: f32,
  dispersion: f32,
  
  // IBL
  IBLenabled: i32,
  scaleIBLAmbient: vec2f, // #ifdef USE_IBL
  
  // debugging flags used for shader output of intermediate PBR variables
  // #ifdef PBR_DEBUG
  scaleDiffBaseMR: vec4f,
  scaleFGDSpec: vec4f,
  // #endif

  baseColorUVSet: i32,
  baseColorUVTransform: mat3x3f,
  metallicRoughnessUVSet: i32,
  metallicRoughnessUVTransform: mat3x3f,
  normalUVSet: i32,
  normalUVTransform: mat3x3f,
  occlusionUVSet: i32,
  occlusionUVTransform: mat3x3f,
  emissiveUVSet: i32,
  emissiveUVTransform: mat3x3f,
  specularColorUVSet: i32,
  specularColorUVTransform: mat3x3f,
  specularIntensityUVSet: i32,
  specularIntensityUVTransform: mat3x3f,
  transmissionUVSet: i32,
  transmissionUVTransform: mat3x3f,
  thicknessUVSet: i32,
  thicknessUVTransform: mat3x3f,
  clearcoatUVSet: i32,
  clearcoatUVTransform: mat3x3f,
  clearcoatRoughnessUVSet: i32,
  clearcoatRoughnessUVTransform: mat3x3f,
  clearcoatNormalUVSet: i32,
  clearcoatNormalUVTransform: mat3x3f,
  sheenColorUVSet: i32,
  sheenColorUVTransform: mat3x3f,
  sheenRoughnessUVSet: i32,
  sheenRoughnessUVTransform: mat3x3f,
  iridescenceUVSet: i32,
  iridescenceUVTransform: mat3x3f,
  iridescenceThicknessUVSet: i32,
  iridescenceThicknessUVTransform: mat3x3f,
  anisotropyUVSet: i32,
  anisotropyUVTransform: mat3x3f,

  bumpFactor: f32,
  bumpMapEnabled: i32,
  diffuseTransmissionFactor: f32,
  diffuseTransmissionMapEnabled: i32,
  diffuseTransmissionColorFactor: vec3f,
  diffuseTransmissionColorMapEnabled: i32,
  multiscatterColorFactor: vec3f,
  multiscatterColorMapEnabled: i32,
  scatterAnisotropy: f32,

  bumpUVSet: i32,
  bumpUVTransform: mat3x3f,
  diffuseTransmissionUVSet: i32,
  diffuseTransmissionUVTransform: mat3x3f,
  diffuseTransmissionColorUVSet: i32,
  diffuseTransmissionColorUVTransform: mat3x3f,
  multiscatterColorUVSet: i32,
  multiscatterColorUVTransform: mat3x3f,
}

@group(3) @binding(auto) var<uniform> pbrMaterial : pbrMaterialUniforms;

// Samplers
#ifdef HAS_BASECOLORMAP
@group(3) @binding(auto) var pbr_baseColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_baseColorSamplerSampler: sampler;
#endif
#ifdef HAS_NORMALMAP
@group(3) @binding(auto) var pbr_normalSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_normalSamplerSampler: sampler;
#endif
#ifdef HAS_EMISSIVEMAP
@group(3) @binding(auto) var pbr_emissiveSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_emissiveSamplerSampler: sampler;
#endif
#ifdef HAS_METALROUGHNESSMAP
@group(3) @binding(auto) var pbr_metallicRoughnessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_metallicRoughnessSamplerSampler: sampler;
#endif
#ifdef HAS_OCCLUSIONMAP
@group(3) @binding(auto) var pbr_occlusionSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_occlusionSamplerSampler: sampler;
#endif
#ifdef HAS_SPECULARCOLORMAP
@group(3) @binding(auto) var pbr_specularColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_specularColorSamplerSampler: sampler;
#endif
#ifdef HAS_SPECULARINTENSITYMAP
@group(3) @binding(auto) var pbr_specularIntensitySampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_specularIntensitySamplerSampler: sampler;
#endif
#ifdef HAS_TRANSMISSIONMAP
@group(3) @binding(auto) var pbr_transmissionSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_transmissionSamplerSampler: sampler;
#endif
#ifdef HAS_THICKNESSMAP
@group(3) @binding(auto) var pbr_thicknessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_thicknessSamplerSampler: sampler;
#endif
#ifdef HAS_CLEARCOATMAP
@group(3) @binding(auto) var pbr_clearcoatSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_clearcoatSamplerSampler: sampler;
#endif
#ifdef HAS_CLEARCOATROUGHNESSMAP
@group(3) @binding(auto) var pbr_clearcoatRoughnessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_clearcoatRoughnessSamplerSampler: sampler;
#endif
#ifdef HAS_CLEARCOATNORMALMAP
@group(3) @binding(auto) var pbr_clearcoatNormalSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_clearcoatNormalSamplerSampler: sampler;
#endif
#ifdef HAS_SHEENCOLORMAP
@group(3) @binding(auto) var pbr_sheenColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_sheenColorSamplerSampler: sampler;
#endif
#ifdef HAS_SHEENROUGHNESSMAP
@group(3) @binding(auto) var pbr_sheenRoughnessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_sheenRoughnessSamplerSampler: sampler;
#endif
#ifdef HAS_IRIDESCENCEMAP
@group(3) @binding(auto) var pbr_iridescenceSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_iridescenceSamplerSampler: sampler;
#endif
#ifdef HAS_IRIDESCENCETHICKNESSMAP
@group(3) @binding(auto) var pbr_iridescenceThicknessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_iridescenceThicknessSamplerSampler: sampler;
#endif
#ifdef HAS_ANISOTROPYMAP
@group(3) @binding(auto) var pbr_anisotropySampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_anisotropySamplerSampler: sampler;
#endif
#ifdef HAS_BUMPMAP
@group(3) @binding(auto) var pbr_bumpSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_bumpSamplerSampler: sampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONMAP
@group(3) @binding(auto) var pbr_diffuseTransmissionSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_diffuseTransmissionSamplerSampler: sampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
@group(3) @binding(auto) var pbr_diffuseTransmissionColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_diffuseTransmissionColorSamplerSampler: sampler;
#endif
#ifdef HAS_MULTISCATTERCOLORMAP
@group(3) @binding(auto) var pbr_multiscatterColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_multiscatterColorSamplerSampler: sampler;
#endif
// Encapsulate the various inputs used by the various functions in the shading equation
// We store values in this struct to simplify the integration of alternative implementations
// of the shading terms, outlined in the Readme.MD Appendix.
struct PBRInfo {
  NdotL: f32,                  // cos angle between normal and light direction
  NdotV: f32,                  // cos angle between normal and view direction
  NdotH: f32,                  // cos angle between normal and half vector
  LdotH: f32,                  // cos angle between light direction and half vector
  VdotH: f32,                  // cos angle between view direction and half vector
  perceptualRoughness: f32,    // roughness value, as authored by the model creator (input to shader)
  metalness: f32,              // metallic value at the surface
  reflectance0: vec3f,            // full reflectance color (normal incidence angle)
  reflectance90: vec3f,           // reflectance color at grazing angle
  alphaRoughness: f32,         // roughness mapped to a more linear change in the roughness (proposed by [2])
  diffuseColor: vec3f,            // color contribution from diffuse lighting
  specularColor: vec3f,           // color contribution from specular lighting
  n: vec3f,                       // normal at surface point
  v: vec3f,                       // vector from surface point to camera
  l: vec3f,                       // direction from the surface toward the current light
  h: vec3f                        // half vector between the current light and camera
};

const M_PI = 3.141592653589793;
const c_MinRoughness = 0.04;

// Widen sub-pixel specular lobes using the screen-space normal footprint.
// This is geometric specular antialiasing: the normal variance is converted
// into an additional squared perceptual roughness before evaluating BRDFs.
fn widenSpecularRoughness(perceptualRoughness: f32, normal: vec3f) -> f32 {
  let normalDerivativeX = dpdx(normal);
  let normalDerivativeY = dpdy(normal);
  let normalVariance =
    dot(normalDerivativeX, normalDerivativeX) +
    dot(normalDerivativeY, normalDerivativeY);
  let kernelRoughnessSquared = min(2.0 * normalVariance, 1.0);
  return clamp(
    sqrt(perceptualRoughness * perceptualRoughness + kernelRoughnessSquared),
    c_MinRoughness,
    1.0
  );
}

fn SRGBtoLINEAR(srgbIn: vec4f ) -> vec4f
{
  var linOut: vec3f = srgbIn.xyz;
#ifdef MANUAL_SRGB
  let bLess: vec3f = step(vec3f(0.04045), srgbIn.xyz);
  linOut = mix(
    srgbIn.xyz / vec3f(12.92),
    pow((srgbIn.xyz + vec3f(0.055)) / vec3f(1.055), vec3f(2.4)),
    bLess
  );
#ifdef SRGB_FAST_APPROXIMATION
  linOut = pow(srgbIn.xyz, vec3f(2.2));
#endif
#endif
  return vec4f(linOut, srgbIn.w);
}

fn getMaterialUV(uvSet: i32, uvTransform: mat3x3f) -> vec2f
{
  var baseUV = fragmentInputs.pbr_vUV0;
  if (uvSet == 1) {
    baseUV = fragmentInputs.pbr_vUV1;
  }
  return (uvTransform * vec3f(baseUV, 1.0)).xy;
}

// Build the tangent basis from interpolated attributes or screen-space derivatives.
fn getTBN(uv: vec2f) -> mat3x3f
{
  let pos_dx: vec3f = dpdx(fragmentInputs.pbr_vPosition);
  let pos_dy: vec3f = dpdy(fragmentInputs.pbr_vPosition);
  let tex_dx: vec3f = dpdx(vec3f(uv, 0.0));
  let tex_dy: vec3f = dpdy(vec3f(uv, 0.0));
  var t: vec3f = (tex_dy.y * pos_dx - tex_dx.y * pos_dy) / (tex_dx.x * tex_dy.y - tex_dy.x * tex_dx.y);

  var ng: vec3f = cross(pos_dy, pos_dx);
#ifdef HAS_NORMALS
  ng = normalize(fragmentInputs.pbr_vNormal);
#endif
  t = normalize(t - ng * dot(ng, t));
  var b: vec3f = normalize(cross(ng, t));
  var tbn: mat3x3f = mat3x3f(t, b, ng);
#ifdef HAS_TANGENTS
  tbn = fragmentInputs.pbr_vTBN;
#endif

  return tbn;
}

// Find the normal for this fragment, pulling either from a predefined normal map
// or from the interpolated mesh normal and tangent attributes.
fn getMappedNormal(
  normalSampler: texture_2d<f32>,
  normalSamplerBinding: sampler,
  tbn: mat3x3f,
  normalScale: f32,
  uv: vec2f
) -> vec3f
{
  let n = textureSample(normalSampler, normalSamplerBinding, uv).rgb;
  return normalize(tbn * ((2.0 * n - 1.0) * vec3f(normalScale, normalScale, 1.0)));
}

fn getNormal(tbn: mat3x3f, uv: vec2f) -> vec3f
{
  // The tbn matrix is linearly interpolated, so we need to re-normalize
  var n: vec3f = normalize(tbn[2].xyz);
#ifdef HAS_NORMALMAP
  n = getMappedNormal(
    pbr_normalSampler,
    pbr_normalSamplerSampler,
    tbn,
    pbrMaterial.normalScale,
    uv
  );
#endif

#ifdef HAS_BUMPMAP
  let bumpUV = getMaterialUV(pbrMaterial.bumpUVSet, pbrMaterial.bumpUVTransform);
  let bumpTexelSize = 1.0 / vec2f(textureDimensions(pbr_bumpSampler, 0));
  let bumpHeight = textureSample(pbr_bumpSampler, pbr_bumpSamplerSampler, bumpUV).r;
  let bumpGradient = vec2f(
    textureSample(
      pbr_bumpSampler,
      pbr_bumpSamplerSampler,
      bumpUV + vec2f(bumpTexelSize.x, 0.0)
    ).r - bumpHeight,
    textureSample(
      pbr_bumpSampler,
      pbr_bumpSamplerSampler,
      bumpUV + vec2f(0.0, bumpTexelSize.y)
    ).r - bumpHeight
  );
  n = normalize(n - pbrMaterial.bumpFactor *
    (tbn[0] * bumpGradient.x + tbn[1] * bumpGradient.y));
#endif

  return n;
}

fn getClearcoatNormal(tbn: mat3x3f, baseNormal: vec3f, uv: vec2f) -> vec3f
{
#ifdef HAS_CLEARCOATNORMALMAP
  return getMappedNormal(
    pbr_clearcoatNormalSampler,
    pbr_clearcoatNormalSamplerSampler,
    tbn,
    1.0,
    uv
  );
#else
  return baseNormal;
#endif
}

// Calculation of the lighting contribution from an optional Image Based Light source.
// Precomputed Environment Maps are required uniform inputs and are computed as outlined in [1].
// See our README.md on Environment Maps [3] for additional discussion.
#ifdef USE_IBL
fn getIBLContribution(pbrInfo: PBRInfo, n: vec3f, reflection: vec3f) -> vec3f
{
#ifdef USE_SCENE_ENVIRONMENT
  let maximumMipLevel = max(pbrScene.environmentMipCount - 1.0, 0.0);
  let rotationSine = sin(pbrScene.environmentRotation);
  let rotationCosine = cos(pbrScene.environmentRotation);
  let environmentRotation = mat2x2f(
    vec2f(rotationCosine, rotationSine),
    vec2f(-rotationSine, rotationCosine)
  );
  let rotatedNormal = environmentRotation * n.xz;
  let rotatedReflection = environmentRotation * reflection.xz;
  let environmentNormal = vec3f(rotatedNormal.x, n.y, rotatedNormal.y);
  let environmentReflection = vec3f(rotatedReflection.x, reflection.y, rotatedReflection.y);
#else
  let maximumMipLevel = 9.0;
  let environmentNormal = n;
  let environmentReflection = reflection;
#endif
  let lod = pbrInfo.perceptualRoughness * maximumMipLevel;
  // retrieve a scale and bias to F0. See [1], Figure 3
  let brdfSample = textureSampleLevel(
    pbr_brdfLUT,
    pbr_brdfLUTSampler,
    vec2f(pbrInfo.NdotV, 1.0 - pbrInfo.perceptualRoughness),
    0.0
  );
  let diffuseSample = textureSampleLevel(
    pbr_diffuseEnvSampler,
    pbr_diffuseEnvSamplerSampler,
    environmentNormal,
    0.0
  );
  var specularSample = textureSampleLevel(
    pbr_specularEnvSampler,
    pbr_specularEnvSamplerSampler,
    environmentReflection,
    0.0
  );
#ifdef USE_TEX_LOD
  specularSample = textureSampleLevel(
    pbr_specularEnvSampler,
    pbr_specularEnvSamplerSampler,
    environmentReflection,
    lod
  );
#endif

#ifdef USE_SCENE_ENVIRONMENT
  let brdf = brdfSample.rgb;
  let diffuseLight = diffuseSample.rgb;
  let specularLight = specularSample.rgb;
#else
  let brdf = SRGBtoLINEAR(brdfSample).rgb;
  let diffuseLight = SRGBtoLINEAR(diffuseSample).rgb;
  let specularLight = SRGBtoLINEAR(specularSample).rgb;
#endif

  let diffuse = diffuseLight * pbrInfo.diffuseColor * pbrMaterial.scaleIBLAmbient.x;
  let specular =
    specularLight * (pbrInfo.specularColor * brdf.x + brdf.y) * pbrMaterial.scaleIBLAmbient.y;

#ifdef USE_SCENE_ENVIRONMENT
  return (diffuse + specular) * max(pbrScene.environmentIntensity, 0.0);
#else
  return diffuse + specular;
#endif
}
#endif

// Basic Lambertian diffuse
// Implementation from Lambert's Photometria https://archive.org/details/lambertsphotome00lambgoog
// See also [1], Equation 1
fn diffuse(pbrInfo: PBRInfo) -> vec3<f32> {
  return pbrInfo.diffuseColor / M_PI;
}

// The following equation models the Fresnel reflectance term of the spec equation (aka F())
// Implementation of fresnel from [4], Equation 15
fn specularReflection(pbrInfo: PBRInfo) -> vec3<f32> {
  return pbrInfo.reflectance0 +
    (pbrInfo.reflectance90 - pbrInfo.reflectance0) *
    pow(clamp(1.0 - pbrInfo.VdotH, 0.0, 1.0), 5.0);
}

// This calculates the specular geometric attenuation (aka G()),
// where rougher material will reflect less light back to the viewer.
// This implementation is based on [1] Equation 4, and we adopt their modifications to
// alphaRoughness as input as originally proposed in [2].
fn geometricOcclusion(pbrInfo: PBRInfo) -> f32 {
  let NdotL: f32 = pbrInfo.NdotL;
  let NdotV: f32 = pbrInfo.NdotV;
  let r: f32 = pbrInfo.alphaRoughness;

  let attenuationL = 2.0 * NdotL / (NdotL + sqrt(r * r + (1.0 - r * r) * (NdotL * NdotL)));
  let attenuationV = 2.0 * NdotV / (NdotV + sqrt(r * r + (1.0 - r * r) * (NdotV * NdotV)));
  return attenuationL * attenuationV;
}

// The following equation(s) model the distribution of microfacet normals across
// the area being drawn (aka D())
// Implementation from "Average Irregularity Representation of a Roughened Surface
// for Ray Reflection" by T. S. Trowbridge, and K. P. Reitz
// Follows the distribution function recommended in the SIGGRAPH 2013 course notes
// from EPIC Games [1], Equation 3.
fn microfacetDistribution(pbrInfo: PBRInfo) -> f32 {
  let roughnessSq = pbrInfo.alphaRoughness * pbrInfo.alphaRoughness;
  let f = (pbrInfo.NdotH * roughnessSq - pbrInfo.NdotH) * pbrInfo.NdotH + 1.0;
  return roughnessSq / (M_PI * f * f);
}

fn maxComponent(value: vec3f) -> f32 {
  return max(max(value.r, value.g), value.b);
}

fn getDielectricF0(ior: f32) -> f32 {
  let clampedIor = max(ior, 1.0);
  let ratio = (clampedIor - 1.0) / (clampedIor + 1.0);
  return ratio * ratio;
}

fn normalizeDirection(direction: vec2f) -> vec2f {
  let directionLength = length(direction);
  if (directionLength > 0.0001) {
    return direction / directionLength;
  }

  return vec2f(1.0, 0.0);
}

fn rotateDirection(direction: vec2f, rotation: f32) -> vec2f {
  let s = sin(rotation);
  let c = cos(rotation);
  return vec2f(direction.x * c - direction.y * s, direction.x * s + direction.y * c);
}

fn encodeLinearSRGB(linearColor: vec3f) -> vec3f {
  let positiveColor = max(linearColor, vec3f(0.0));
  return select(
    positiveColor * 12.92,
    1.055 * pow(positiveColor, vec3f(1.0 / 2.4)) - 0.055,
    positiveColor > vec3f(0.0031308)
  );
}

fn toneMapKhronosPBRNeutral(inputColor: vec3f) -> vec3f {
  let startCompression = 0.76;
  let darkestChannel = min(inputColor.r, min(inputColor.g, inputColor.b));
  let offset = select(
    0.04,
    darkestChannel - 6.25 * darkestChannel * darkestChannel,
    darkestChannel < 0.08
  );
  var color = inputColor - vec3f(offset);
  let peak = maxComponent(color);
  if (peak < startCompression) {
    return color;
  }

  let compressionRange = 1.0 - startCompression;
  let compressedPeak = 1.0 - compressionRange * compressionRange /
    (peak + compressionRange - startCompression);
  color *= compressedPeak / max(peak, 0.0001);
  let desaturation = 1.0 - 1.0 / (0.15 * (peak - compressedPeak) + 1.0);
  return mix(color, vec3f(compressedPeak), desaturation);
}

fn applySceneColorManagement(sceneColor: vec3f) -> vec3f {
#ifdef USE_SCENE_COLOR_MANAGEMENT
  var color = max(sceneColor, vec3f(0.0)) * max(pbrScene.exposure, 0.0);
  if (pbrScene.toneMapMode == 1) {
    color /= vec3f(1.0) + color;
  } else if (pbrScene.toneMapMode == 2) {
    color = toneMapKhronosPBRNeutral(color);
  } else if (pbrScene.toneMapMode == 3) {
    color = clamp(
      (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14),
      vec3f(0.0),
      vec3f(1.0)
    );
  }
  if (pbrScene.outputEncoding == 0) {
    return color;
  }
  return encodeLinearSRGB(color);
#else
  return pow(max(sceneColor, vec3f(0.0)), vec3f(1.0 / 2.2));
#endif
}

fn dielectricSchlick(reflectance: f32, cosine: f32) -> f32 {
  return reflectance + (1.0 - reflectance) * pow(clamp(1.0 - cosine, 0.0, 1.0), 5.0);
}

fn evaluateIridescenceSensitivity(opticalPathDifference: f32, phaseShift: vec3f) -> vec3f {
  let phase = 2.0 * M_PI * opticalPathDifference * 1.0e-9;
  let sensitivity = vec3f(5.4856e-13, 4.4201e-13, 5.2481e-13);
  let position = vec3f(1.6810e6, 1.7953e6, 2.2084e6);
  let variance = vec3f(4.3278e9, 9.3046e9, 6.6121e9);
  var xyz = sensitivity * sqrt(2.0 * M_PI * variance) *
    cos(position * phase + phaseShift) * exp(-phase * phase * variance);
  xyz.x += 9.7470e-14 * sqrt(2.0 * M_PI * 4.5282e9) *
    cos(2.2399e6 * phase + phaseShift.x) * exp(-4.5282e9 * phase * phase);
  xyz /= 1.0685e-7;
  return mat3x3f(
    vec3f(3.2404542, -0.9692660, 0.0556434),
    vec3f(-1.5371385, 1.8760108, -0.2040259),
    vec3f(-0.4985314, 0.0415560, 1.0572252)
  ) * xyz;
}

fn getIridescenceTint(
  iridescence: f32,
  thickness: f32,
  NdotV: f32,
  baseReflectance: vec3f
) -> vec3f {
  if (iridescence <= 0.0 || thickness <= 0.0) {
    return baseReflectance;
  }

  let filmIor = max(pbrMaterial.iridescenceIor, 1.0);
  let sineSquared = (1.0 - NdotV * NdotV) / (filmIor * filmIor);
  let cosineSquared = 1.0 - sineSquared;
  if (cosineSquared <= 0.0) {
    return mix(baseReflectance, vec3f(1.0), iridescence);
  }
  let filmCosine = sqrt(cosineSquared);
  let firstInterfaceReflectance = dielectricSchlick(getDielectricF0(filmIor), NdotV);
  let transmittedEnergy = 1.0 - firstInterfaceReflectance;
  let squareRootReflectance = sqrt(clamp(baseReflectance, vec3f(0.0), vec3f(0.9999)));
  let baseIor = (vec3f(1.0) + squareRootReflectance) /
    (vec3f(1.0) - squareRootReflectance);
  var secondInterfaceF0 = (baseIor - vec3f(filmIor)) / (baseIor + vec3f(filmIor));
  secondInterfaceF0 *= secondInterfaceF0;
  let secondInterfaceReflectance = secondInterfaceF0 +
    (vec3f(1.0) - secondInterfaceF0) * pow(1.0 - filmCosine, 5.0);
  let phaseShift = vec3f(M_PI) + select(
    vec3f(0.0),
    vec3f(M_PI),
    baseIor < vec3f(filmIor)
  );
  let opticalPathDifference = 2.0 * filmIor * thickness * filmCosine;
  let combinedReflectance = clamp(
    firstInterfaceReflectance * secondInterfaceReflectance,
    vec3f(0.00001),
    vec3f(0.9999)
  );
  let recurringAmplitude = sqrt(combinedReflectance);
  let interfaceResponse = transmittedEnergy * transmittedEnergy * secondInterfaceReflectance /
    (vec3f(1.0) - combinedReflectance);
  var reflectedSpectrum = vec3f(firstInterfaceReflectance) + interfaceResponse;
  var harmonicAmplitude = interfaceResponse - vec3f(transmittedEnergy);
  for (var harmonic = 1; harmonic <= 2; harmonic++) {
    harmonicAmplitude *= recurringAmplitude;
    reflectedSpectrum += harmonicAmplitude * 2.0 * evaluateIridescenceSensitivity(
      f32(harmonic) * opticalPathDifference,
      f32(harmonic) * phaseShift
    );
  }
  return mix(baseReflectance, clamp(reflectedSpectrum, vec3f(0.0), vec3f(1.0)), iridescence);
}

fn getVolumeAttenuation(thickness: f32) -> vec3f {
  if (thickness <= 0.0) {
    return vec3f(1.0);
  }

  let attenuationCoefficient =
    -log(max(pbrMaterial.attenuationColor, vec3f(0.0001))) /
    max(pbrMaterial.attenuationDistance, 0.0001);
  return exp(-attenuationCoefficient * thickness);
}

// KHR_materials_volume_scatter is an active draft. This evaluates a local,
// thickness-aware single-scattering approximation rather than random walk.
fn getDiffuseTransmissionAttenuation(
  pbrInfo: PBRInfo,
  multiscatterColor: vec3f,
  thickness: f32
) -> vec3f {
  let volumeAttenuation = getVolumeAttenuation(thickness);
  let scatteringStrength = maxComponent(multiscatterColor);
  if (thickness <= 0.0 || scatteringStrength <= 0.0001) {
    return volumeAttenuation;
  }

  let anisotropy = clamp(pbrMaterial.scatterAnisotropy, -0.95, 0.95);
  let scatteringCosine = clamp(dot(-pbrInfo.v, pbrInfo.l), -1.0, 1.0);
  let phaseDenominator = max(
    1.0 + anisotropy * anisotropy - 2.0 * anisotropy * scatteringCosine,
    0.0001
  );
  let phaseWeight = clamp(
    (1.0 - anisotropy * anisotropy) / pow(phaseDenominator, 1.5),
    0.0,
    4.0
  );
  let scatteringDepth = thickness / max(pbrMaterial.attenuationDistance, 0.0001);
  let scatteringProbability = 1.0 - exp(-scatteringDepth);
  let scatteringColor = clamp(multiscatterColor, vec3f(0.0), vec3f(1.0));
  return mix(
    volumeAttenuation,
    volumeAttenuation * mix(vec3f(1.0), scatteringColor * phaseWeight, scatteringColor),
    scatteringProbability
  );
}

fn calculateDiffuseTransmissionLight(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  diffuseTransmissionColor: vec3f,
  diffuseTransmission: f32,
  multiscatterColor: vec3f,
  thickness: f32
) -> vec3f {
  let oppositeHemisphere = max(dot(-pbrInfo.n, pbrInfo.l), 0.0);
  if (oppositeHemisphere <= 0.0 || diffuseTransmission <= 0.0) {
    return vec3f(0.0);
  }

  let nonReflectedEnergy = vec3f(1.0) - clamp(pbrInfo.reflectance0, vec3f(0.0), vec3f(1.0));
  let attenuatedColor = getDiffuseTransmissionAttenuation(
    pbrInfo,
    multiscatterColor,
    thickness
  );
  return lightColor * diffuseTransmissionColor * nonReflectedEnergy *
    attenuatedColor * (diffuseTransmission * oppositeHemisphere / M_PI);
}

#ifdef USE_IBL
fn calculateDiffuseTransmissionIBL(
  pbrInfo: PBRInfo,
  diffuseTransmissionColor: vec3f,
  diffuseTransmission: f32,
  multiscatterColor: vec3f,
  thickness: f32
) -> vec3f {
  if (diffuseTransmission <= 0.0) {
    return vec3f(0.0);
  }

#ifdef USE_SCENE_ENVIRONMENT
  let rotationSine = sin(pbrScene.environmentRotation);
  let rotationCosine = cos(pbrScene.environmentRotation);
  let environmentRotation = mat2x2f(
    vec2f(rotationCosine, rotationSine),
    vec2f(-rotationSine, rotationCosine)
  );
  let rotatedNormal = environmentRotation * -pbrInfo.n.xz;
  let oppositeNormal = vec3f(rotatedNormal.x, -pbrInfo.n.y, rotatedNormal.y);
  let environmentColor = textureSampleLevel(
    pbr_diffuseEnvSampler,
    pbr_diffuseEnvSamplerSampler,
    oppositeNormal,
    0.0
  ).rgb * max(pbrScene.environmentIntensity, 0.0);
#else
  let environmentColor = SRGBtoLINEAR(
    textureSampleLevel(pbr_diffuseEnvSampler, pbr_diffuseEnvSamplerSampler, -pbrInfo.n, 0.0)
  ).rgb;
#endif
  let nonReflectedEnergy = vec3f(1.0) - clamp(pbrInfo.reflectance0, vec3f(0.0), vec3f(1.0));
  return environmentColor * diffuseTransmissionColor * nonReflectedEnergy *
    getDiffuseTransmissionAttenuation(pbrInfo, multiscatterColor, thickness) *
    diffuseTransmission * pbrMaterial.scaleIBLAmbient.x;
}
#endif

#ifdef USE_TRANSMISSION_FRAMEBUFFER
fn sampleTransmittedSceneColor(
  position: vec3f,
  normal: vec3f,
  viewDirection: vec3f,
  thickness: f32,
  perceptualRoughness: f32,
  indexOfRefraction: f32
) -> vec3f {
  let refractionDirection = refract(
    -viewDirection,
    normal,
    1.0 / max(indexOfRefraction, 1.0)
  );
  let refractedPosition = position + refractionDirection * thickness;
  let clipPosition = pbrScene.projectionMatrix *
    pbrScene.viewMatrix * vec4f(refractedPosition, 1.0);
  var textureCoordinate = clipPosition.xy / max(clipPosition.w, 0.0001) * 0.5 + 0.5;
  textureCoordinate.y = 1.0 - textureCoordinate.y;
  textureCoordinate = clamp(textureCoordinate, vec2f(0.001), vec2f(0.999));

  let blurRadius = perceptualRoughness * perceptualRoughness * 8.0 /
    max(pbrScene.framebufferSize, vec2f(1.0));
  var sceneColor = textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate,
    0.0
  ).rgb * 0.4;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate + vec2f(blurRadius.x, 0.0),
    0.0
  ).rgb * 0.15;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate - vec2f(blurRadius.x, 0.0),
    0.0
  ).rgb * 0.15;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate + vec2f(0.0, blurRadius.y),
    0.0
  ).rgb * 0.15;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate - vec2f(0.0, blurRadius.y),
    0.0
  ).rgb * 0.15;
  return max(sceneColor, vec3f(0.0));
}

fn getTransmittedSceneColor(
  position: vec3f,
  normal: vec3f,
  viewDirection: vec3f,
  thickness: f32,
  perceptualRoughness: f32
) -> vec3f {
  if (pbrMaterial.dispersion <= 0.0) {
    return sampleTransmittedSceneColor(
      position,
      normal,
      viewDirection,
      thickness,
      perceptualRoughness,
      pbrMaterial.ior
    );
  }

  let halfSpread = (max(pbrMaterial.ior, 1.0) - 1.0) * 0.025 * pbrMaterial.dispersion;
  let indicesOfRefraction = max(
    vec3f(pbrMaterial.ior - halfSpread, pbrMaterial.ior, pbrMaterial.ior + halfSpread),
    vec3f(1.0)
  );
  return vec3f(
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.r
    ).r,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.g
    ).g,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.b
    ).b
  );
}
#endif

fn createClearcoatPBRInfo(
  basePBRInfo: PBRInfo,
  clearcoatNormal: vec3f,
  clearcoatRoughness: f32
) -> PBRInfo {
  let perceptualRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
  let alphaRoughness = perceptualRoughness * perceptualRoughness;
  let NdotV = clamp(abs(dot(clearcoatNormal, basePBRInfo.v)), 0.001, 1.0);

  return PBRInfo(
    basePBRInfo.NdotL,
    NdotV,
    basePBRInfo.NdotH,
    basePBRInfo.LdotH,
    basePBRInfo.VdotH,
    perceptualRoughness,
    0.0,
    vec3f(0.04),
    vec3f(1.0),
    alphaRoughness,
    vec3f(0.0),
    vec3f(0.04),
    clearcoatNormal,
    basePBRInfo.v,
    basePBRInfo.l,
    basePBRInfo.h
  );
}

fn calculateClearcoatContribution(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  clearcoatNormal: vec3f,
  clearcoatFactor: f32,
  clearcoatRoughness: f32
) -> vec3f {
  if (clearcoatFactor <= 0.0) {
    return vec3f(0.0);
  }

  let clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return calculateFinalColor(clearcoatPBRInfo, lightColor) * clearcoatFactor;
}

#ifdef USE_IBL
fn calculateClearcoatIBLContribution(
  pbrInfo: PBRInfo,
  clearcoatNormal: vec3f,
  reflection: vec3f,
  clearcoatFactor: f32,
  clearcoatRoughness: f32
) -> vec3f {
  if (clearcoatFactor <= 0.0) {
    return vec3f(0.0);
  }

  let clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return getIBLContribution(clearcoatPBRInfo, clearcoatNormal, reflection) * clearcoatFactor;
}
#endif

fn calculateSheenContribution(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  sheenColor: vec3f,
  sheenRoughness: f32
) -> vec3f {
  if (maxComponent(sheenColor) <= 0.0) {
    return vec3f(0.0);
  }

  let alpha = max(sheenRoughness * sheenRoughness, 0.0001);
  let inverseAlpha = 1.0 / alpha;
  let sineSquared = max(1.0 - pbrInfo.NdotH * pbrInfo.NdotH, 0.0);
  let distribution = (2.0 + inverseAlpha) * pow(sineSquared, inverseAlpha * 0.5) /
    (2.0 * M_PI);
  let visibility = 1.0 / max(
    4.0 * (pbrInfo.NdotL + pbrInfo.NdotV - pbrInfo.NdotL * pbrInfo.NdotV),
    0.0001
  );
  return pbrInfo.NdotL * lightColor * sheenColor * distribution * visibility *
    (1.0 - pbrInfo.metalness);
}

fn calculateAnisotropicLightColor(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  anisotropyTangent: vec3f,
  anisotropyStrength: f32
) -> vec3f {
  if (anisotropyStrength <= 0.0) {
    return calculateFinalColor(pbrInfo, lightColor);
  }

  let anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  let tangentRoughness = mix(
    pbrInfo.alphaRoughness,
    1.0,
    anisotropyStrength * anisotropyStrength
  );
  let bitangentRoughness = clamp(pbrInfo.alphaRoughness, 0.001, 1.0);
  let roughnessProduct = tangentRoughness * bitangentRoughness;
  let distributionVector = vec3f(
    bitangentRoughness * dot(anisotropyTangent, pbrInfo.h),
    tangentRoughness * dot(anisotropyBitangent, pbrInfo.h),
    roughnessProduct * pbrInfo.NdotH
  );
  let distributionFactor = roughnessProduct /
    max(dot(distributionVector, distributionVector), 0.000001);
  let distribution = roughnessProduct * distributionFactor * distributionFactor / M_PI;
  let viewMask = pbrInfo.NdotL * length(vec3f(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.v),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.v),
    pbrInfo.NdotV
  ));
  let lightMask = pbrInfo.NdotV * length(vec3f(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.l),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.l),
    pbrInfo.NdotL
  ));
  let visibility = clamp(0.5 / max(viewMask + lightMask, 0.000001), 0.0, 1.0);
  let fresnel = specularReflection(pbrInfo);
  let diffuseContribution = (vec3f(1.0) - fresnel) * diffuse(pbrInfo);
  return pbrInfo.NdotL * lightColor *
    (diffuseContribution + fresnel * distribution * visibility);
}

fn getAnisotropicReflection(
  pbrInfo: PBRInfo,
  anisotropyTangent: vec3f,
  anisotropyStrength: f32
) -> vec3f {
  if (anisotropyStrength <= 0.0) {
    return -normalize(reflect(pbrInfo.v, pbrInfo.n));
  }
  let anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  var anisotropicNormal = normalize(cross(anisotropyBitangent, pbrInfo.v));
  anisotropicNormal = normalize(cross(anisotropicNormal, anisotropyBitangent));
  let bend = anisotropyStrength * (1.0 - pbrInfo.perceptualRoughness);
  return -normalize(reflect(pbrInfo.v, normalize(mix(pbrInfo.n, anisotropicNormal, bend))));
}

fn calculateMaterialLightColor(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  clearcoatNormal: vec3f,
  clearcoatFactor: f32,
  clearcoatRoughness: f32,
  sheenColor: vec3f,
  sheenRoughness: f32,
  anisotropyTangent: vec3f,
  anisotropyStrength: f32
) -> vec3f {
  var color = calculateAnisotropicLightColor(
    pbrInfo,
    lightColor,
    anisotropyTangent,
    anisotropyStrength
  );
  color += calculateClearcoatContribution(
    pbrInfo,
    lightColor,
    clearcoatNormal,
    clearcoatFactor,
    clearcoatRoughness
  );
  color += calculateSheenContribution(pbrInfo, lightColor, sheenColor, sheenRoughness);
  return color;
}

fn PBRInfo_setAmbientLight(pbrInfo: ptr<function, PBRInfo>) {
  (*pbrInfo).NdotL = 1.0;
  (*pbrInfo).NdotH = 0.0;
  (*pbrInfo).LdotH = 0.0;
  (*pbrInfo).VdotH = 1.0;
  (*pbrInfo).l = (*pbrInfo).n;
  (*pbrInfo).h = (*pbrInfo).n;
}

fn PBRInfo_setDirectionalLight(pbrInfo: ptr<function, PBRInfo>, lightDirection: vec3<f32>) {
  let n = (*pbrInfo).n;
  let v = (*pbrInfo).v;
  let l = normalize(lightDirection);             // Vector from surface point to light
  let h = normalize(l + v);                      // Half vector between both l and v

  (*pbrInfo).NdotL = clamp(dot(n, l), 0.001, 1.0);
  (*pbrInfo).NdotH = clamp(dot(n, h), 0.0, 1.0);
  (*pbrInfo).LdotH = clamp(dot(l, h), 0.0, 1.0);
  (*pbrInfo).VdotH = clamp(dot(v, h), 0.0, 1.0);
  (*pbrInfo).l = l;
  (*pbrInfo).h = h;
}

fn PBRInfo_setPointLight(pbrInfo: ptr<function, PBRInfo>, pointLight: PointLight) {
  let light_direction = normalize(pointLight.position - fragmentInputs.pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

fn PBRInfo_setSpotLight(pbrInfo: ptr<function, PBRInfo>, spotLight: SpotLight) {
  let light_direction = normalize(spotLight.position - fragmentInputs.pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

fn calculateFinalColor(pbrInfo: PBRInfo, lightColor: vec3<f32>) -> vec3<f32> {
  // Calculate the shading terms for the microfacet specular shading model
  let F = specularReflection(pbrInfo);
  let G = geometricOcclusion(pbrInfo);
  let D = microfacetDistribution(pbrInfo);

  // Calculation of analytical lighting contribution
  let diffuseContrib = (1.0 - F) * diffuse(pbrInfo);
  let specContrib = F * G * D / (4.0 * pbrInfo.NdotL * pbrInfo.NdotV);
  // Obtain final intensity as reflectance (BRDF) scaled by the energy of the light (cosine law)
  return pbrInfo.NdotL * lightColor * (diffuseContrib + specContrib);
}

fn pbr_filterColor(vertexColor: vec4<f32>) -> vec4<f32> {
  let baseColorUV = getMaterialUV(pbrMaterial.baseColorUVSet, pbrMaterial.baseColorUVTransform);
  let metallicRoughnessUV = getMaterialUV(
    pbrMaterial.metallicRoughnessUVSet,
    pbrMaterial.metallicRoughnessUVTransform
  );
  let normalUV = getMaterialUV(pbrMaterial.normalUVSet, pbrMaterial.normalUVTransform);
  let occlusionUV = getMaterialUV(pbrMaterial.occlusionUVSet, pbrMaterial.occlusionUVTransform);
  let emissiveUV = getMaterialUV(pbrMaterial.emissiveUVSet, pbrMaterial.emissiveUVTransform);
  let specularColorUV = getMaterialUV(
    pbrMaterial.specularColorUVSet,
    pbrMaterial.specularColorUVTransform
  );
  let specularIntensityUV = getMaterialUV(
    pbrMaterial.specularIntensityUVSet,
    pbrMaterial.specularIntensityUVTransform
  );
  let transmissionUV = getMaterialUV(
    pbrMaterial.transmissionUVSet,
    pbrMaterial.transmissionUVTransform
  );
  let thicknessUV = getMaterialUV(pbrMaterial.thicknessUVSet, pbrMaterial.thicknessUVTransform);
  let clearcoatUV = getMaterialUV(pbrMaterial.clearcoatUVSet, pbrMaterial.clearcoatUVTransform);
  let clearcoatRoughnessUV = getMaterialUV(
    pbrMaterial.clearcoatRoughnessUVSet,
    pbrMaterial.clearcoatRoughnessUVTransform
  );
  let clearcoatNormalUV = getMaterialUV(
    pbrMaterial.clearcoatNormalUVSet,
    pbrMaterial.clearcoatNormalUVTransform
  );
  let sheenColorUV = getMaterialUV(
    pbrMaterial.sheenColorUVSet,
    pbrMaterial.sheenColorUVTransform
  );
  let sheenRoughnessUV = getMaterialUV(
    pbrMaterial.sheenRoughnessUVSet,
    pbrMaterial.sheenRoughnessUVTransform
  );
  let iridescenceUV = getMaterialUV(
    pbrMaterial.iridescenceUVSet,
    pbrMaterial.iridescenceUVTransform
  );
  let iridescenceThicknessUV = getMaterialUV(
    pbrMaterial.iridescenceThicknessUVSet,
    pbrMaterial.iridescenceThicknessUVTransform
  );
  let anisotropyUV = getMaterialUV(
    pbrMaterial.anisotropyUVSet,
    pbrMaterial.anisotropyUVTransform
  );
  let diffuseTransmissionUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionUVSet,
    pbrMaterial.diffuseTransmissionUVTransform
  );
  let diffuseTransmissionColorUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionColorUVSet,
    pbrMaterial.diffuseTransmissionColorUVTransform
  );
  let multiscatterColorUV = getMaterialUV(
    pbrMaterial.multiscatterColorUVSet,
    pbrMaterial.multiscatterColorUVTransform
  );

  // The albedo may be defined from a base texture or a flat color
  var baseColor: vec4<f32> = pbrMaterial.baseColorFactor * vertexColor;
  #ifdef HAS_BASECOLORMAP
  baseColor = SRGBtoLINEAR(
    textureSample(pbr_baseColorSampler, pbr_baseColorSamplerSampler, baseColorUV)
  ) * pbrMaterial.baseColorFactor * vertexColor;
  #endif

  #ifdef ALPHA_CUTOFF
  if (baseColor.a < pbrMaterial.alphaCutoff) {
    discard;
  }
  #endif

  var color = vec3<f32>(0.0, 0.0, 0.0);
  var transmission = 0.0;

  if (pbrMaterial.unlit != 0u) {
    color = baseColor.rgb;
  } else {
    // Metallic and Roughness material properties are packed together
    // In glTF, these factors can be specified by fixed scalar values
    // or from a metallic-roughness map
    var perceptualRoughness = pbrMaterial.metallicRoughnessValues.y;
    var metallic = pbrMaterial.metallicRoughnessValues.x;
    #ifdef HAS_METALROUGHNESSMAP
    // Roughness is stored in the 'g' channel, metallic is stored in the 'b' channel.
    // This layout intentionally reserves the 'r' channel for (optional) occlusion map data
    let mrSample = textureSample(
      pbr_metallicRoughnessSampler,
      pbr_metallicRoughnessSamplerSampler,
      metallicRoughnessUV
    );
    perceptualRoughness = mrSample.g * perceptualRoughness;
    metallic = mrSample.b * metallic;
    #endif
    perceptualRoughness = clamp(perceptualRoughness, c_MinRoughness, 1.0);
    metallic = clamp(metallic, 0.0, 1.0);
    let tbn = getTBN(normalUV);
    let n = getNormal(tbn, normalUV);                          // normal at surface point
    perceptualRoughness = widenSpecularRoughness(perceptualRoughness, n);
    let v = normalize(pbrProjection.camera - fragmentInputs.pbr_vPosition);  // Vector from surface point to camera
    let NdotV = clamp(abs(dot(n, v)), 0.001, 1.0);
    var useExtendedPBR = false;
    #ifdef USE_MATERIAL_EXTENSIONS
    useExtendedPBR =
      pbrMaterial.specularColorMapEnabled != 0 ||
      pbrMaterial.specularIntensityMapEnabled != 0 ||
      abs(pbrMaterial.specularIntensityFactor - 1.0) > 0.0001 ||
      maxComponent(abs(pbrMaterial.specularColorFactor - vec3f(1.0))) > 0.0001 ||
      abs(pbrMaterial.ior - 1.5) > 0.0001 ||
      pbrMaterial.dispersion > 0.0001 ||
      pbrMaterial.transmissionMapEnabled != 0 ||
      pbrMaterial.transmissionFactor > 0.0001 ||
      pbrMaterial.diffuseTransmissionMapEnabled != 0 ||
      pbrMaterial.diffuseTransmissionColorMapEnabled != 0 ||
      pbrMaterial.diffuseTransmissionFactor > 0.0001 ||
      pbrMaterial.multiscatterColorMapEnabled != 0 ||
      maxComponent(pbrMaterial.multiscatterColorFactor) > 0.0001 ||
      pbrMaterial.clearcoatMapEnabled != 0 ||
      pbrMaterial.clearcoatRoughnessMapEnabled != 0 ||
      pbrMaterial.clearcoatFactor > 0.0001 ||
      pbrMaterial.clearcoatRoughnessFactor > 0.0001 ||
      pbrMaterial.sheenColorMapEnabled != 0 ||
      pbrMaterial.sheenRoughnessMapEnabled != 0 ||
      maxComponent(pbrMaterial.sheenColorFactor) > 0.0001 ||
      pbrMaterial.sheenRoughnessFactor > 0.0001 ||
      pbrMaterial.iridescenceMapEnabled != 0 ||
      pbrMaterial.iridescenceFactor > 0.0001 ||
      abs(pbrMaterial.iridescenceIor - 1.3) > 0.0001 ||
      abs(pbrMaterial.iridescenceThicknessRange.x - 100.0) > 0.0001 ||
      abs(pbrMaterial.iridescenceThicknessRange.y - 400.0) > 0.0001 ||
      pbrMaterial.anisotropyMapEnabled != 0 ||
      pbrMaterial.anisotropyStrength > 0.0001 ||
      abs(pbrMaterial.anisotropyRotation) > 0.0001 ||
      length(pbrMaterial.anisotropyDirection - vec2f(1.0, 0.0)) > 0.0001;
    #endif

    if (!useExtendedPBR) {
      let alphaRoughness = perceptualRoughness * perceptualRoughness;

      let f0 = vec3<f32>(0.04);
      var diffuseColor = baseColor.rgb * (vec3<f32>(1.0) - f0);
      diffuseColor *= 1.0 - metallic;
      let specularColor = mix(f0, baseColor.rgb, metallic);

      let reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);
      let reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
      let specularEnvironmentR0 = specularColor;
      let specularEnvironmentR90 = vec3<f32>(1.0, 1.0, 1.0) * reflectance90;
      let reflection = -normalize(reflect(v, n));

      var pbrInfo = PBRInfo(
        0.0, // NdotL
        NdotV,
        0.0, // NdotH
        0.0, // LdotH
        0.0, // VdotH
        perceptualRoughness,
        metallic,
        specularEnvironmentR0,
        specularEnvironmentR90,
        alphaRoughness,
        diffuseColor,
        specularColor,
        n,
        v,
        n,
        n
      );

      #ifdef USE_LIGHTS
      PBRInfo_setAmbientLight(&pbrInfo);
      color += calculateFinalColor(pbrInfo, lighting.ambientColor);

      for (var i = 0; i < lighting.directionalLightCount; i++) {
        if (i < lighting.directionalLightCount) {
          PBRInfo_setDirectionalLight(&pbrInfo, lighting_getDirectionalLight(i).direction);
          color += calculateFinalColor(pbrInfo, lighting_getDirectionalLight(i).color);
        }
      }

      for (var i = 0; i < lighting.pointLightCount; i++) {
        if (i < lighting.pointLightCount) {
          PBRInfo_setPointLight(&pbrInfo, lighting_getPointLight(i));
          let attenuation = getPointLightAttenuation(
            lighting_getPointLight(i),
            distance(lighting_getPointLight(i).position, fragmentInputs.pbr_vPosition)
          );
          color += calculateFinalColor(pbrInfo, lighting_getPointLight(i).color / attenuation);
        }
      }

      for (var i = 0; i < lighting.spotLightCount; i++) {
        if (i < lighting.spotLightCount) {
          PBRInfo_setSpotLight(&pbrInfo, lighting_getSpotLight(i));
          let attenuation = getSpotLightAttenuation(
            lighting_getSpotLight(i),
            fragmentInputs.pbr_vPosition
          );
          color += calculateFinalColor(pbrInfo, lighting_getSpotLight(i).color / attenuation);
        }
      }
      #endif

      #ifdef USE_IBL
      if (pbrMaterial.IBLenabled != 0) {
        color += getIBLContribution(pbrInfo, n, reflection);
      }
      #endif

      #ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled != 0) {
        let ao = textureSample(pbr_occlusionSampler, pbr_occlusionSamplerSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
      #endif

      var emissive = pbrMaterial.emissiveFactor;
      #ifdef HAS_EMISSIVEMAP
      if (pbrMaterial.emissiveMapEnabled != 0u) {
        emissive *= SRGBtoLINEAR(
          textureSample(pbr_emissiveSampler, pbr_emissiveSamplerSampler, emissiveUV)
        ).rgb;
      }
      #endif
      color += emissive * pbrMaterial.emissiveStrength;

      #ifdef PBR_DEBUG
      color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
      color = mix(color, vec3<f32>(metallic), pbrMaterial.scaleDiffBaseMR.z);
      color = mix(color, vec3<f32>(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
      #endif

      return vec4<f32>(applySceneColorManagement(color), baseColor.a);
    }

    var specularIntensity = pbrMaterial.specularIntensityFactor;
    #ifdef HAS_SPECULARINTENSITYMAP
    if (pbrMaterial.specularIntensityMapEnabled != 0) {
      specularIntensity *= textureSample(
        pbr_specularIntensitySampler,
        pbr_specularIntensitySamplerSampler,
        specularIntensityUV
      ).a;
    }
    #endif

    var specularFactor = pbrMaterial.specularColorFactor;
    #ifdef HAS_SPECULARCOLORMAP
    if (pbrMaterial.specularColorMapEnabled != 0) {
      specularFactor *= SRGBtoLINEAR(
        textureSample(
          pbr_specularColorSampler,
          pbr_specularColorSamplerSampler,
          specularColorUV
        )
      ).rgb;
    }
    #endif

    transmission = pbrMaterial.transmissionFactor;
    #ifdef HAS_TRANSMISSIONMAP
    if (pbrMaterial.transmissionMapEnabled != 0) {
      transmission *= textureSample(
        pbr_transmissionSampler,
        pbr_transmissionSamplerSampler,
        transmissionUV
      ).r;
    }
    #endif
    transmission = clamp(transmission * (1.0 - metallic), 0.0, 1.0);
    var thickness = max(pbrMaterial.thicknessFactor, 0.0);
    #ifdef HAS_THICKNESSMAP
    thickness *= textureSample(
      pbr_thicknessSampler,
      pbr_thicknessSamplerSampler,
      thicknessUV
    ).g;
    #endif

    var diffuseTransmission = clamp(pbrMaterial.diffuseTransmissionFactor, 0.0, 1.0);
    #ifdef HAS_DIFFUSETRANSMISSIONMAP
    if (pbrMaterial.diffuseTransmissionMapEnabled != 0) {
      diffuseTransmission *= textureSample(
        pbr_diffuseTransmissionSampler,
        pbr_diffuseTransmissionSamplerSampler,
        diffuseTransmissionUV
      ).a;
    }
    #endif
    diffuseTransmission *= (1.0 - metallic) * (1.0 - transmission);
    var diffuseTransmissionColor = pbrMaterial.diffuseTransmissionColorFactor;
    #ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
    if (pbrMaterial.diffuseTransmissionColorMapEnabled != 0) {
      diffuseTransmissionColor *= SRGBtoLINEAR(
        textureSample(
          pbr_diffuseTransmissionColorSampler,
          pbr_diffuseTransmissionColorSamplerSampler,
          diffuseTransmissionColorUV
        )
      ).rgb;
    }
    #endif
    var multiscatterColor = pbrMaterial.multiscatterColorFactor;
    #ifdef HAS_MULTISCATTERCOLORMAP
    if (pbrMaterial.multiscatterColorMapEnabled != 0) {
      multiscatterColor *= SRGBtoLINEAR(
        textureSample(
          pbr_multiscatterColorSampler,
          pbr_multiscatterColorSamplerSampler,
          multiscatterColorUV
        )
      ).rgb;
    }
    #endif

    var clearcoatFactor = pbrMaterial.clearcoatFactor;
    var clearcoatRoughness = pbrMaterial.clearcoatRoughnessFactor;
    #ifdef HAS_CLEARCOATMAP
    if (pbrMaterial.clearcoatMapEnabled != 0) {
      clearcoatFactor *= textureSample(
        pbr_clearcoatSampler,
        pbr_clearcoatSamplerSampler,
        clearcoatUV
      ).r;
    }
    #endif
    #ifdef HAS_CLEARCOATROUGHNESSMAP
    if (pbrMaterial.clearcoatRoughnessMapEnabled != 0) {
      clearcoatRoughness *= textureSample(
        pbr_clearcoatRoughnessSampler,
        pbr_clearcoatRoughnessSamplerSampler,
        clearcoatRoughnessUV
      ).g;
    }
    #endif
    clearcoatFactor = clamp(clearcoatFactor, 0.0, 1.0);
    clearcoatRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
    let clearcoatNormal = getClearcoatNormal(getTBN(clearcoatNormalUV), n, clearcoatNormalUV);
    clearcoatRoughness = widenSpecularRoughness(clearcoatRoughness, clearcoatNormal);

    var sheenColor = pbrMaterial.sheenColorFactor;
    var sheenRoughness = pbrMaterial.sheenRoughnessFactor;
    #ifdef HAS_SHEENCOLORMAP
    if (pbrMaterial.sheenColorMapEnabled != 0) {
      sheenColor *= SRGBtoLINEAR(
        textureSample(
          pbr_sheenColorSampler,
          pbr_sheenColorSamplerSampler,
          sheenColorUV
        )
      ).rgb;
    }
    #endif
    #ifdef HAS_SHEENROUGHNESSMAP
    if (pbrMaterial.sheenRoughnessMapEnabled != 0) {
      sheenRoughness *= textureSample(
        pbr_sheenRoughnessSampler,
        pbr_sheenRoughnessSamplerSampler,
        sheenRoughnessUV
      ).a;
    }
    #endif
    sheenRoughness = clamp(sheenRoughness, c_MinRoughness, 1.0);

    var iridescence = pbrMaterial.iridescenceFactor;
    #ifdef HAS_IRIDESCENCEMAP
    if (pbrMaterial.iridescenceMapEnabled != 0) {
      iridescence *= textureSample(
        pbr_iridescenceSampler,
        pbr_iridescenceSamplerSampler,
        iridescenceUV
      ).r;
    }
    #endif
    iridescence = clamp(iridescence, 0.0, 1.0);
    var iridescenceThickness = mix(
      pbrMaterial.iridescenceThicknessRange.x,
      pbrMaterial.iridescenceThicknessRange.y,
      0.5
    );
    #ifdef HAS_IRIDESCENCETHICKNESSMAP
    iridescenceThickness = mix(
      pbrMaterial.iridescenceThicknessRange.x,
      pbrMaterial.iridescenceThicknessRange.y,
      textureSample(
        pbr_iridescenceThicknessSampler,
        pbr_iridescenceThicknessSamplerSampler,
        iridescenceThicknessUV
      ).g
    );
    #endif

    var anisotropyStrength = clamp(pbrMaterial.anisotropyStrength, 0.0, 1.0);
    var anisotropyDirection = normalizeDirection(pbrMaterial.anisotropyDirection);
    #ifdef HAS_ANISOTROPYMAP
    if (pbrMaterial.anisotropyMapEnabled != 0) {
      let anisotropySample = textureSample(
        pbr_anisotropySampler,
        pbr_anisotropySamplerSampler,
        anisotropyUV
      ).rgb;
      anisotropyStrength *= anisotropySample.b;
      let mappedDirection = anisotropySample.rg * 2.0 - 1.0;
      if (length(mappedDirection) > 0.0001) {
        anisotropyDirection = normalize(mappedDirection);
      }
    }
    #endif
    anisotropyDirection = rotateDirection(anisotropyDirection, pbrMaterial.anisotropyRotation);
    var anisotropyTangent =
      normalize(tbn[0] * anisotropyDirection.x + tbn[1] * anisotropyDirection.y);
    if (length(anisotropyTangent) < 0.0001) {
      anisotropyTangent = normalize(tbn[0]);
    }
    // Roughness is authored as perceptual roughness; as is convention,
    // convert to material roughness by squaring the perceptual roughness [2].
    let alphaRoughness = perceptualRoughness * perceptualRoughness;

    let dielectricF0 = getDielectricF0(pbrMaterial.ior);
    var dielectricSpecularF0 = min(
      vec3f(dielectricF0) * specularFactor * specularIntensity,
      vec3f(1.0)
    );
    dielectricSpecularF0 = getIridescenceTint(
      iridescence,
      iridescenceThickness,
      NdotV,
      dielectricSpecularF0
    );
    var diffuseColor = baseColor.rgb * (vec3f(1.0) - dielectricSpecularF0);
    diffuseColor *= (1.0 - metallic) * (1.0 - transmission) * (1.0 - diffuseTransmission);
    var specularColor = mix(dielectricSpecularF0, baseColor.rgb, metallic);

    let clearcoatViewFresnel = dielectricSchlick(
      0.04,
      clamp(abs(dot(clearcoatNormal, v)), 0.0, 1.0)
    );
    let sheenDirectionalAlbedo = maxComponent(sheenColor) *
      (0.157 + 0.343 * (1.0 - NdotV)) * (1.0 - sheenRoughness * 0.5);
    let baseLayerEnergy = (1.0 - clearcoatFactor * clearcoatViewFresnel) *
      (1.0 - clamp(sheenDirectionalAlbedo, 0.0, 1.0));
    diffuseColor *= baseLayerEnergy;
    specularColor *= baseLayerEnergy;

    // Compute reflectance.
    let reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);

    // For typical incident reflectance range (between 4% to 100%) set the grazing
    // reflectance to 100% for typical fresnel effect.
    // For very low reflectance range on highly diffuse objects (below 4%),
    // incrementally reduce grazing reflectance to 0%.
    let reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
    let specularEnvironmentR0 = specularColor;
    let specularEnvironmentR90 = vec3<f32>(1.0, 1.0, 1.0) * reflectance90;
    let reflection = -normalize(reflect(v, n));

    var pbrInfo = PBRInfo(
      0.0, // NdotL
      NdotV,
      0.0, // NdotH
      0.0, // LdotH
      0.0, // VdotH
      perceptualRoughness,
      metallic,
      specularEnvironmentR0,
      specularEnvironmentR90,
      alphaRoughness,
      diffuseColor,
      specularColor,
      n,
      v,
      n,
      n
    );

    #ifdef USE_LIGHTS
    // Apply ambient light
    PBRInfo_setAmbientLight(&pbrInfo);
    color += calculateMaterialLightColor(
      pbrInfo,
      lighting.ambientColor,
      clearcoatNormal,
      clearcoatFactor,
      clearcoatRoughness,
      sheenColor,
      sheenRoughness,
      anisotropyTangent,
      anisotropyStrength
    );

    // Apply directional light
    for (var i = 0; i < lighting.directionalLightCount; i++) {
      if (i < lighting.directionalLightCount) {
        PBRInfo_setDirectionalLight(&pbrInfo, lighting_getDirectionalLight(i).direction);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getDirectionalLight(i).color,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getDirectionalLight(i).color,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    // Apply point light
    for (var i = 0; i < lighting.pointLightCount; i++) {
      if (i < lighting.pointLightCount) {
        PBRInfo_setPointLight(&pbrInfo, lighting_getPointLight(i));
        let attenuation = getPointLightAttenuation(
          lighting_getPointLight(i),
          distance(lighting_getPointLight(i).position, fragmentInputs.pbr_vPosition)
        );
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getPointLight(i).color / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getPointLight(i).color / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    for (var i = 0; i < lighting.spotLightCount; i++) {
      if (i < lighting.spotLightCount) {
        PBRInfo_setSpotLight(&pbrInfo, lighting_getSpotLight(i));
        let attenuation = getSpotLightAttenuation(lighting_getSpotLight(i), fragmentInputs.pbr_vPosition);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getSpotLight(i).color / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getSpotLight(i).color / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }
    #endif

    // Calculate lighting contribution from image based lighting source (IBL)
    #ifdef USE_IBL
    if (pbrMaterial.IBLenabled != 0) {
      color += getIBLContribution(
        pbrInfo,
        n,
        getAnisotropicReflection(pbrInfo, anisotropyTangent, anisotropyStrength)
      );
      color += calculateClearcoatIBLContribution(
        pbrInfo,
        clearcoatNormal,
        -normalize(reflect(v, clearcoatNormal)),
        clearcoatFactor,
        clearcoatRoughness
      );
      color += calculateDiffuseTransmissionIBL(
        pbrInfo,
        diffuseTransmissionColor,
        diffuseTransmission,
        multiscatterColor,
        thickness
      );
      color += sheenColor * pbrMaterial.scaleIBLAmbient.x * (1.0 - sheenRoughness) * 0.25;
    }
    #endif

    // Apply optional PBR terms for additional (optional) shading
    #ifdef HAS_OCCLUSIONMAP
    if (pbrMaterial.occlusionMapEnabled != 0) {
      let ao = textureSample(pbr_occlusionSampler, pbr_occlusionSamplerSampler, occlusionUV).r;
      color = mix(color, color * ao, pbrMaterial.occlusionStrength);
    }
    #endif

    var emissive = pbrMaterial.emissiveFactor;
    #ifdef HAS_EMISSIVEMAP
    if (pbrMaterial.emissiveMapEnabled != 0u) {
      emissive *= SRGBtoLINEAR(
        textureSample(pbr_emissiveSampler, pbr_emissiveSamplerSampler, emissiveUV)
      ).rgb;
    }
    #endif
    color += emissive * pbrMaterial.emissiveStrength;

    if (transmission > 0.0) {
      #ifdef USE_TRANSMISSION_FRAMEBUFFER
      let dielectricFresnel = getDielectricF0(pbrMaterial.ior);
      let transmissionFresnel = dielectricFresnel +
        (1.0 - dielectricFresnel) * pow(1.0 - NdotV, 5.0);
      let transmittedColor = getTransmittedSceneColor(
        fragmentInputs.pbr_vPosition,
        n,
        v,
        thickness,
        perceptualRoughness
      );
      color += transmittedColor * getVolumeAttenuation(thickness) *
        transmission * (1.0 - transmissionFresnel);
      #else
      color = mix(color, color * getVolumeAttenuation(thickness), transmission);
      #endif
    }

    // This section uses mix to override final color for reference app visualization
    // of various parameters in the lighting equation.
    #ifdef PBR_DEBUG
    // TODO: Figure out how to debug multiple lights

    // color = mix(color, F, pbr_scaleFGDSpec.x);
    // color = mix(color, vec3(G), pbr_scaleFGDSpec.y);
    // color = mix(color, vec3(D), pbr_scaleFGDSpec.z);
    // color = mix(color, specContrib, pbr_scaleFGDSpec.w);

    // color = mix(color, diffuseContrib, pbr_scaleDiffBaseMR.x);
    color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
    color = mix(color, vec3<f32>(metallic), pbrMaterial.scaleDiffBaseMR.z);
    color = mix(color, vec3<f32>(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
    #endif
  }

  #ifdef USE_TRANSMISSION_FRAMEBUFFER
  let alpha = clamp(baseColor.a, 0.0, 1.0);
  #else
  let alpha = clamp(baseColor.a * (1.0 - transmission), 0.0, 1.0);
  #endif
  return vec4<f32>(applySceneColorManagement(color), alpha);
}
`,vt=`layout(std140) uniform pbrProjectionUniforms {
  mat4 modelViewProjectionMatrix;
  mat4 modelMatrix;
  mat4 normalMatrix;
  vec3 camera;
} pbrProjection;
`,ue={props:{},uniforms:{},defaultUniforms:{unlit:!1,baseColorMapEnabled:!1,baseColorFactor:[1,1,1,1],normalMapEnabled:!1,normalScale:1,emissiveMapEnabled:!1,emissiveFactor:[0,0,0],metallicRoughnessValues:[1,1],metallicRoughnessMapEnabled:!1,occlusionMapEnabled:!1,occlusionStrength:1,alphaCutoffEnabled:!1,alphaCutoff:.5,IBLenabled:!1,scaleIBLAmbient:[1,1],scaleDiffBaseMR:[0,0,0,0],scaleFGDSpec:[0,0,0,0],specularColorFactor:[1,1,1],specularIntensityFactor:1,specularColorMapEnabled:!1,specularIntensityMapEnabled:!1,ior:1.5,transmissionFactor:0,transmissionMapEnabled:!1,thicknessFactor:0,attenuationDistance:1e9,attenuationColor:[1,1,1],clearcoatFactor:0,clearcoatRoughnessFactor:0,clearcoatMapEnabled:!1,clearcoatRoughnessMapEnabled:!1,sheenColorFactor:[0,0,0],sheenRoughnessFactor:0,sheenColorMapEnabled:!1,sheenRoughnessMapEnabled:!1,iridescenceFactor:0,iridescenceIor:1.3,iridescenceThicknessRange:[100,400],iridescenceMapEnabled:!1,anisotropyStrength:0,anisotropyRotation:0,anisotropyDirection:[1,0],anisotropyMapEnabled:!1,emissiveStrength:1,dispersion:0,baseColorUVSet:0,baseColorUVTransform:[1,0,0,0,1,0,0,0,1],metallicRoughnessUVSet:0,metallicRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],normalUVSet:0,normalUVTransform:[1,0,0,0,1,0,0,0,1],occlusionUVSet:0,occlusionUVTransform:[1,0,0,0,1,0,0,0,1],emissiveUVSet:0,emissiveUVTransform:[1,0,0,0,1,0,0,0,1],specularColorUVSet:0,specularColorUVTransform:[1,0,0,0,1,0,0,0,1],specularIntensityUVSet:0,specularIntensityUVTransform:[1,0,0,0,1,0,0,0,1],transmissionUVSet:0,transmissionUVTransform:[1,0,0,0,1,0,0,0,1],thicknessUVSet:0,thicknessUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatUVSet:0,clearcoatUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatRoughnessUVSet:0,clearcoatRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatNormalUVSet:0,clearcoatNormalUVTransform:[1,0,0,0,1,0,0,0,1],sheenColorUVSet:0,sheenColorUVTransform:[1,0,0,0,1,0,0,0,1],sheenRoughnessUVSet:0,sheenRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],iridescenceUVSet:0,iridescenceUVTransform:[1,0,0,0,1,0,0,0,1],iridescenceThicknessUVSet:0,iridescenceThicknessUVTransform:[1,0,0,0,1,0,0,0,1],anisotropyUVSet:0,anisotropyUVTransform:[1,0,0,0,1,0,0,0,1],bumpFactor:1,bumpMapEnabled:!1,diffuseTransmissionFactor:0,diffuseTransmissionMapEnabled:!1,diffuseTransmissionColorFactor:[1,1,1],diffuseTransmissionColorMapEnabled:!1,multiscatterColorFactor:[0,0,0],multiscatterColorMapEnabled:!1,scatterAnisotropy:0,bumpUVSet:0,bumpUVTransform:[1,0,0,0,1,0,0,0,1],diffuseTransmissionUVSet:0,diffuseTransmissionUVTransform:[1,0,0,0,1,0,0,0,1],diffuseTransmissionColorUVSet:0,diffuseTransmissionColorUVTransform:[1,0,0,0,1,0,0,0,1],multiscatterColorUVSet:0,multiscatterColorUVTransform:[1,0,0,0,1,0,0,0,1]},name:"pbrMaterial",firstBindingSlot:0,bindingLayout:[{name:"pbrMaterial",group:3},{name:"pbr_baseColorSampler",group:3},{name:"pbr_normalSampler",group:3},{name:"pbr_emissiveSampler",group:3},{name:"pbr_metallicRoughnessSampler",group:3},{name:"pbr_occlusionSampler",group:3},{name:"pbr_specularColorSampler",group:3},{name:"pbr_specularIntensitySampler",group:3},{name:"pbr_transmissionSampler",group:3},{name:"pbr_thicknessSampler",group:3},{name:"pbr_clearcoatSampler",group:3},{name:"pbr_clearcoatRoughnessSampler",group:3},{name:"pbr_clearcoatNormalSampler",group:3},{name:"pbr_sheenColorSampler",group:3},{name:"pbr_sheenRoughnessSampler",group:3},{name:"pbr_iridescenceSampler",group:3},{name:"pbr_iridescenceThicknessSampler",group:3},{name:"pbr_anisotropySampler",group:3},{name:"pbr_bumpSampler",group:3},{name:"pbr_diffuseTransmissionSampler",group:3},{name:"pbr_diffuseTransmissionColorSampler",group:3},{name:"pbr_multiscatterColorSampler",group:3}],dependencies:[Pr,Gr,{name:"pbrProjection",bindingLayout:[{name:"pbrProjection",group:0}],source:`struct pbrProjectionUniforms {
  modelViewProjectionMatrix: mat4x4<f32>,
  modelMatrix: mat4x4<f32>,
  normalMatrix: mat4x4<f32>,
  camera: vec3<f32>
};

@group(0) @binding(auto) var<uniform> pbrProjection: pbrProjectionUniforms;
`,vs:vt,fs:vt,getUniforms:e=>e,uniformTypes:{modelViewProjectionMatrix:"mat4x4<f32>",modelMatrix:"mat4x4<f32>",normalMatrix:"mat4x4<f32>",camera:"vec3<f32>"}}],source:Kr,vs:zr,fs:Wr,defines:{LIGHTING_FRAGMENT:!0,HAS_NORMALMAP:!1,HAS_EMISSIVEMAP:!1,HAS_OCCLUSIONMAP:!1,HAS_BASECOLORMAP:!1,HAS_METALROUGHNESSMAP:!1,HAS_SPECULARCOLORMAP:!1,HAS_SPECULARINTENSITYMAP:!1,HAS_TRANSMISSIONMAP:!1,HAS_THICKNESSMAP:!1,HAS_CLEARCOATMAP:!1,HAS_CLEARCOATROUGHNESSMAP:!1,HAS_CLEARCOATNORMALMAP:!1,HAS_SHEENCOLORMAP:!1,HAS_SHEENROUGHNESSMAP:!1,HAS_IRIDESCENCEMAP:!1,HAS_IRIDESCENCETHICKNESSMAP:!1,HAS_ANISOTROPYMAP:!1,HAS_BUMPMAP:!1,HAS_DIFFUSETRANSMISSIONMAP:!1,HAS_DIFFUSETRANSMISSIONCOLORMAP:!1,HAS_MULTISCATTERCOLORMAP:!1,USE_MATERIAL_EXTENSIONS:!1,ALPHA_CUTOFF:!1,USE_IBL:!1,PBR_DEBUG:!1},getUniforms:e=>e,uniformTypes:{unlit:"i32",baseColorMapEnabled:"i32",baseColorFactor:"vec4<f32>",normalMapEnabled:"i32",normalScale:"f32",emissiveMapEnabled:"i32",emissiveFactor:"vec3<f32>",metallicRoughnessValues:"vec2<f32>",metallicRoughnessMapEnabled:"i32",occlusionMapEnabled:"i32",occlusionStrength:"f32",alphaCutoffEnabled:"i32",alphaCutoff:"f32",specularColorFactor:"vec3<f32>",specularIntensityFactor:"f32",specularColorMapEnabled:"i32",specularIntensityMapEnabled:"i32",ior:"f32",transmissionFactor:"f32",transmissionMapEnabled:"i32",thicknessFactor:"f32",attenuationDistance:"f32",attenuationColor:"vec3<f32>",clearcoatFactor:"f32",clearcoatRoughnessFactor:"f32",clearcoatMapEnabled:"i32",clearcoatRoughnessMapEnabled:"i32",sheenColorFactor:"vec3<f32>",sheenRoughnessFactor:"f32",sheenColorMapEnabled:"i32",sheenRoughnessMapEnabled:"i32",iridescenceFactor:"f32",iridescenceIor:"f32",iridescenceThicknessRange:"vec2<f32>",iridescenceMapEnabled:"i32",anisotropyStrength:"f32",anisotropyRotation:"f32",anisotropyDirection:"vec2<f32>",anisotropyMapEnabled:"i32",emissiveStrength:"f32",dispersion:"f32",IBLenabled:"i32",scaleIBLAmbient:"vec2<f32>",scaleDiffBaseMR:"vec4<f32>",scaleFGDSpec:"vec4<f32>",baseColorUVSet:"i32",baseColorUVTransform:"mat3x3<f32>",metallicRoughnessUVSet:"i32",metallicRoughnessUVTransform:"mat3x3<f32>",normalUVSet:"i32",normalUVTransform:"mat3x3<f32>",occlusionUVSet:"i32",occlusionUVTransform:"mat3x3<f32>",emissiveUVSet:"i32",emissiveUVTransform:"mat3x3<f32>",specularColorUVSet:"i32",specularColorUVTransform:"mat3x3<f32>",specularIntensityUVSet:"i32",specularIntensityUVTransform:"mat3x3<f32>",transmissionUVSet:"i32",transmissionUVTransform:"mat3x3<f32>",thicknessUVSet:"i32",thicknessUVTransform:"mat3x3<f32>",clearcoatUVSet:"i32",clearcoatUVTransform:"mat3x3<f32>",clearcoatRoughnessUVSet:"i32",clearcoatRoughnessUVTransform:"mat3x3<f32>",clearcoatNormalUVSet:"i32",clearcoatNormalUVTransform:"mat3x3<f32>",sheenColorUVSet:"i32",sheenColorUVTransform:"mat3x3<f32>",sheenRoughnessUVSet:"i32",sheenRoughnessUVTransform:"mat3x3<f32>",iridescenceUVSet:"i32",iridescenceUVTransform:"mat3x3<f32>",iridescenceThicknessUVSet:"i32",iridescenceThicknessUVTransform:"mat3x3<f32>",anisotropyUVSet:"i32",anisotropyUVTransform:"mat3x3<f32>",bumpFactor:"f32",bumpMapEnabled:"i32",diffuseTransmissionFactor:"f32",diffuseTransmissionMapEnabled:"i32",diffuseTransmissionColorFactor:"vec3<f32>",diffuseTransmissionColorMapEnabled:"i32",multiscatterColorFactor:"vec3<f32>",multiscatterColorMapEnabled:"i32",scatterAnisotropy:"f32",bumpUVSet:"i32",bumpUVTransform:"mat3x3<f32>",diffuseTransmissionUVSet:"i32",diffuseTransmissionUVTransform:"mat3x3<f32>",diffuseTransmissionColorUVSet:"i32",diffuseTransmissionColorUVTransform:"mat3x3<f32>",multiscatterColorUVSet:"i32",multiscatterColorUVTransform:"mat3x3<f32>"}},jr=`
struct VertexInputs {
  @location(0) positions: vec3f,
#ifdef HAS_NORMALS
  @location(1) normals: vec3f,
#endif
#ifdef HAS_TANGENTS
  @location(2) TANGENT: vec4f,
#endif
#ifdef HAS_UV
  @location(3) texCoords: vec2f,
#endif
#ifdef HAS_UV_1
  @location(4) texCoords1: vec2f,
#endif
#ifdef HAS_SKIN
  @location(5) JOINTS_0: vec4u,
  @location(6) WEIGHTS_0: vec4f,
#endif
#ifdef HAS_GLTF_INSTANCING
  @location(8) instanceModelMatrixCol0: vec4f,
  @location(9) instanceModelMatrixCol1: vec4f,
  @location(10) instanceModelMatrixCol2: vec4f,
  @location(11) instanceModelMatrixCol3: vec4f,
  @builtin(instance_index) instanceIndex: u32,
#endif
#ifdef HAS_GPU_CROWD_ANIMATION
  @location(12) instanceAnimationFrames: vec4f,
  @location(13) instanceAnimationBlend: vec4f,
#endif
#ifdef HAS_INSTANCED_MORPH
  @builtin(vertex_index) vertexIndex: u32,
#endif
};

struct FragmentInputs {
  @builtin(position) position: vec4f,
  @location(0) pbrPosition: vec3f,
  @location(1) pbrUV0: vec2f,
  @location(2) pbrUV1: vec2f,
  @location(3) pbrNormal: vec3f,
#ifdef HAS_TANGENTS
  @location(4) pbrTangent: vec4f,
#endif
};

#ifdef HAS_GLTF_INSTANCING
fn getGLTFInstanceNormalMatrix(matrix: mat3x3f) -> mat3x3f {
  let firstCofactor = cross(matrix[1], matrix[2]);
  let inverseDeterminant = 1.0 / dot(matrix[0], firstCofactor);
  return mat3x3f(
    firstCofactor,
    cross(matrix[2], matrix[0]),
    cross(matrix[0], matrix[1])
  ) * inverseDeterminant;
}
#endif

@vertex
fn vertexMain(inputs: VertexInputs) -> FragmentInputs {
  var outputs: FragmentInputs;
  var position = vec4f(inputs.positions, 1.0);
  var normal = vec3f(0.0, 0.0, 1.0);
  var tangent = vec4f(1.0, 0.0, 0.0, 1.0);
  var uv0 = vec2f(0.0, 0.0);
  var uv1 = vec2f(0.0, 0.0);

#ifdef HAS_NORMALS
  normal = inputs.normals;
#endif
#ifdef HAS_UV
  uv0 = inputs.texCoords;
#endif
#ifdef HAS_UV_1
  uv1 = inputs.texCoords1;
#endif
#ifdef HAS_TANGENTS
  tangent = inputs.TANGENT;
#endif

#ifdef HAS_INSTANCED_MORPH
  var animationFrames = vec4f(0.0);
  var animationBlend = vec4f(0.0);
#ifdef HAS_GPU_CROWD_ANIMATION
  animationFrames = inputs.instanceAnimationFrames;
  animationBlend = inputs.instanceAnimationBlend;
#endif
  position = vec4f(
    position.xyz + getGPUCrowdMorphDelta(
      inputs.instanceIndex,
      inputs.vertexIndex,
      0u,
      u32(CROWD_MORPH_VERTEX_COUNT),
      u32(CROWD_MORPH_TARGET_COUNT),
      u32(CROWD_ANIMATION_JOINT_COUNT),
      animationFrames,
      animationBlend,
      u32(CROWD_ANIMATION_FRAME_STRIDE)
    ),
    1.0
  );
#ifdef HAS_NORMALS
  normal = normalize(normal + getGPUCrowdMorphDelta(
    inputs.instanceIndex,
    inputs.vertexIndex,
    1u,
    u32(CROWD_MORPH_VERTEX_COUNT),
    u32(CROWD_MORPH_TARGET_COUNT),
    u32(CROWD_ANIMATION_JOINT_COUNT),
    animationFrames,
    animationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  ));
#endif
#ifdef HAS_TANGENTS
  tangent = vec4f(normalize(tangent.xyz + getGPUCrowdMorphDelta(
    inputs.instanceIndex,
    inputs.vertexIndex,
    2u,
    u32(CROWD_MORPH_VERTEX_COUNT),
    u32(CROWD_MORPH_TARGET_COUNT),
    u32(CROWD_ANIMATION_JOINT_COUNT),
    animationFrames,
    animationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  )), tangent.w);
#endif
#endif

#ifdef HAS_SKIN
#ifdef HAS_GPU_CROWD_ANIMATION
  let skinMatrix = getGPUAnimatedSkinMatrix(
    inputs.WEIGHTS_0,
    inputs.JOINTS_0,
    inputs.instanceAnimationFrames,
    inputs.instanceAnimationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  );
#else
#ifdef HAS_INSTANCED_SKIN
  let skinMatrix = getInstancedSkinMatrix(
    inputs.WEIGHTS_0,
    inputs.JOINTS_0,
    inputs.instanceIndex,
    u32(CROWD_JOINTS_PER_INSTANCE)
  );
#else
  let skinMatrix = getSkinMatrix(inputs.WEIGHTS_0, inputs.JOINTS_0);
#endif
#endif
  position = skinMatrix * position;
  normal = normalize((skinMatrix * vec4f(normal, 0.0)).xyz);
#ifdef HAS_TANGENTS
  tangent = vec4f(normalize((skinMatrix * vec4f(tangent.xyz, 0.0)).xyz), tangent.w);
#endif
#endif

#ifdef HAS_GLTF_INSTANCING
  var instanceMatrix = mat4x4f(
    inputs.instanceModelMatrixCol0,
    inputs.instanceModelMatrixCol1,
    inputs.instanceModelMatrixCol2,
    inputs.instanceModelMatrixCol3
  );
#ifdef HAS_GPU_CROWD_ANIMATION
  instanceMatrix *= sampleGPUAnimationMatrix(
    inputs.instanceAnimationFrames,
    inputs.instanceAnimationBlend,
    0u,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  );
#endif
  position = instanceMatrix * position;
  normal = normalize(getGLTFInstanceNormalMatrix(mat3x3f(
    instanceMatrix[0].xyz,
    instanceMatrix[1].xyz,
    instanceMatrix[2].xyz
  )) * normal);
#ifdef HAS_TANGENTS
  tangent = vec4f(normalize((instanceMatrix * vec4f(tangent.xyz, 0.0)).xyz), tangent.w);
#endif
#endif

  let worldPosition = pbrProjection.modelMatrix * position;

#ifdef HAS_NORMALS
  normal = normalize((pbrProjection.normalMatrix * vec4f(normal, 0.0)).xyz);
#endif
#ifdef HAS_TANGENTS
  let worldTangent = normalize((pbrProjection.modelMatrix * vec4f(tangent.xyz, 0.0)).xyz);
  outputs.pbrTangent = vec4f(worldTangent, tangent.w);
#endif

  outputs.position = pbrProjection.modelViewProjectionMatrix * position;
  outputs.pbrPosition = worldPosition.xyz / worldPosition.w;
  outputs.pbrUV0 = uv0;
  outputs.pbrUV1 = uv1;
  outputs.pbrNormal = normal;
  return outputs;
}

@fragment
fn fragmentMain(inputs: FragmentInputs) -> @location(0) vec4f {
  fragmentInputs.pbr_vPosition = inputs.pbrPosition;
  fragmentInputs.pbr_vUV0 = inputs.pbrUV0;
  fragmentInputs.pbr_vUV1 = inputs.pbrUV1;
  fragmentInputs.pbr_vNormal = inputs.pbrNormal;
#ifdef HAS_TANGENTS
  let tangent = normalize(inputs.pbrTangent.xyz);
  let bitangent = normalize(cross(inputs.pbrNormal, tangent)) * inputs.pbrTangent.w;
  fragmentInputs.pbr_vTBN = mat3x3f(tangent, bitangent, inputs.pbrNormal);
#endif
  return pbr_filterColor(vec4f(1.0));
}
`,$r=`#version 300 es

  // in vec4 POSITION;
  in vec4 positions;

  #ifdef HAS_NORMALS
    // in vec4 NORMAL;
    in vec4 normals;
  #endif

  #ifdef HAS_TANGENTS
    in vec4 TANGENT;
  #endif

  #ifdef HAS_UV
    // in vec2 TEXCOORD_0;
    in vec2 texCoords;
  #endif

  #ifdef HAS_UV_1
    in vec2 texCoords1;
  #endif

  #ifdef HAS_SKIN
    in uvec4 JOINTS_0;
    in vec4 WEIGHTS_0;
  #endif

  #ifdef HAS_GLTF_INSTANCING
    in vec4 instanceModelMatrixCol0;
    in vec4 instanceModelMatrixCol1;
    in vec4 instanceModelMatrixCol2;
    in vec4 instanceModelMatrixCol3;
  #endif

  #ifdef HAS_GPU_CROWD_ANIMATION
    in vec4 instanceAnimationFrames;
    in vec4 instanceAnimationBlend;
  #endif

  void main(void) {
    vec4 _NORMAL = vec4(0.);
    vec4 _TANGENT = vec4(0.);
    vec2 _TEXCOORD_0 = vec2(0.);
    vec2 _TEXCOORD_1 = vec2(0.);

    #ifdef HAS_NORMALS
      _NORMAL = normals;
    #endif

    #ifdef HAS_TANGENTS
      _TANGENT = TANGENT;
    #endif

    #ifdef HAS_UV
      _TEXCOORD_0 = texCoords;
    #endif

    #ifdef HAS_UV_1
      _TEXCOORD_1 = texCoords1;
    #endif

    vec4 pos = positions;

    #ifdef HAS_INSTANCED_MORPH
      vec4 animationFrames = vec4(0.0);
      vec4 animationBlend = vec4(0.0);
      #ifdef HAS_GPU_CROWD_ANIMATION
        animationFrames = instanceAnimationFrames;
        animationBlend = instanceAnimationBlend;
      #endif
      pos.xyz += getGPUCrowdMorphDelta(
        uint(gl_InstanceID),
        uint(gl_VertexID),
        0u,
        uint(CROWD_MORPH_TARGET_COUNT),
        uint(CROWD_ANIMATION_JOINT_COUNT),
        animationFrames,
        animationBlend
      );
      #ifdef HAS_NORMALS
        _NORMAL.xyz = normalize(_NORMAL.xyz + getGPUCrowdMorphDelta(
          uint(gl_InstanceID),
          uint(gl_VertexID),
          1u,
          uint(CROWD_MORPH_TARGET_COUNT),
          uint(CROWD_ANIMATION_JOINT_COUNT),
          animationFrames,
          animationBlend
        ));
      #endif
      #ifdef HAS_TANGENTS
        _TANGENT.xyz = normalize(_TANGENT.xyz + getGPUCrowdMorphDelta(
          uint(gl_InstanceID),
          uint(gl_VertexID),
          2u,
          uint(CROWD_MORPH_TARGET_COUNT),
          uint(CROWD_ANIMATION_JOINT_COUNT),
          animationFrames,
          animationBlend
        ));
      #endif
    #endif

    #ifdef HAS_SKIN
      #ifdef HAS_GPU_CROWD_ANIMATION
        mat4 skinMat = getGPUAnimatedSkinMatrix(
          WEIGHTS_0,
          JOINTS_0,
          instanceAnimationFrames,
          instanceAnimationBlend
        );
      #else
      #ifdef HAS_INSTANCED_SKIN
        mat4 skinMat = getInstancedSkinMatrix(
          WEIGHTS_0,
          JOINTS_0,
          uint(gl_InstanceID),
          uint(CROWD_JOINTS_PER_INSTANCE)
        );
      #else
      mat4 skinMat = getSkinMatrix(WEIGHTS_0, JOINTS_0);
      #endif
      #endif
      pos = skinMat * pos;
      _NORMAL = skinMat * _NORMAL;
      _TANGENT = vec4((skinMat * vec4(_TANGENT.xyz, 0.)).xyz, _TANGENT.w);
    #endif

    #ifdef HAS_GLTF_INSTANCING
      mat4 instanceMatrix = mat4(
        instanceModelMatrixCol0,
        instanceModelMatrixCol1,
        instanceModelMatrixCol2,
        instanceModelMatrixCol3
      );
      #ifdef HAS_GPU_CROWD_ANIMATION
        instanceMatrix *= sampleGPUAnimationMatrix(
          instanceAnimationFrames,
          instanceAnimationBlend,
          0
        );
      #endif
      pos = instanceMatrix * pos;
      _NORMAL = vec4(normalize(transpose(inverse(mat3(instanceMatrix))) * _NORMAL.xyz), 0.0);
      _TANGENT = vec4(normalize(mat3(instanceMatrix) * _TANGENT.xyz), _TANGENT.w);
    #endif

    pbr_setPositionNormalTangentUV(pos, _NORMAL, _TANGENT, _TEXCOORD_0, _TEXCOORD_1);
    gl_Position = pbrProjection.modelViewProjectionMatrix * pos;
  }
`,Xr=`#version 300 es
  out vec4 fragmentColor;

  void main(void) {
    vec3 pos = pbr_vPosition;
    fragmentColor = pbr_filterColor(vec4(1.0));
  }
`;function St(e,t){const r=t.materialFactory||new ht(e,{modules:[ue]}),n={...t.parsedPPBRMaterial.uniforms};delete n.camera;const i=Object.fromEntries(Object.entries({...n,...t.parsedPPBRMaterial.bindings}).filter(([a,s])=>r.ownsBinding(a)&&Jr(s))),o=r.createMaterial({id:t.id,bindings:i});return o.setProps({pbrMaterial:n}),o}function qr(e,t){const{id:r,geometry:n,parsedPPBRMaterial:i,vertexCount:o,modelOptions:a={},instanceMatrices:s,morphTargets:c=[]}=t,l=a.userData?.gltfAnimatedCrowd;if(l&&s)throw new Error("Nested glTF crowd instancing is unsupported");L.info(4,"createGLTFModel defines: ",i.defines)();const p=[],m={depthWriteEnabled:!0,depthCompare:"less",depthFormat:"depth24plus",cullMode:"back"},f={},u=[],d=[],h=[],g=!!l?.gpuAnimation;if(s||l)for(let w=0;w<4;w++){const D=new Float32Array((l?.capacity||s?.length||0)*4);s?.forEach((le,Z)=>{for(let te=0;te<4;te++)D[Z*4+te]=le[w*4+te]});const K=`instanceModelMatrixCol${w}`,ie=e.createBuffer({id:`${r||"gltf"}-${K}`,data:D,usage:B.VERTEX|B.COPY_DST});f[K]=ie,u.push({name:K,format:"float32x4",stepMode:"instance"}),p.push(ie),d.push(ie),h.push(D)}let b,_,S,v;if(l&&g){b=new Float32Array(l.capacity*4),S=new Float32Array(l.capacity*4);for(const[w,D]of[["instanceAnimationFrames",b],["instanceAnimationBlend",S]]){const K=e.createBuffer({id:`${r||"gltf"}-${w}`,data:D,usage:B.VERTEX|B.COPY_DST});f[w]=K,u.push({name:w,format:"float32x4",stepMode:"instance"}),p.push(K),w==="instanceAnimationFrames"?_=K:v=K}}const R=!!i.defines.HAS_SKIN,T=!!(l&&R&&!g);let M,A;l&&T&&(A=new Float32Array(l.capacity*l.jointsPerInstance*16),M=e.type==="webgpu"?e.createBuffer({id:`${r||"gltf"}-crowd-joint-matrices`,byteLength:A.byteLength,usage:B.STORAGE|B.COPY_DST}):e.createTexture({id:`${r||"gltf"}-crowd-joint-matrices`,format:"rgba32float",width:l.jointsPerInstance*4,height:l.capacity,usage:G.SAMPLE|G.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}}),p.push(M));const x=l?c.length:0,C=Math.floor((n.attributes.POSITION?.value.length||0)/3);let E,V,O;if(l&&x>0&&C>0){const w=new Float32Array(x*3*C*4);for(const[D,K]of c.entries())for(const[ie,le]of["POSITION","NORMAL","TANGENT"].entries()){const Z=K[le];if(!Z)continue;const te=le==="TANGENT"&&Z.length===C*4?4:3;for(let fe=0;fe<C;fe++){const Ae=((D*3+ie)*C+fe)*4,ye=fe*te;w[Ae]=Z[ye]||0,w[Ae+1]=Z[ye+1]||0,w[Ae+2]=Z[ye+2]||0}}if(E=Le(e,`${r||"gltf"}-crowd-morph-targets`,w,C,x*3),p.push(E),!g){const D=Math.ceil(x/4);V=new Float32Array(l.capacity*D*4),O=Le(e,`${r||"gltf"}-crowd-morph-weights`,V,D,l.capacity),p.push(O)}}const y=R&&l?l.jointsPerInstance:0,H=4+y*4+x;let ee,xe;l?.gpuAnimation&&(xe=new Float32Array(l.gpuAnimation.frameCount*H*4),ee=Le(e,`${r||"gltf"}-crowd-animation-frames`,xe,H,l.gpuAnimation.frameCount),p.push(ee));let Ce=jr;for(const[w,D]of[["CROWD_JOINTS_PER_INSTANCE",l?.jointsPerInstance||0],["CROWD_MORPH_VERTEX_COUNT",C],["CROWD_MORPH_TARGET_COUNT",x],["CROWD_ANIMATION_JOINT_COUNT",y],["CROWD_ANIMATION_FRAME_STRIDE",H]])Ce=Ce.replaceAll(`u32(${w})`,`u32(${D})`);const ft={id:r,source:Ce,vs:$r,fs:Xr,geometry:n,topology:n.topology,vertexCount:o,modules:[ue,Dr,...l?[Hr]:[]],...a,...s||l?{attributes:{...a.attributes,...f},bufferLayout:[...a.bufferLayout||[],...u],instanceCount:s?.length||0,isInstanced:!0}:{},defines:{...i.defines,...a.defines,...s||l?{HAS_GLTF_INSTANCING:!0}:{},...T?{HAS_INSTANCED_SKIN:!0,CROWD_JOINTS_PER_INSTANCE:l.jointsPerInstance}:{},...g?{HAS_GPU_CROWD_ANIMATION:!0,CROWD_ANIMATION_FRAME_STRIDE:H}:{},...E?{HAS_INSTANCED_MORPH:!0,CROWD_MORPH_TARGET_COUNT:x}:{},...l?{CROWD_ANIMATION_JOINT_COUNT:y}:{}},parameters:{...m,...i.parameters,...a.parameters}},pt=t.material||St(e,{id:r?`${r}-material`:void 0,parsedPPBRMaterial:i});ft.material=pt;const ne=new Ur(e,ft),Ir={...i.uniforms,...a.uniforms,...i.bindings,...a.bindings},xr=Yr(ne.shaderInputs.getModules(),pt,Ir);ne.shaderInputs.setProps(xr),M&&ne.shaderInputs.setProps({skin:{jointMatrices:[],skinJointMatrices:M}}),(ee||E||O)&&ne.shaderInputs.setProps({gpuAnimation:{...ee?{gpuAnimationFrames:ee}:{},...E?{gpuMorphTargets:E}:{},...O?{gpuMorphWeights:O}:{}}});const ut=new Q({managedResources:p,model:ne,bounds:t.bounds,instanceMatrices:s});return l&&(ut.userData.gltfAnimatedCrowd={transformBuffers:d,transformColumns:h,skinJointMatrices:M,jointMatrices:A,jointsPerInstance:l.jointsPerInstance,morphTargetCount:x,morphTargetData:E,morphWeights:V,morphWeightData:O,animationFrames:ee,animationFrameValues:xe,animationFrameStride:H,animationJointCount:y,animationParameters:b,animationParameterBuffer:_,animationBlend:S,animationBlendBuffer:v}),ut}function Le(e,t,r,n,i){if(e.type==="webgpu")return e.createBuffer({id:t,data:r,usage:B.STORAGE|B.COPY_DST});const o=e.createTexture({id:t,format:"rgba32float",width:n,height:i,usage:G.SAMPLE|G.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}});return o.writeData(r,{width:n,height:i}),o}function Jr(e){return e instanceof B||e instanceof Ne||e instanceof Fr||e instanceof G||e instanceof Or}function Yr(e,t,r){const n=new Map;for(const o of e){for(const a of Object.keys(o.uniformTypes||{}))n.set(a,o.name);for(const a of o.bindingLayout||[])n.set(a.name,o.name)}const i={};for(const[o,a]of Object.entries(r)){if(a===void 0)continue;const s=n.get(o);!s||t.ownsModule(s)||(i[s]||={},i[s][o]=a)}return i}globalThis.mathgl=globalThis.mathgl||{config:{EPSILON:1e-12,debug:!1,precision:4,printTypes:!1,printDegrees:!1,printRowMajor:!0,_cartographicRadians:!1}};var z=globalThis.mathgl.config;function Zr(e,{precision:t=z.precision}={}){return e=Qr(e),`${parseFloat(e.toPrecision(t))}`}function Ue(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&!(e instanceof DataView)}function _t(e,t,r){const n=z.EPSILON;r&&(z.EPSILON=r);try{if(e===t)return!0;if(Ue(e)&&Ue(t)){if(e.length!==t.length)return!1;for(let i=0;i<e.length;++i)if(!_t(e[i],t[i]))return!1;return!0}return e&&e.equals?e.equals(t):t&&t.equals?t.equals(e):typeof e=="number"&&typeof t=="number"?Math.abs(e-t)<=z.EPSILON*Math.max(1,Math.abs(e),Math.abs(t)):!1}finally{z.EPSILON=n}}function Qr(e){return Math.round(e/z.EPSILON)*z.EPSILON}var en=class extends Array{clone(){return new this.constructor().copy(this)}fromArray(e,t=0){for(let r=0;r<this.ELEMENTS;++r)this[r]=e[r+t];return this.check()}toArray(e=[],t=0){for(let r=0;r<this.ELEMENTS;++r)e[t+r]=this[r];return e}toObject(e){return e}from(e){return Array.isArray(e)?this.copy(e):this.fromObject(e)}to(e){return e===this?this:Ue(e)?this.toArray(e):this.toObject(e)}toTarget(e){return e?this.to(e):this}toFloat32Array(){return new Float32Array(this)}toString(){return this.formatString(z)}formatString(e){let t="";for(let r=0;r<this.ELEMENTS;++r)t+=(r>0?", ":"")+Zr(this[r],e);return`${e.printTypes?this.constructor.name:""}[${t}]`}equals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(!_t(this[t],e[t]))return!1;return!0}exactEquals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(this[t]!==e[t])return!1;return!0}negate(){for(let e=0;e<this.ELEMENTS;++e)this[e]=-this[e];return this.check()}lerp(e,t,r){if(r===void 0)return this.lerp(this,e,t);for(let n=0;n<this.ELEMENTS;++n){const i=e[n],o=typeof t=="number"?t:t[n];this[n]=i+r*(o-i)}return this.check()}min(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.min(e[t],this[t]);return this.check()}max(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.max(e[t],this[t]);return this.check()}clamp(e,t){for(let r=0;r<this.ELEMENTS;++r)this[r]=Math.min(Math.max(this[r],e[r]),t[r]);return this.check()}add(...e){for(const t of e)for(let r=0;r<this.ELEMENTS;++r)this[r]+=t[r];return this.check()}subtract(...e){for(const t of e)for(let r=0;r<this.ELEMENTS;++r)this[r]-=t[r];return this.check()}scale(e){if(typeof e=="number")for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;else for(let t=0;t<this.ELEMENTS&&t<e.length;++t)this[t]*=e[t];return this.check()}multiplyByScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;return this.check()}check(){if(z.debug&&!this.validate())throw new Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let e=this.length===this.ELEMENTS;for(let t=0;t<this.ELEMENTS;++t)e=e&&Number.isFinite(this[t]);return e}sub(e){return this.subtract(e)}setScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=e;return this.check()}addScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]+=e;return this.check()}subScalar(e){return this.addScalar(-e)}multiplyScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;return this.check()}divideScalar(e){return this.multiplyByScalar(1/e)}clampScalar(e,t){for(let r=0;r<this.ELEMENTS;++r)this[r]=Math.min(Math.max(this[r],e),t);return this.check()}get elements(){return this}};function tn(e,t){if(e.length!==t)return!1;for(let r=0;r<e.length;++r)if(!Number.isFinite(e[r]))return!1;return!0}function rn(e){if(!Number.isFinite(e))throw new Error(`Invalid number ${JSON.stringify(e)}`);return e}function me(e,t,r=""){if(z.debug&&!tn(e,t))throw new Error(`math.gl: ${r} some fields set to invalid numbers'`);return e}var re=typeof Float32Array<"u"?Float32Array:Array;function nn(){const e=new re(2);return re!=Float32Array&&(e[0]=0,e[1]=0),e}function on(e,t,r){const n=t[0],i=t[1];return e[0]=r[0]*n+r[3]*i+r[6],e[1]=r[1]*n+r[4]*i+r[7],e}function an(e,t,r){const n=t[0],i=t[1];return e[0]=r[0]*n+r[4]*i+r[12],e[1]=r[1]*n+r[5]*i+r[13],e}(function(){const e=nn();return function(t,r,n,i,o,a){let s,c;for(r||(r=2),n||(n=0),i?c=Math.min(i*r+n,t.length):c=t.length,s=n;s<c;s+=r)e[0]=t[s],e[1]=t[s+1],o(e,e,a),t[s]=e[0],t[s+1]=e[1];return t}})();function sn(e,t,r){const n=t[0],i=t[1],o=r[3]*n+r[7]*i||1;return e[0]=(r[0]*n+r[4]*i)/o,e[1]=(r[1]*n+r[5]*i)/o,e}function cn(e,t,r){const n=t[0],i=t[1],o=t[2],a=r[3]*n+r[7]*i+r[11]*o||1;return e[0]=(r[0]*n+r[4]*i+r[8]*o)/a,e[1]=(r[1]*n+r[5]*i+r[9]*o)/a,e[2]=(r[2]*n+r[6]*i+r[10]*o)/a,e}function ln(e,t,r){const n=t[0],i=t[1],o=t[2];return e[0]=r[0]*n+r[3]*i+r[6]*o,e[1]=r[1]*n+r[4]*i+r[7]*o,e[2]=r[2]*n+r[5]*i+r[8]*o,e[3]=t[3],e}function fn(){const e=new re(3);return re!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0),e}function pn(e,t,r){const n=t[0],i=t[1],o=t[2];let a=r[3]*n+r[7]*i+r[11]*o+r[15];return a=a||1,e[0]=(r[0]*n+r[4]*i+r[8]*o+r[12])/a,e[1]=(r[1]*n+r[5]*i+r[9]*o+r[13])/a,e[2]=(r[2]*n+r[6]*i+r[10]*o+r[14])/a,e}function un(e,t,r){const n=t[0],i=t[1],o=t[2];return e[0]=n*r[0]+i*r[3]+o*r[6],e[1]=n*r[1]+i*r[4]+o*r[7],e[2]=n*r[2]+i*r[5]+o*r[8],e}(function(){const e=fn();return function(t,r,n,i,o,a){let s,c;for(r||(r=3),n||(n=0),i?c=Math.min(i*r+n,t.length):c=t.length,s=n;s<c;s+=r)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],o(e,e,a),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2];return t}})();var Rt=class extends en{toString(){let e="[";if(z.printRowMajor){e+="row-major:";for(let t=0;t<this.RANK;++t)for(let r=0;r<this.RANK;++r)e+=` ${this[r*this.RANK+t]}`}else{e+="column-major:";for(let t=0;t<this.ELEMENTS;++t)e+=` ${this[t]}`}return e+="]",e}getElementIndex(e,t){return t*this.RANK+e}getElement(e,t){return this[t*this.RANK+e]}setElement(e,t,r){return this[t*this.RANK+e]=rn(r),this}getColumn(e,t=new Array(this.RANK).fill(-0)){const r=e*this.RANK;for(let n=0;n<this.RANK;++n)t[n]=this[r+n];return t}setColumn(e,t){const r=e*this.RANK;for(let n=0;n<this.RANK;++n)this[r+n]=t[n];return this}};function mn(e,t){if(e===t){const r=t[1],n=t[2],i=t[5];e[1]=t[3],e[2]=t[6],e[3]=r,e[5]=t[7],e[6]=n,e[7]=i}else e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8];return e}function dn(e,t){const r=t[0],n=t[1],i=t[2],o=t[3],a=t[4],s=t[5],c=t[6],l=t[7],p=t[8],m=p*a-s*l,f=-p*o+s*c,u=l*o-a*c;let d=r*m+n*f+i*u;return d?(d=1/d,e[0]=m*d,e[1]=(-p*n+i*l)*d,e[2]=(s*n-i*a)*d,e[3]=f*d,e[4]=(p*r-i*c)*d,e[5]=(-s*r+i*o)*d,e[6]=u*d,e[7]=(-l*r+n*c)*d,e[8]=(a*r-n*o)*d,e):null}function hn(e){const t=e[0],r=e[1],n=e[2],i=e[3],o=e[4],a=e[5],s=e[6],c=e[7],l=e[8];return t*(l*o-a*c)+r*(-l*i+a*s)+n*(c*i-o*s)}function Tt(e,t,r){const n=t[0],i=t[1],o=t[2],a=t[3],s=t[4],c=t[5],l=t[6],p=t[7],m=t[8],f=r[0],u=r[1],d=r[2],h=r[3],g=r[4],b=r[5],_=r[6],S=r[7],v=r[8];return e[0]=f*n+u*a+d*l,e[1]=f*i+u*s+d*p,e[2]=f*o+u*c+d*m,e[3]=h*n+g*a+b*l,e[4]=h*i+g*s+b*p,e[5]=h*o+g*c+b*m,e[6]=_*n+S*a+v*l,e[7]=_*i+S*s+v*p,e[8]=_*o+S*c+v*m,e}function gn(e,t,r){const n=t[0],i=t[1],o=t[2],a=t[3],s=t[4],c=t[5],l=t[6],p=t[7],m=t[8],f=r[0],u=r[1];return e[0]=n,e[1]=i,e[2]=o,e[3]=a,e[4]=s,e[5]=c,e[6]=f*n+u*a+l,e[7]=f*i+u*s+p,e[8]=f*o+u*c+m,e}function bn(e,t,r){const n=t[0],i=t[1],o=t[2],a=t[3],s=t[4],c=t[5],l=t[6],p=t[7],m=t[8],f=Math.sin(r),u=Math.cos(r);return e[0]=u*n+f*a,e[1]=u*i+f*s,e[2]=u*o+f*c,e[3]=u*a-f*n,e[4]=u*s-f*i,e[5]=u*c-f*o,e[6]=l,e[7]=p,e[8]=m,e}function Mt(e,t,r){const n=r[0],i=r[1];return e[0]=n*t[0],e[1]=n*t[1],e[2]=n*t[2],e[3]=i*t[3],e[4]=i*t[4],e[5]=i*t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function vn(e,t){const r=t[0],n=t[1],i=t[2],o=t[3],a=r+r,s=n+n,c=i+i,l=r*a,p=n*a,m=n*s,f=i*a,u=i*s,d=i*c,h=o*a,g=o*s,b=o*c;return e[0]=1-m-d,e[3]=p-b,e[6]=f+g,e[1]=p+b,e[4]=1-l-d,e[7]=u-h,e[2]=f-g,e[5]=u+h,e[8]=1-l-m,e}var Pe;(function(e){e[e.COL0ROW0=0]="COL0ROW0",e[e.COL0ROW1=1]="COL0ROW1",e[e.COL0ROW2=2]="COL0ROW2",e[e.COL1ROW0=3]="COL1ROW0",e[e.COL1ROW1=4]="COL1ROW1",e[e.COL1ROW2=5]="COL1ROW2",e[e.COL2ROW0=6]="COL2ROW0",e[e.COL2ROW1=7]="COL2ROW1",e[e.COL2ROW2=8]="COL2ROW2"})(Pe||(Pe={}));var Sn=Object.freeze([1,0,0,0,1,0,0,0,1]),J=class extends Rt{static get IDENTITY(){return Rn()}static get ZERO(){return _n()}get ELEMENTS(){return 9}get RANK(){return 3}get INDICES(){return Pe}constructor(e,...t){super(-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):t.length>0?this.copy([e,...t]):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this.check()}identity(){return this.copy(Sn)}fromObject(e){return this.check()}fromQuaternion(e){return vn(this,e),this.check()}set(e,t,r,n,i,o,a,s,c){return this[0]=e,this[1]=t,this[2]=r,this[3]=n,this[4]=i,this[5]=o,this[6]=a,this[7]=s,this[8]=c,this.check()}setRowMajor(e,t,r,n,i,o,a,s,c){return this[0]=e,this[1]=n,this[2]=a,this[3]=t,this[4]=i,this[5]=s,this[6]=r,this[7]=o,this[8]=c,this.check()}determinant(){return hn(this)}transpose(){return mn(this,this),this.check()}invert(){return dn(this,this),this.check()}multiplyLeft(e){return Tt(this,e,this),this.check()}multiplyRight(e){return Tt(this,this,e),this.check()}rotate(e){return bn(this,this,e),this.check()}scale(e){return Array.isArray(e)?Mt(this,this,e):Mt(this,this,[e,e]),this.check()}translate(e){return gn(this,this,e),this.check()}transform(e,t){let r;switch(e.length){case 2:r=on(t||[-0,-0],e,this);break;case 3:r=un(t||[-0,-0,-0],e,this);break;case 4:r=ln(t||[-0,-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return me(r,e.length),r}transformVector(e,t){return this.transform(e,t)}transformVector2(e,t){return this.transform(e,t)}transformVector3(e,t){return this.transform(e,t)}},de,he=null;function _n(){return de||(de=new J([0,0,0,0,0,0,0,0,0]),Object.freeze(de)),de}function Rn(){return he||(he=new J,Object.freeze(he)),he}function Tn(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function Mn(e,t){if(e===t){const r=t[1],n=t[2],i=t[3],o=t[6],a=t[7],s=t[11];e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=r,e[6]=t[9],e[7]=t[13],e[8]=n,e[9]=o,e[11]=t[14],e[12]=i,e[13]=a,e[14]=s}else e[0]=t[0],e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=t[1],e[5]=t[5],e[6]=t[9],e[7]=t[13],e[8]=t[2],e[9]=t[6],e[10]=t[10],e[11]=t[14],e[12]=t[3],e[13]=t[7],e[14]=t[11],e[15]=t[15];return e}function In(e,t){const r=t[0],n=t[1],i=t[2],o=t[3],a=t[4],s=t[5],c=t[6],l=t[7],p=t[8],m=t[9],f=t[10],u=t[11],d=t[12],h=t[13],g=t[14],b=t[15],_=r*s-n*a,S=r*c-i*a,v=r*l-o*a,R=n*c-i*s,T=n*l-o*s,M=i*l-o*c,A=p*h-m*d,x=p*g-f*d,C=p*b-u*d,E=m*g-f*h,V=m*b-u*h,O=f*b-u*g;let y=_*O-S*V+v*E+R*C-T*x+M*A;return y?(y=1/y,e[0]=(s*O-c*V+l*E)*y,e[1]=(i*V-n*O-o*E)*y,e[2]=(h*M-g*T+b*R)*y,e[3]=(f*T-m*M-u*R)*y,e[4]=(c*C-a*O-l*x)*y,e[5]=(r*O-i*C+o*x)*y,e[6]=(g*v-d*M-b*S)*y,e[7]=(p*M-f*v+u*S)*y,e[8]=(a*V-s*C+l*A)*y,e[9]=(n*C-r*V-o*A)*y,e[10]=(d*T-h*v+b*_)*y,e[11]=(m*v-p*T-u*_)*y,e[12]=(s*x-a*E-c*A)*y,e[13]=(r*E-n*x+i*A)*y,e[14]=(h*S-d*R-g*_)*y,e[15]=(p*R-m*S+f*_)*y,e):null}function xn(e){const t=e[0],r=e[1],n=e[2],i=e[3],o=e[4],a=e[5],s=e[6],c=e[7],l=e[8],p=e[9],m=e[10],f=e[11],u=e[12],d=e[13],h=e[14],g=e[15],b=t*a-r*o,_=t*s-n*o,S=r*s-n*a,v=l*d-p*u,R=l*h-m*u,T=p*h-m*d,M=t*T-r*R+n*v,A=o*T-a*R+s*v,x=l*S-p*_+m*b,C=u*S-d*_+h*b;return c*M-i*A+g*x-f*C}function It(e,t,r){const n=t[0],i=t[1],o=t[2],a=t[3],s=t[4],c=t[5],l=t[6],p=t[7],m=t[8],f=t[9],u=t[10],d=t[11],h=t[12],g=t[13],b=t[14],_=t[15];let S=r[0],v=r[1],R=r[2],T=r[3];return e[0]=S*n+v*s+R*m+T*h,e[1]=S*i+v*c+R*f+T*g,e[2]=S*o+v*l+R*u+T*b,e[3]=S*a+v*p+R*d+T*_,S=r[4],v=r[5],R=r[6],T=r[7],e[4]=S*n+v*s+R*m+T*h,e[5]=S*i+v*c+R*f+T*g,e[6]=S*o+v*l+R*u+T*b,e[7]=S*a+v*p+R*d+T*_,S=r[8],v=r[9],R=r[10],T=r[11],e[8]=S*n+v*s+R*m+T*h,e[9]=S*i+v*c+R*f+T*g,e[10]=S*o+v*l+R*u+T*b,e[11]=S*a+v*p+R*d+T*_,S=r[12],v=r[13],R=r[14],T=r[15],e[12]=S*n+v*s+R*m+T*h,e[13]=S*i+v*c+R*f+T*g,e[14]=S*o+v*l+R*u+T*b,e[15]=S*a+v*p+R*d+T*_,e}function Cn(e,t,r){const n=r[0],i=r[1],o=r[2];let a,s,c,l,p,m,f,u,d,h,g,b;return t===e?(e[12]=t[0]*n+t[4]*i+t[8]*o+t[12],e[13]=t[1]*n+t[5]*i+t[9]*o+t[13],e[14]=t[2]*n+t[6]*i+t[10]*o+t[14],e[15]=t[3]*n+t[7]*i+t[11]*o+t[15]):(a=t[0],s=t[1],c=t[2],l=t[3],p=t[4],m=t[5],f=t[6],u=t[7],d=t[8],h=t[9],g=t[10],b=t[11],e[0]=a,e[1]=s,e[2]=c,e[3]=l,e[4]=p,e[5]=m,e[6]=f,e[7]=u,e[8]=d,e[9]=h,e[10]=g,e[11]=b,e[12]=a*n+p*i+d*o+t[12],e[13]=s*n+m*i+h*o+t[13],e[14]=c*n+f*i+g*o+t[14],e[15]=l*n+u*i+b*o+t[15]),e}function An(e,t,r){const n=r[0],i=r[1],o=r[2];return e[0]=t[0]*n,e[1]=t[1]*n,e[2]=t[2]*n,e[3]=t[3]*n,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*o,e[9]=t[9]*o,e[10]=t[10]*o,e[11]=t[11]*o,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function yn(e,t,r,n){let i=n[0],o=n[1],a=n[2],s=Math.sqrt(i*i+o*o+a*a),c,l,p,m,f,u,d,h,g,b,_,S,v,R,T,M,A,x,C,E,V,O,y,H;return s<1e-6?null:(s=1/s,i*=s,o*=s,a*=s,l=Math.sin(r),c=Math.cos(r),p=1-c,m=t[0],f=t[1],u=t[2],d=t[3],h=t[4],g=t[5],b=t[6],_=t[7],S=t[8],v=t[9],R=t[10],T=t[11],M=i*i*p+c,A=o*i*p+a*l,x=a*i*p-o*l,C=i*o*p-a*l,E=o*o*p+c,V=a*o*p+i*l,O=i*a*p+o*l,y=o*a*p-i*l,H=a*a*p+c,e[0]=m*M+h*A+S*x,e[1]=f*M+g*A+v*x,e[2]=u*M+b*A+R*x,e[3]=d*M+_*A+T*x,e[4]=m*C+h*E+S*V,e[5]=f*C+g*E+v*V,e[6]=u*C+b*E+R*V,e[7]=d*C+_*E+T*V,e[8]=m*O+h*y+S*H,e[9]=f*O+g*y+v*H,e[10]=u*O+b*y+R*H,e[11]=d*O+_*y+T*H,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function Nn(e,t,r){const n=Math.sin(r),i=Math.cos(r),o=t[4],a=t[5],s=t[6],c=t[7],l=t[8],p=t[9],m=t[10],f=t[11];return t!==e&&(e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[4]=o*i+l*n,e[5]=a*i+p*n,e[6]=s*i+m*n,e[7]=c*i+f*n,e[8]=l*i-o*n,e[9]=p*i-a*n,e[10]=m*i-s*n,e[11]=f*i-c*n,e}function En(e,t,r){const n=Math.sin(r),i=Math.cos(r),o=t[0],a=t[1],s=t[2],c=t[3],l=t[8],p=t[9],m=t[10],f=t[11];return t!==e&&(e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=o*i-l*n,e[1]=a*i-p*n,e[2]=s*i-m*n,e[3]=c*i-f*n,e[8]=o*n+l*i,e[9]=a*n+p*i,e[10]=s*n+m*i,e[11]=c*n+f*i,e}function Ln(e,t,r){const n=Math.sin(r),i=Math.cos(r),o=t[0],a=t[1],s=t[2],c=t[3],l=t[4],p=t[5],m=t[6],f=t[7];return t!==e&&(e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=o*i+l*n,e[1]=a*i+p*n,e[2]=s*i+m*n,e[3]=c*i+f*n,e[4]=l*i-o*n,e[5]=p*i-a*n,e[6]=m*i-s*n,e[7]=f*i-c*n,e}function Un(e,t){const r=t[0],n=t[1],i=t[2],o=t[3],a=r+r,s=n+n,c=i+i,l=r*a,p=n*a,m=n*s,f=i*a,u=i*s,d=i*c,h=o*a,g=o*s,b=o*c;return e[0]=1-m-d,e[1]=p+b,e[2]=f-g,e[3]=0,e[4]=p-b,e[5]=1-l-d,e[6]=u+h,e[7]=0,e[8]=f+g,e[9]=u-h,e[10]=1-l-m,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function Pn(e,t,r,n,i,o,a){const s=1/(r-t),c=1/(i-n),l=1/(o-a);return e[0]=o*2*s,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=o*2*c,e[6]=0,e[7]=0,e[8]=(r+t)*s,e[9]=(i+n)*c,e[10]=(a+o)*l,e[11]=-1,e[12]=0,e[13]=0,e[14]=a*o*2*l,e[15]=0,e}function On(e,t,r,n,i){const o=1/Math.tan(t/2);if(e[0]=o/r,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=o,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=-1,e[12]=0,e[13]=0,e[15]=0,i!=null&&i!==1/0){const a=1/(n-i);e[10]=(i+n)*a,e[14]=2*i*n*a}else e[10]=-1,e[14]=-2*n;return e}var wn=On;function Fn(e,t,r,n,i,o,a){const s=1/(t-r),c=1/(n-i),l=1/(o-a);return e[0]=-2*s,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*c,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*l,e[11]=0,e[12]=(t+r)*s,e[13]=(i+n)*c,e[14]=(a+o)*l,e[15]=1,e}var Vn=Fn;function Dn(e,t,r,n){let i,o,a,s,c,l,p,m,f,u;const d=t[0],h=t[1],g=t[2],b=n[0],_=n[1],S=n[2],v=r[0],R=r[1],T=r[2];return Math.abs(d-v)<1e-6&&Math.abs(h-R)<1e-6&&Math.abs(g-T)<1e-6?Tn(e):(m=d-v,f=h-R,u=g-T,i=1/Math.sqrt(m*m+f*f+u*u),m*=i,f*=i,u*=i,o=_*u-S*f,a=S*m-b*u,s=b*f-_*m,i=Math.sqrt(o*o+a*a+s*s),i?(i=1/i,o*=i,a*=i,s*=i):(o=0,a=0,s=0),c=f*s-u*a,l=u*o-m*s,p=m*a-f*o,i=Math.sqrt(c*c+l*l+p*p),i?(i=1/i,c*=i,l*=i,p*=i):(c=0,l=0,p=0),e[0]=o,e[1]=c,e[2]=m,e[3]=0,e[4]=a,e[5]=l,e[6]=f,e[7]=0,e[8]=s,e[9]=p,e[10]=u,e[11]=0,e[12]=-(o*d+a*h+s*g),e[13]=-(c*d+l*h+p*g),e[14]=-(m*d+f*h+u*g),e[15]=1,e)}function Bn(){const e=new re(4);return re!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0,e[3]=0),e}function Hn(e,t,r){const n=t[0],i=t[1],o=t[2],a=t[3];return e[0]=r[0]*n+r[4]*i+r[8]*o+r[12]*a,e[1]=r[1]*n+r[5]*i+r[9]*o+r[13]*a,e[2]=r[2]*n+r[6]*i+r[10]*o+r[14]*a,e[3]=r[3]*n+r[7]*i+r[11]*o+r[15]*a,e}(function(){const e=Bn();return function(t,r,n,i,o,a){let s,c;for(r||(r=4),n||(n=0),i?c=Math.min(i*r+n,t.length):c=t.length,s=n;s<c;s+=r)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],e[3]=t[s+3],o(e,e,a),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2],t[s+3]=e[3];return t}})();var Oe;(function(e){e[e.COL0ROW0=0]="COL0ROW0",e[e.COL0ROW1=1]="COL0ROW1",e[e.COL0ROW2=2]="COL0ROW2",e[e.COL0ROW3=3]="COL0ROW3",e[e.COL1ROW0=4]="COL1ROW0",e[e.COL1ROW1=5]="COL1ROW1",e[e.COL1ROW2=6]="COL1ROW2",e[e.COL1ROW3=7]="COL1ROW3",e[e.COL2ROW0=8]="COL2ROW0",e[e.COL2ROW1=9]="COL2ROW1",e[e.COL2ROW2=10]="COL2ROW2",e[e.COL2ROW3=11]="COL2ROW3",e[e.COL3ROW0=12]="COL3ROW0",e[e.COL3ROW1=13]="COL3ROW1",e[e.COL3ROW2=14]="COL3ROW2",e[e.COL3ROW3=15]="COL3ROW3"})(Oe||(Oe={}));var kn=45*Math.PI/180,Gn=1,we=.1,Fe=500,zn=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),q=class extends Rt{static get IDENTITY(){return Kn()}static get ZERO(){return Wn()}get ELEMENTS(){return 16}get RANK(){return 4}get INDICES(){return Oe}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this[9]=e[9],this[10]=e[10],this[11]=e[11],this[12]=e[12],this[13]=e[13],this[14]=e[14],this[15]=e[15],this.check()}set(e,t,r,n,i,o,a,s,c,l,p,m,f,u,d,h){return this[0]=e,this[1]=t,this[2]=r,this[3]=n,this[4]=i,this[5]=o,this[6]=a,this[7]=s,this[8]=c,this[9]=l,this[10]=p,this[11]=m,this[12]=f,this[13]=u,this[14]=d,this[15]=h,this.check()}setRowMajor(e,t,r,n,i,o,a,s,c,l,p,m,f,u,d,h){return this[0]=e,this[1]=i,this[2]=c,this[3]=f,this[4]=t,this[5]=o,this[6]=l,this[7]=u,this[8]=r,this[9]=a,this[10]=p,this[11]=d,this[12]=n,this[13]=s,this[14]=m,this[15]=h,this.check()}toRowMajor(e){return e[0]=this[0],e[1]=this[4],e[2]=this[8],e[3]=this[12],e[4]=this[1],e[5]=this[5],e[6]=this[9],e[7]=this[13],e[8]=this[2],e[9]=this[6],e[10]=this[10],e[11]=this[14],e[12]=this[3],e[13]=this[7],e[14]=this[11],e[15]=this[15],e}identity(){return this.copy(zn)}fromObject(e){return this.check()}fromQuaternion(e){return Un(this,e),this.check()}frustum(e){const{left:t,right:r,bottom:n,top:i,near:o=we,far:a=Fe}=e;return a===1/0?jn(this,t,r,n,i,o):Pn(this,t,r,n,i,o,a),this.check()}lookAt(e){const{eye:t,center:r=[0,0,0],up:n=[0,1,0]}=e;return Dn(this,t,r,n),this.check()}ortho(e){const{left:t,right:r,bottom:n,top:i,near:o=we,far:a=Fe}=e;return Vn(this,t,r,n,i,o,a),this.check()}orthographic(e){const{fovy:t=kn,aspect:r=Gn,focalDistance:n=1,near:i=we,far:o=Fe}=e;xt(t);const a=t/2,s=n*Math.tan(a),c=s*r;return this.ortho({left:-c,right:c,bottom:-s,top:s,near:i,far:o})}perspective(e){const{fovy:t=45*Math.PI/180,aspect:r=1,near:n=.1,far:i=500}=e;return xt(t),wn(this,t,r,n,i),this.check()}determinant(){return xn(this)}getScale(e=[-0,-0,-0]){return e[0]=Math.sqrt(this[0]*this[0]+this[1]*this[1]+this[2]*this[2]),e[1]=Math.sqrt(this[4]*this[4]+this[5]*this[5]+this[6]*this[6]),e[2]=Math.sqrt(this[8]*this[8]+this[9]*this[9]+this[10]*this[10]),e}getTranslation(e=[-0,-0,-0]){return e[0]=this[12],e[1]=this[13],e[2]=this[14],e}getRotation(e,t){e=e||[-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0],t=t||[-0,-0,-0];const r=this.getScale(t),n=1/r[0],i=1/r[1],o=1/r[2];return e[0]=this[0]*n,e[1]=this[1]*i,e[2]=this[2]*o,e[3]=0,e[4]=this[4]*n,e[5]=this[5]*i,e[6]=this[6]*o,e[7]=0,e[8]=this[8]*n,e[9]=this[9]*i,e[10]=this[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}getRotationMatrix3(e,t){e=e||[-0,-0,-0,-0,-0,-0,-0,-0,-0],t=t||[-0,-0,-0];const r=this.getScale(t),n=1/r[0],i=1/r[1],o=1/r[2];return e[0]=this[0]*n,e[1]=this[1]*i,e[2]=this[2]*o,e[3]=this[4]*n,e[4]=this[5]*i,e[5]=this[6]*o,e[6]=this[8]*n,e[7]=this[9]*i,e[8]=this[10]*o,e}transpose(){return Mn(this,this),this.check()}invert(){return In(this,this),this.check()}multiplyLeft(e){return It(this,e,this),this.check()}multiplyRight(e){return It(this,this,e),this.check()}rotateX(e){return Nn(this,this,e),this.check()}rotateY(e){return En(this,this,e),this.check()}rotateZ(e){return Ln(this,this,e),this.check()}rotateXYZ(e){return this.rotateX(e[0]).rotateY(e[1]).rotateZ(e[2])}rotateAxis(e,t){return yn(this,this,e,t),this.check()}scale(e){return An(this,this,Array.isArray(e)?e:[e,e,e]),this.check()}translate(e){return Cn(this,this,e),this.check()}transform(e,t){return e.length===4?(t=Hn(t||[-0,-0,-0,-0],e,this),me(t,4),t):this.transformAsPoint(e,t)}transformAsPoint(e,t){const{length:r}=e;let n;switch(r){case 2:n=an(t||[-0,-0],e,this);break;case 3:n=pn(t||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return me(n,e.length),n}transformAsVector(e,t){let r;switch(e.length){case 2:r=sn(t||[-0,-0],e,this);break;case 3:r=cn(t||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return me(r,e.length),r}transformPoint(e,t){return this.transformAsPoint(e,t)}transformVector(e,t){return this.transformAsPoint(e,t)}transformDirection(e,t){return this.transformAsVector(e,t)}makeRotationX(e){return this.identity().rotateX(e)}makeTranslation(e,t,r){return this.identity().translate([e,t,r])}},ge,be;function Wn(){return ge||(ge=new q([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),Object.freeze(ge)),ge}function Kn(){return be||(be=new q,Object.freeze(be)),be}function xt(e){if(e>Math.PI*2)throw Error("expected radians")}function jn(e,t,r,n,i,o){const a=2*o/(r-t),s=2*o/(i-n),c=(r+t)/(r-t),l=(i+n)/(i-n),p=-1,m=-1,f=-2*o;return e[0]=a,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=s,e[6]=0,e[7]=0,e[8]=c,e[9]=l,e[10]=p,e[11]=m,e[12]=0,e[13]=0,e[14]=f,e[15]=0,e}function Ct(e,t){const r=t.extensions?.EXT_mesh_gpu_instancing?.attributes;if(!r||typeof r!="object")return null;const n={};let i;for(const[a,s]of Object.entries(r)){const c=typeof s=="number"?e.accessors[s]:s;if(!c||!ArrayBuffer.isView(c.value))throw new Error(`Invalid glTF instance accessor for ${a}`);if(i!==void 0&&c.count!==i)throw new Error("glTF instance attributes must have matching accessor counts");i=c.count,n[a]={value:c.value,size:c.components||$n(c.type),count:c.count,normalized:!!c.normalized}}const o=[];for(let a=0;a<(i||0);a++){const s=Ve(n.TRANSLATION,a,[0,0,0]),c=Ve(n.ROTATION,a,[0,0,0,1]),l=Ve(n.SCALE,a,[1,1,1]),p=Math.hypot(...c);if(p>0)for(let m=0;m<c.length;m++)c[m]/=p;o.push(new q().translate(s).multiplyRight(new q().fromQuaternion(c)).scale(l))}return{matrices:o,attributes:n}}function Ve(e,t,r){if(!e)return[...r];const n=e.value;return r.map((i,o)=>{const a=n[t*e.size+o];return a===void 0?i:e.normalized?e.value instanceof Int8Array?Math.max(a/127,-1):e.value instanceof Int16Array?Math.max(a/32767,-1):e.value instanceof Uint8Array?a/255:e.value instanceof Uint16Array?a/65535:a:a})}function $n(e){switch(e){case"VEC2":return 2;case"VEC3":return 3;case"VEC4":return 4;default:return 1}}function De(e,t){e.userData.morphWeights=[...t];const r=e.userData.morphMeshes||[];for(const n of r)n.preorderTraversal(i=>{if(!(i instanceof Q))return;const o=i.userData.morphTargets;o&&(Ar(i.model,o.geometry,o.targets,t),i.userData.morphWeights=[...t])})}var I;(function(e){e[e.POINTS=0]="POINTS",e[e.LINES=1]="LINES",e[e.LINE_LOOP=2]="LINE_LOOP",e[e.LINE_STRIP=3]="LINE_STRIP",e[e.TRIANGLES=4]="TRIANGLES",e[e.TRIANGLE_STRIP=5]="TRIANGLE_STRIP",e[e.TRIANGLE_FAN=6]="TRIANGLE_FAN",e[e.ONE=1]="ONE",e[e.SRC_ALPHA=770]="SRC_ALPHA",e[e.ONE_MINUS_SRC_ALPHA=771]="ONE_MINUS_SRC_ALPHA",e[e.FUNC_ADD=32774]="FUNC_ADD",e[e.LINEAR=9729]="LINEAR",e[e.NEAREST=9728]="NEAREST",e[e.NEAREST_MIPMAP_NEAREST=9984]="NEAREST_MIPMAP_NEAREST",e[e.LINEAR_MIPMAP_NEAREST=9985]="LINEAR_MIPMAP_NEAREST",e[e.NEAREST_MIPMAP_LINEAR=9986]="NEAREST_MIPMAP_LINEAR",e[e.LINEAR_MIPMAP_LINEAR=9987]="LINEAR_MIPMAP_LINEAR",e[e.TEXTURE_MAG_FILTER=10240]="TEXTURE_MAG_FILTER",e[e.TEXTURE_MIN_FILTER=10241]="TEXTURE_MIN_FILTER",e[e.TEXTURE_WRAP_S=10242]="TEXTURE_WRAP_S",e[e.TEXTURE_WRAP_T=10243]="TEXTURE_WRAP_T",e[e.REPEAT=10497]="REPEAT",e[e.CLAMP_TO_EDGE=33071]="CLAMP_TO_EDGE",e[e.MIRRORED_REPEAT=33648]="MIRRORED_REPEAT",e[e.UNPACK_FLIP_Y_WEBGL=37440]="UNPACK_FLIP_Y_WEBGL"})(I||(I={}));function Xn(e){switch(e){case I.POINTS:return"point-list";case I.LINES:return"line-list";case I.LINE_STRIP:return"line-strip";case I.TRIANGLES:return"triangle-list";case I.TRIANGLE_STRIP:return"triangle-strip";default:throw new Error(String(e))}}function qn(e,t,r){if(e!==I.LINE_LOOP&&e!==I.TRIANGLE_FAN)return{topology:Xn(e)};const n=t?.length??r,i=e===I.LINE_LOOP?n>=2?n*2:0:n>=3?(n-2)*3:0,o=new(t instanceof Uint32Array||!t&&r>65536?Uint32Array:Uint16Array)(i),a=s=>t?.[s]??s;if(e===I.LINE_LOOP){for(let s=0;s<n;s++)o[s*2]=a(s),o[s*2+1]=a((s+1)%n);return{topology:"line-list",indices:o}}for(let s=0;s<n-2;s++)o[s*3]=a(0),o[s*3+1]=a(s+1),o[s*3+2]=a(s+2);return{topology:"triangle-list",indices:o}}var Be=[U("baseColor","pbr_baseColorSampler","baseColorTexture",["pbrMetallicRoughness","baseColorTexture"]),U("metallicRoughness","pbr_metallicRoughnessSampler","metallicRoughnessTexture",["pbrMetallicRoughness","metallicRoughnessTexture"]),U("normal","pbr_normalSampler","normalTexture",["normalTexture"]),U("occlusion","pbr_occlusionSampler","occlusionTexture",["occlusionTexture"]),U("emissive","pbr_emissiveSampler","emissiveTexture",["emissiveTexture"]),U("specularColor","pbr_specularColorSampler","KHR_materials_specular.specularColorTexture",["extensions","KHR_materials_specular","specularColorTexture"]),U("specularIntensity","pbr_specularIntensitySampler","KHR_materials_specular.specularTexture",["extensions","KHR_materials_specular","specularTexture"]),U("transmission","pbr_transmissionSampler","KHR_materials_transmission.transmissionTexture",["extensions","KHR_materials_transmission","transmissionTexture"]),U("thickness","pbr_thicknessSampler","KHR_materials_volume.thicknessTexture",["extensions","KHR_materials_volume","thicknessTexture"]),U("clearcoat","pbr_clearcoatSampler","KHR_materials_clearcoat.clearcoatTexture",["extensions","KHR_materials_clearcoat","clearcoatTexture"]),U("clearcoatRoughness","pbr_clearcoatRoughnessSampler","KHR_materials_clearcoat.clearcoatRoughnessTexture",["extensions","KHR_materials_clearcoat","clearcoatRoughnessTexture"]),U("clearcoatNormal","pbr_clearcoatNormalSampler","KHR_materials_clearcoat.clearcoatNormalTexture",["extensions","KHR_materials_clearcoat","clearcoatNormalTexture"]),U("sheenColor","pbr_sheenColorSampler","KHR_materials_sheen.sheenColorTexture",["extensions","KHR_materials_sheen","sheenColorTexture"]),U("sheenRoughness","pbr_sheenRoughnessSampler","KHR_materials_sheen.sheenRoughnessTexture",["extensions","KHR_materials_sheen","sheenRoughnessTexture"]),U("iridescence","pbr_iridescenceSampler","KHR_materials_iridescence.iridescenceTexture",["extensions","KHR_materials_iridescence","iridescenceTexture"]),U("iridescenceThickness","pbr_iridescenceThicknessSampler","KHR_materials_iridescence.iridescenceThicknessTexture",["extensions","KHR_materials_iridescence","iridescenceThicknessTexture"]),U("anisotropy","pbr_anisotropySampler","KHR_materials_anisotropy.anisotropyTexture",["extensions","KHR_materials_anisotropy","anisotropyTexture"]),U("bump","pbr_bumpSampler","EXT_materials_bump.bumpTexture",["extensions","EXT_materials_bump","bumpTexture"]),U("diffuseTransmission","pbr_diffuseTransmissionSampler","KHR_materials_diffuse_transmission.diffuseTransmissionTexture",["extensions","KHR_materials_diffuse_transmission","diffuseTransmissionTexture"]),U("diffuseTransmissionColor","pbr_diffuseTransmissionColorSampler","KHR_materials_diffuse_transmission.diffuseTransmissionColorTexture",["extensions","KHR_materials_diffuse_transmission","diffuseTransmissionColorTexture"]),U("multiscatterColor","pbr_multiscatterColorSampler","KHR_materials_volume_scatter.multiscatterColorTexture",["extensions","KHR_materials_volume_scatter","multiscatterColorTexture"])],Jn=new Map(Be.map(e=>[e.slot,e]));function U(e,t,r,n){return{slot:e,binding:t,displayName:r,pathSegments:n,colorSpace:e==="baseColor"||e==="emissive"||e==="specularColor"||e==="sheenColor"||e==="diffuseTransmissionColor"||e==="multiscatterColor"?"srgb":"linear",uvSetUniform:`${e}UVSet`,uvTransformUniform:`${e}UVTransform`}}function At(){return Be}function He(e){const t=Jn.get(e);if(!t)throw new Error(`Unknown PBR texture transform slot ${e}`);return t}function ke(e){const t=e?.extensions?.KHR_texture_transform;return{offset:t?.offset?[t.offset[0],t.offset[1]]:[0,0],rotation:t?.rotation??0,scale:t?.scale?[t.scale[0],t.scale[1]]:[1,1]}}function Ge(e){return e?.extensions?.KHR_texture_transform?.texCoord??e?.texCoord??0}function Yn(e){return Be.find(t=>t.pathSegments.length===e.length&&t.pathSegments.every((r,n)=>e[n]===r))||null}function ve(e){const t=new J().set(1,0,0,0,1,0,e.offset[0],e.offset[1],1),r=new J().set(Math.cos(e.rotation),Math.sin(e.rotation),0,-Math.sin(e.rotation),Math.cos(e.rotation),0,0,0,1),n=new J().set(e.scale[0],0,0,0,e.scale[1],0,0,0,1);return Array.from(t.multiplyRight(r).multiplyRight(n))}function Zn(e,t){const r=new J(ve(e)),n=new J(ve(t)),i=new J(r).invert();return Array.from(n.multiplyRight(i))}function yt(e={}){const t=e.wrapS??e.parameters?.[I.TEXTURE_WRAP_S],r=e.wrapT??e.parameters?.[I.TEXTURE_WRAP_T],n=e.magFilter??e.parameters?.[I.TEXTURE_MAG_FILTER],i=e.minFilter??e.parameters?.[I.TEXTURE_MIN_FILTER],o=Nt(t),a=Nt(r),s=ri(n);return{...o?{addressModeU:o}:{},...a?{addressModeV:a}:{},...s?{magFilter:s}:{},...ni(i)}}function Qn(e){const t=Et(e.addressModeU),r=Et(e.addressModeV),n=ei(e.magFilter),i=ti(e.minFilter,e.mipmapFilter);return{...t!==void 0?{wrapS:t}:{},...r!==void 0?{wrapT:r}:{},...n!==void 0?{magFilter:n}:{},...i!==void 0?{minFilter:i}:{}}}function Nt(e){switch(e){case I.CLAMP_TO_EDGE:return"clamp-to-edge";case I.REPEAT:return"repeat";case I.MIRRORED_REPEAT:return"mirror-repeat";default:return}}function Et(e){switch(e){case"clamp-to-edge":return I.CLAMP_TO_EDGE;case"repeat":return I.REPEAT;case"mirror-repeat":return I.MIRRORED_REPEAT;default:return}}function ei(e){switch(e){case"nearest":return I.NEAREST;case"linear":return I.LINEAR;default:return}}function ti(e,t){if(e)return t==="nearest"?e==="nearest"?I.NEAREST_MIPMAP_NEAREST:I.LINEAR_MIPMAP_NEAREST:t==="linear"?e==="nearest"?I.NEAREST_MIPMAP_LINEAR:I.LINEAR_MIPMAP_LINEAR:e==="nearest"?I.NEAREST:I.LINEAR}function ri(e){switch(e){case I.NEAREST:return"nearest";case I.LINEAR:return"linear";default:return}}function ni(e){switch(e){case I.NEAREST:return{minFilter:"nearest"};case I.LINEAR:return{minFilter:"linear"};case I.NEAREST_MIPMAP_NEAREST:return{minFilter:"nearest",mipmapFilter:"nearest"};case I.LINEAR_MIPMAP_NEAREST:return{minFilter:"linear",mipmapFilter:"nearest"};case I.NEAREST_MIPMAP_LINEAR:return{minFilter:"nearest",mipmapFilter:"linear"};case I.LINEAR_MIPMAP_LINEAR:return{minFilter:"linear",mipmapFilter:"linear"};default:return{}}}var ii={NORMAL:["NORMAL","normals"],TANGENT:["TANGENT"],TEXCOORD_0:["TEXCOORD_0","texCoords"],TEXCOORD_1:["TEXCOORD_1","texCoords1"],JOINTS_0:["JOINTS_0"],WEIGHTS_0:["WEIGHTS_0"],COLOR_0:["COLOR_0","colors"]};function Lt(e,t,r,n){const i={defines:{MANUAL_SRGB:!0},bindings:{},uniforms:{camera:[0,0,0],metallicRoughnessValues:[1,1]},parameters:{},glParameters:{},generatedTextures:[]};i.defines.USE_TEX_LOD=!0;const{imageBasedLightingEnvironment:o}=n;return o&&(i.bindings.pbr_diffuseEnvSampler=o.diffuseEnvSampler.texture,i.bindings.pbr_specularEnvSampler=o.specularEnvSampler.texture,i.bindings.pbr_brdfLUT=o.brdfLutTexture.texture,i.uniforms.IBLenabled=!0,i.uniforms.scaleIBLAmbient=[1,1]),n?.pbrDebug&&(i.defines.PBR_DEBUG=!0,i.uniforms.scaleDiffBaseMR=[0,0,0,0],i.uniforms.scaleFGDSpec=[0,0,0,0]),W(r,"NORMAL")&&(i.defines.HAS_NORMALS=!0),W(r,"TANGENT")&&n?.useTangents&&(i.defines.HAS_TANGENTS=!0),W(r,"TEXCOORD_0")&&(i.defines.HAS_UV=!0),W(r,"TEXCOORD_1")&&(i.defines.HAS_UV_1=!0),W(r,"JOINTS_0")&&W(r,"WEIGHTS_0")&&(i.defines.HAS_SKIN=!0),W(r,"COLOR_0")&&(i.defines.HAS_COLORS=!0),n?.imageBasedLightingEnvironment&&(i.defines.USE_IBL=!0),n?.lights&&(i.defines.USE_LIGHTS=!0),t&&(n.validateAttributes!==!1&&oi(t,r),si(e,t,i,r,n.gltf)),i}function oi(e,t){const r=Ut(e,0);r.length>0&&!W(t,"TEXCOORD_0")&&L.warn(`glTF material uses ${r.join(", ")} but primitive is missing TEXCOORD_0; textured shading will sample the default UV coordinates`)();const n=Ut(e,1);if(n.length>0&&!W(t,"TEXCOORD_1")&&L.warn(`glTF material uses ${n.join(", ")} with TEXCOORD_1 but primitive is missing TEXCOORD_1; those textures will be skipped`)(),e.unlit||e.extensions?.KHR_materials_unlit||W(t,"NORMAL"))return;const i=e.normalTexture?"lit PBR shading with normalTexture":"lit PBR shading";L.warn(`glTF primitive is missing NORMAL while using ${i}; shading will fall back to geometric normals`)()}function Ut(e,t){const r=[];for(const n of At()){const i=ai(e,n.pathSegments);i&&Ge(i)===t&&r.push(n.displayName)}return r}function W(e,t){return ii[t].some(r=>!!e[r])}function ai(e,t){let r=e;for(const n of t)if(r=r?.[n],!r)return null;return r}function si(e,t,r,n,i){if(r.uniforms.unlit=!!(t.unlit||t.extensions?.KHR_materials_unlit),t.pbrMetallicRoughness&&fi(e,t.pbrMetallicRoughness,r,n,i),t.normalTexture){P(e,t.normalTexture,"pbr_normalSampler",r,{featureOptions:{define:"HAS_NORMALMAP",enabledUniformName:"normalMapEnabled"},gltf:i,attributes:n,textureTransformSlot:"normal"});const{scale:o=1}=t.normalTexture;r.uniforms.normalScale=o}if(t.occlusionTexture){P(e,t.occlusionTexture,"pbr_occlusionSampler",r,{featureOptions:{define:"HAS_OCCLUSIONMAP",enabledUniformName:"occlusionMapEnabled"},gltf:i,attributes:n,textureTransformSlot:"occlusion"});const{strength:o=1}=t.occlusionTexture;r.uniforms.occlusionStrength=o}switch(r.uniforms.emissiveFactor=t.emissiveFactor||[0,0,0],t.emissiveTexture&&P(e,t.emissiveTexture,"pbr_emissiveSampler",r,{featureOptions:{define:"HAS_EMISSIVEMAP",enabledUniformName:"emissiveMapEnabled"},gltf:i,attributes:n,textureTransformSlot:"emissive"}),pi(e,t.extensions,r,i,n),t.alphaMode||"OPAQUE"){case"MASK":{const{alphaCutoff:o=.5}=t;r.defines.ALPHA_CUTOFF=!0,r.uniforms.alphaCutoffEnabled=!0,r.uniforms.alphaCutoff=o;break}case"BLEND":L.warn("glTF BLEND alphaMode might not work well because it requires mesh sorting")(),ci(r)}}function ci(e){e.parameters.blend=!0,e.parameters.blendColorOperation="add",e.parameters.blendColorSrcFactor="src-alpha",e.parameters.blendColorDstFactor="one-minus-src-alpha",e.parameters.blendAlphaOperation="add",e.parameters.blendAlphaSrcFactor="one",e.parameters.blendAlphaDstFactor="one-minus-src-alpha",e.glParameters.blend=!0,e.glParameters.blendEquation=I.FUNC_ADD,e.glParameters.blendFunc=[I.SRC_ALPHA,I.ONE_MINUS_SRC_ALPHA,I.ONE,I.ONE_MINUS_SRC_ALPHA]}function li(e){e.parameters.blend=!0,e.parameters.depthWriteEnabled=!1,e.parameters.blendColorOperation="add",e.parameters.blendColorSrcFactor="one",e.parameters.blendColorDstFactor="one-minus-src-alpha",e.parameters.blendAlphaOperation="add",e.parameters.blendAlphaSrcFactor="one",e.parameters.blendAlphaDstFactor="one-minus-src-alpha",e.glParameters.blend=!0,e.glParameters.depthMask=!1,e.glParameters.blendEquation=I.FUNC_ADD,e.glParameters.blendFunc=[I.ONE,I.ONE_MINUS_SRC_ALPHA,I.ONE,I.ONE_MINUS_SRC_ALPHA]}function fi(e,t,r,n,i){t.baseColorTexture&&P(e,t.baseColorTexture,"pbr_baseColorSampler",r,{featureOptions:{define:"HAS_BASECOLORMAP",enabledUniformName:"baseColorMapEnabled"},gltf:i,attributes:n,textureTransformSlot:"baseColor"}),r.uniforms.baseColorFactor=t.baseColorFactor||[1,1,1,1],t.metallicRoughnessTexture&&P(e,t.metallicRoughnessTexture,"pbr_metallicRoughnessSampler",r,{featureOptions:{define:"HAS_METALROUGHNESSMAP",enabledUniformName:"metallicRoughnessMapEnabled"},gltf:i,attributes:n,textureTransformSlot:"metallicRoughness"});const{metallicFactor:o=1,roughnessFactor:a=1}=t;r.uniforms.metallicRoughnessValues=[o,a]}function pi(e,t,r,n,i={}){t&&(ui(t)&&(r.defines.USE_MATERIAL_EXTENSIONS=!0),mi(e,t.KHR_materials_specular,r,n,i),di(t.KHR_materials_ior,r),gi(e,t.EXT_materials_bump,r,n,i),hi(e,t.KHR_materials_transmission,r,n,i),bi(e,t.KHR_materials_diffuse_transmission,r,n,i),vi(e,t.KHR_materials_volume,r,n,i),Si(e,t.KHR_materials_volume_scatter,t.KHR_materials_volume,r,n,i),_i(t.KHR_materials_dispersion,r),Ri(e,t.KHR_materials_clearcoat,r,n,i),Ti(e,t.KHR_materials_sheen,r,n,i),Mi(e,t.KHR_materials_iridescence,r,n,i),Ii(e,t.KHR_materials_anisotropy,r,n,i),xi(t.KHR_materials_emissive_strength,r))}function ui(e){return!!(e.KHR_materials_specular||e.KHR_materials_ior||e.EXT_materials_bump||e.KHR_materials_transmission||e.KHR_materials_diffuse_transmission||e.KHR_materials_volume||e.KHR_materials_volume_scatter||e.KHR_materials_dispersion||e.KHR_materials_clearcoat||e.KHR_materials_sheen||e.KHR_materials_iridescence||e.KHR_materials_anisotropy)}function mi(e,t,r,n,i={}){t&&(t.specularColorFactor&&(r.uniforms.specularColorFactor=t.specularColorFactor),t.specularFactor!==void 0&&(r.uniforms.specularIntensityFactor=t.specularFactor),t.specularColorTexture&&P(e,t.specularColorTexture,"pbr_specularColorSampler",r,{featureOptions:{define:"HAS_SPECULARCOLORMAP",enabledUniformName:"specularColorMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"specularColor"}),t.specularTexture&&P(e,t.specularTexture,"pbr_specularIntensitySampler",r,{featureOptions:{define:"HAS_SPECULARINTENSITYMAP",enabledUniformName:"specularIntensityMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"specularIntensity"}))}function di(e,t){e?.ior!==void 0&&(t.uniforms.ior=e.ior)}function hi(e,t,r,n,i={}){t&&(t.transmissionFactor!==void 0&&(r.uniforms.transmissionFactor=t.transmissionFactor),t.transmissionTexture&&P(e,t.transmissionTexture,"pbr_transmissionSampler",r,{featureOptions:{define:"HAS_TRANSMISSIONMAP",enabledUniformName:"transmissionMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"transmission"}),((t.transmissionFactor??0)>0||t.transmissionTexture)&&(L.warn("KHR_materials_transmission uses a premultiplied-alpha blending approximation and may require mesh sorting")(),li(r)))}function gi(e,t,r,n,i={}){t&&(r.uniforms.bumpFactor=Math.max(t.bumpFactor??1,0),t.bumpTexture&&P(e,t.bumpTexture,"pbr_bumpSampler",r,{featureOptions:{define:"HAS_BUMPMAP",enabledUniformName:"bumpMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"bump"}))}function bi(e,t,r,n,i={}){t&&(r.uniforms.diffuseTransmissionFactor=Math.min(Math.max(t.diffuseTransmissionFactor??0,0),1),r.uniforms.diffuseTransmissionColorFactor=t.diffuseTransmissionColorFactor||[1,1,1],t.diffuseTransmissionTexture&&P(e,t.diffuseTransmissionTexture,"pbr_diffuseTransmissionSampler",r,{featureOptions:{define:"HAS_DIFFUSETRANSMISSIONMAP",enabledUniformName:"diffuseTransmissionMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"diffuseTransmission"}),t.diffuseTransmissionColorTexture&&P(e,t.diffuseTransmissionColorTexture,"pbr_diffuseTransmissionColorSampler",r,{featureOptions:{define:"HAS_DIFFUSETRANSMISSIONCOLORMAP",enabledUniformName:"diffuseTransmissionColorMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"diffuseTransmissionColor"}))}function vi(e,t,r,n,i={}){t&&(t.thicknessFactor!==void 0&&(r.uniforms.thicknessFactor=t.thicknessFactor),t.thicknessTexture&&P(e,t.thicknessTexture,"pbr_thicknessSampler",r,{featureOptions:{define:"HAS_THICKNESSMAP"},gltf:n,attributes:i,textureTransformSlot:"thickness"}),t.attenuationDistance!==void 0&&(r.uniforms.attenuationDistance=t.attenuationDistance),t.attenuationColor&&(r.uniforms.attenuationColor=t.attenuationColor))}function Si(e,t,r,n,i,o={}){!t||!r||(n.uniforms.multiscatterColorFactor=t.multiscatterColorFactor||t.multiscatterColor||[0,0,0],n.uniforms.scatterAnisotropy=Math.min(Math.max(t.scatterAnisotropy??0,-.999),.999),t.multiscatterColorTexture&&P(e,t.multiscatterColorTexture,"pbr_multiscatterColorSampler",n,{featureOptions:{define:"HAS_MULTISCATTERCOLORMAP",enabledUniformName:"multiscatterColorMapEnabled"},gltf:i,attributes:o,textureTransformSlot:"multiscatterColor"}))}function _i(e,t){e?.dispersion!==void 0&&(t.uniforms.dispersion=Math.max(e.dispersion,0))}function Ri(e,t,r,n,i={}){t&&(t.clearcoatFactor!==void 0&&(r.uniforms.clearcoatFactor=t.clearcoatFactor),t.clearcoatRoughnessFactor!==void 0&&(r.uniforms.clearcoatRoughnessFactor=t.clearcoatRoughnessFactor),t.clearcoatTexture&&P(e,t.clearcoatTexture,"pbr_clearcoatSampler",r,{featureOptions:{define:"HAS_CLEARCOATMAP",enabledUniformName:"clearcoatMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"clearcoat"}),t.clearcoatRoughnessTexture&&P(e,t.clearcoatRoughnessTexture,"pbr_clearcoatRoughnessSampler",r,{featureOptions:{define:"HAS_CLEARCOATROUGHNESSMAP",enabledUniformName:"clearcoatRoughnessMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"clearcoatRoughness"}),t.clearcoatNormalTexture&&P(e,t.clearcoatNormalTexture,"pbr_clearcoatNormalSampler",r,{featureOptions:{define:"HAS_CLEARCOATNORMALMAP"},gltf:n,attributes:i,textureTransformSlot:"clearcoatNormal"}))}function Ti(e,t,r,n,i={}){t&&(t.sheenColorFactor&&(r.uniforms.sheenColorFactor=t.sheenColorFactor),t.sheenRoughnessFactor!==void 0&&(r.uniforms.sheenRoughnessFactor=t.sheenRoughnessFactor),t.sheenColorTexture&&P(e,t.sheenColorTexture,"pbr_sheenColorSampler",r,{featureOptions:{define:"HAS_SHEENCOLORMAP",enabledUniformName:"sheenColorMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"sheenColor"}),t.sheenRoughnessTexture&&P(e,t.sheenRoughnessTexture,"pbr_sheenRoughnessSampler",r,{featureOptions:{define:"HAS_SHEENROUGHNESSMAP",enabledUniformName:"sheenRoughnessMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"sheenRoughness"}))}function Mi(e,t,r,n,i={}){t&&(t.iridescenceFactor!==void 0&&(r.uniforms.iridescenceFactor=t.iridescenceFactor),t.iridescenceIor!==void 0&&(r.uniforms.iridescenceIor=t.iridescenceIor),(t.iridescenceThicknessMinimum!==void 0||t.iridescenceThicknessMaximum!==void 0)&&(r.uniforms.iridescenceThicknessRange=[t.iridescenceThicknessMinimum??100,t.iridescenceThicknessMaximum??400]),t.iridescenceTexture&&P(e,t.iridescenceTexture,"pbr_iridescenceSampler",r,{featureOptions:{define:"HAS_IRIDESCENCEMAP",enabledUniformName:"iridescenceMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"iridescence"}),t.iridescenceThicknessTexture&&P(e,t.iridescenceThicknessTexture,"pbr_iridescenceThicknessSampler",r,{featureOptions:{define:"HAS_IRIDESCENCETHICKNESSMAP"},gltf:n,attributes:i,textureTransformSlot:"iridescenceThickness"}))}function Ii(e,t,r,n,i={}){t&&(t.anisotropyStrength!==void 0&&(r.uniforms.anisotropyStrength=t.anisotropyStrength),t.anisotropyRotation!==void 0&&(r.uniforms.anisotropyRotation=t.anisotropyRotation),t.anisotropyTexture&&P(e,t.anisotropyTexture,"pbr_anisotropySampler",r,{featureOptions:{define:"HAS_ANISOTROPYMAP",enabledUniformName:"anisotropyMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"anisotropy"}))}function xi(e,t){e?.emissiveStrength!==void 0&&(t.uniforms.emissiveStrength=e.emissiveStrength)}function P(e,t,r,n,i={}){const{featureOptions:o={},gltf:a,attributes:s={},textureTransformSlot:c}=i,{define:l,enabledUniformName:p}=o,m=Ge(t);if(m>1){L.warn(`Skipping ${String(r)} because ${m} is not supported; only TEXCOORD_0 and TEXCOORD_1 are currently available`)();return}if(m===1&&!W(s,"TEXCOORD_1")){L.warn(`Skipping ${String(r)} because it requires TEXCOORD_1 but the primitive does not provide TEXCOORD_1`)();return}const f=Ci(t,a),u=f.texture?.source?.image;if(!u){L.warn(`Skipping unresolved glTF texture for ${String(r)}`)();return}const d=Pt(e,u,{id:f.uniformName||f.id,sampler:{addressModeU:"repeat",addressModeV:"repeat",minFilter:"linear",magFilter:"linear",...yt(f.texture.sampler)}});if(n.bindings[r]=d,l&&(n.defines[l]=!0),p&&(n.uniforms[p]=!0),c){const h=He(c);n.uniforms[h.uvSetUniform]=m,n.uniforms[h.uvTransformUniform]=ve(ke(t))}n.generatedTextures.push(d)}function Pt(e,t,r){if("compressed"in t)return yi(e,t,{id:r.id,sampler:r.sampler});const n=r.width!==void 0&&r.height!==void 0?{width:r.width,height:r.height}:e.getExternalImageSize(t),i=r.sampler.mipmapFilter==="nearest"||r.sampler.mipmapFilter==="linear",o=i?e.getMipLevelCount(n.width,n.height):1,a=e.createTexture({id:r.id,sampler:r.sampler,width:n.width,height:n.height,mipLevels:o,...i?{usage:G.SAMPLE|G.RENDER|G.COPY_DST|G.COPY_SRC}:{},...r.colorSpace?{format:r.colorSpace==="srgb"?"rgba8unorm-srgb":"rgba8unorm"}:{},data:t});return o>1&&(e.type==="webgl"?a.generateMipmapsWebGL():e.type==="webgpu"&&e.generateMipmapsWebGPU(a)),a}function Ci(e,t){if(e.texture||e.index===void 0||!t?.textures)return e;const r=t.textures[e.index];return r?"texture"in r&&r.texture?{...r,...e,texture:r.texture}:"source"in r?{...e,texture:r}:e:e}function Se(e,t){return e.createTexture({...t,format:"rgba8unorm",width:1,height:1,mipLevels:1})}function Ot(e){return e.textureFormat}function Ai(e,t,r){const{blockWidth:n=1,blockHeight:i=1}=wr.getInfo(r);let o=1;for(let a=1;;a++){const s=Math.max(1,e>>a),c=Math.max(1,t>>a);if(s<n||c<i)break;o++}return o}function yi(e,t,r){let n;if(Array.isArray(t.data)&&t.data[0]?.data?n=t.data:"mipmaps"in t&&Array.isArray(t.mipmaps)?n=t.mipmaps:n=[],n.length===0||!n[0]?.data)return L.warn("createCompressedTexture: compressed image has no valid mip levels, creating fallback")(),Se(e,r);const i=n[0],o=i.width??t.width??0,a=i.height??t.height??0;if(o<=0||a<=0)return L.warn("createCompressedTexture: base level has invalid dimensions, creating fallback")(),Se(e,r);const s=Ot(i);if(!s)return L.warn("createCompressedTexture: compressed image has no textureFormat, creating fallback")(),Se(e,r);if(!e.isTextureFormatSupported(s))return L.warn(`createCompressedTexture: ${e.type} device does not support '${s}', creating fallback`)(),Se(e,r);const c=Ai(o,a,s),l=Math.min(n.length,c);let p=1;for(let f=1;f<l;f++){const u=n[f];if(!u.data||u.width<=0||u.height<=0){L.warn(`createCompressedTexture: mip level ${f} has invalid data/dimensions, truncating`)();break}const d=Ot(u);if(d&&d!==s){L.warn(`createCompressedTexture: mip level ${f} format '${d}' differs from base '${s}', truncating`)();break}const h=Math.max(1,o>>f),g=Math.max(1,a>>f);if(u.width!==h||u.height!==g){L.warn(`createCompressedTexture: mip level ${f} dimensions ${u.width}x${u.height} don't match expected ${h}x${g}, truncating`)();break}p++}const m=e.createTexture({...r,format:s,usage:G.TEXTURE|G.COPY_DST,width:o,height:a,mipLevels:p,data:i.data});for(let f=1;f<p;f++)m.writeData(n[f].data,{width:n[f].width,height:n[f].height,mipLevel:f});return m}var Ni={modelOptions:{},pbrDebug:!1,imageBasedLightingEnvironment:void 0,lights:!0,useTangents:!1,useByteColors:!0,strictExtensions:!1};function Ei(e,t,r={}){const n=new Set,i={...Ni,...r,generatedTextures:n},o=new ht(e,{modules:[ue]}),a=(t.materials||[]).map((d,h)=>St(e,{id:Fi(d,h),parsedPPBRMaterial:ze(e,d,{},{...i,gltf:t,validateAttributes:!1}),materialFactory:o})),s=new Map;(t.materials||[]).forEach((d,h)=>{s.set(d.id,a[h])});const c=new Map;t.meshes.forEach((d,h)=>{const g=We(e,d,t,s,i);c.set(d.id,g)});const l=new Map,p=new Map,m=new Set,f=new Set,u=new Set;return t.nodes.forEach((d,h)=>{const g=Li(e,d,i);l.set(h,g),p.set(d.id,g)}),t.nodes.forEach((d,h)=>{if(l.get(h).add((d.children??[]).map(({id:g})=>{const b=p.get(g);if(!b)throw new Error(`Cannot find child ${g} of node ${h}`);return b})),d.mesh){const g=d.mesh,b=Ct(t,d),_=g.primitives.some(M=>!!M.targets?.length),S=b||_&&m.has(g.id)?We(e,g,t,s,i,b||void 0):c.get(g.id);if(!S)throw new Error(`Cannot find mesh child ${d.mesh.id} of node ${h}`);const v=l.get(h),R=c.get(g.id),T=f.has(g.id)&&(d.skin!==void 0||u.has(g.id))&&S===R?We(e,g,t,s,i):S;if(v.add(T),v.userData.gltfMesh=T,f.add(g.id),d.skin!==void 0&&u.add(g.id),_){m.add(g.id);const M=g.primitives.find(x=>x.targets?.length)?.targets?.length||0,A=d.weights||g.weights||new Array(M).fill(0);v.userData.morphMeshes=[T],i.modelOptions?.userData?.gltfAnimatedCrowd?v.userData.morphWeights=[...A]:De(v,A)}}}),{scenes:t.scenes.map(d=>{const h=(d.nodes||[]).map(({id:g})=>{const b=p.get(g);if(!b)throw new Error(`Cannot find child ${g} of scene ${d.name||d.id}`);return b});return new F({id:d.name||d.id,children:h})}),materials:a,gltfMeshIdToNodeMap:c,gltfNodeIdToNodeMap:p,gltfNodeIndexToNodeMap:l,generatedTextures:n}}function ze(e,t,r,n){const i=Lt(e,t,r,n);for(const o of i.generatedTextures)n.generatedTextures.add(o);return i}function Li(e,t,r){return new F({id:t.name||t.id,children:[],matrix:t.matrix,display:t.extensions?.KHR_node_visibility?.visible!==!1,position:t.translation,rotation:t.rotation,scale:t.scale})}function We(e,t,r,n,i,o){const a=(t.primitives||[]).map((s,c)=>Ui({device:e,gltfPrimitive:s,primitiveIndex:c,gltfMesh:t,gltf:r,gltfMaterialIdToMaterialMap:n,options:i,instancing:o}));return new F({id:t.name||t.id,children:a})}function Ui({device:e,gltfPrimitive:t,primitiveIndex:r,gltfMesh:n,gltf:i,gltfMaterialIdToMaterialMap:o,options:a,instancing:s}){const c=t.name||`${n.name||n.id}-primitive-${r}`,l=Oi(t.attributes),p=wi(c,t,qn(t.mode??4,t.indices?.value,l)),m=p.vertexCount,f=Pi(t,i,p),u=ze(e,t.material,p.attributes,{...a,gltf:i}),d=qr(e,{id:c,geometry:p,material:t.material&&o.get(t.material.id)||null,parsedPPBRMaterial:u,modelOptions:a.modelOptions,vertexCount:m,bounds:[t.attributes.POSITION.min,t.attributes.POSITION.max],instanceMatrices:s?.matrices,morphTargets:f?.targets});s&&(d.userData.gltfInstancing=s);const h=t.extensions?.KHR_materials_variants?.mappings||[];if(h.length){const g=new Map;for(const b of h){const _=typeof b.material=="number"?i.materials[b.material]:b.material,S=_&&o.get(_.id);if(!S)continue;const v=ze(e,_,p.attributes,{...a,gltf:i});for(const R of b.variants||[])g.set(R,{material:S,parameters:{...d.model.parameters,...v.parameters,depthWriteEnabled:_.alphaMode!=="BLEND",cullMode:_.doubleSided?"none":"back"}})}d.userData.gltfMaterialVariants={defaultMaterial:d.model.material,defaultParameters:{...d.model.parameters},mappings:g}}return f&&(d.userData.morphTargets=f),d}function Pi(e,t,r){if(!e.targets?.length)return;const n={};for(const i of["POSITION","NORMAL","TANGENT"]){const o=r.attributes[i]?.value;o instanceof Float32Array&&(n[i]=new Float32Array(o))}return{geometry:r,baseAttributes:n,targets:e.targets.map(i=>{const o={};for(const a of["POSITION","NORMAL","TANGENT"]){const s=i[a],c=typeof s=="number"?t.accessors[s]:s;c?.value&&ArrayBuffer.isView(c.value)&&(o[a]=gt(c))}return o})}}function Oi(e){let t=1/0;for(const r of Object.values(e))if(r){const{value:n,size:i,components:o}=r,a=i??o;n?.length!==void 0&&a>=1&&(t=Math.min(t,n.length/a))}if(!Number.isFinite(t))throw new Error("Could not determine vertex count from attributes");return t}function wi(e,t,r){const n={};for(const[i,o]of Object.entries(t.attributes)){const{components:a,size:s,value:c,normalized:l}=o,p=i==="POSITION"||i==="NORMAL"||i==="TANGENT",m=!!(t.targets?.length&&p);n[i]={size:s??a,value:m?gt({value:c,normalized:l}):c,normalized:m?!1:l}}return new Lr({id:e,topology:r.topology,indices:r.indices??t.indices?.value,attributes:n})}function Fi(e,t){return e.name||e.id||`material-${t}`}function Ke(e,t={}){const r=t.lightDefinitions||e.lights||e.extensions?.KHR_lights_punctual?.lights;if(!r||!Array.isArray(r)||r.length===0)return[];const n=[],i=Gi(e.nodes||[]),o=new Map;for(const a of e.nodes||[]){if(!Vi(a,i,t.nodeVisibility))continue;const s=a.light??a.extensions?.KHR_lights_punctual?.light;if(typeof s!="number"||t.nodeIdentifiers&&!t.nodeIdentifiers.has(a.id))continue;const c=r[s];if(!c)continue;const l=Di(c.color||[1,1,1],t.useByteColors??!0),p=c.intensity??1,m=c.range,f=wt(a,i,o);switch(c.type){case"directional":n.push(Hi(f,l,p));break;case"point":n.push(Bi(f,l,p,m));break;case"spot":n.push(ki(f,l,p,m,c.spot))}}return n}function Vi(e,t,r){let n=e;for(;n;){const i=r?.get(n.id);if(i?!i.display:n.extensions?.KHR_node_visibility?.visible===!1)return!1;n=t.get(n.id)}return!0}function Di(e,t){return t?e.map(r=>r*255):Vr(e,!1)}function Bi(e,t,r,n){const i=Ft(e);let o=[1,0,0];return n!==void 0&&n>0&&(o=[1,0,1/(n*n)]),{type:"point",position:i,color:t,intensity:r,attenuation:o}}function Hi(e,t,r){return{type:"directional",direction:Vt(e),color:t,intensity:r}}function ki(e,t,r,n,i={}){const o=Ft(e),a=Vt(e);let s=[1,0,0];return n!==void 0&&n>0&&(s=[1,0,1/(n*n)]),{type:"spot",position:o,direction:a,color:t,intensity:r,attenuation:s,innerConeAngle:i.innerConeAngle??0,outerConeAngle:i.outerConeAngle??Math.PI/4}}function Gi(e){const t=new Map;for(const r of e)for(const n of r.children||[])t.set(n.id,r);return t}function wt(e,t,r){const n=r.get(e.id);if(n)return n;const i=zi(e),o=t.get(e.id),a=o?new q(wt(o,t,r)).multiplyRight(i):i;return r.set(e.id,a),a}function zi(e){if(e.matrix)return new q(e.matrix);const t=new q;return e.translation&&t.translate(e.translation),e.rotation&&t.multiplyRight(new q().fromQuaternion(e.rotation)),e.scale&&t.scale(e.scale),t}function Ft(e){return e.transformAsPoint([0,0,0])}function Vt(e){return e.transformDirection([0,0,-1])}var Dt=class extends Cr{animation;gltfNodeIdToNodeMap;onVisibilityChange;cameras;lightDefinitions;onLightChange;materials;clip;mixer;action;materialTextureTransformState=new Map;constructor(e){if(super({name:e.animation.name||"unnamed"}),this.animation=e.animation,this.gltfNodeIdToNodeMap=e.gltfNodeIdToNodeMap,this.onVisibilityChange=e.onVisibilityChange,this.cameras=e.cameras||[],this.lightDefinitions=e.lightDefinitions||[],this.onLightChange=e.onLightChange,this.materials=e.materials||[],this.animation.name||="unnamed",this.name=this.animation.name,this.animation.channels.some(t=>t.type==="material"||t.type==="textureTransform")&&!this.materials.length)throw new Error(`Animation ${this.animation.name} targets materials, but GLTFAnimator was created without a materials array`);this.mixer=e.mixer||new dt,this.clip=new yr({name:this.name,tracks:this.animation.channels.map(t=>this.createAnimationTrack(t))}),this.action=this.mixer.clipAction(this.clip).play()}applyTime(e){this.action.setTime(e),this.mixer.update(0)}createAnimationTrack(e){const t=Wi(e.sampler.interpolation);if(e.type==="node")return new Ee({name:`${e.targetNodeId}.${e.path}`,times:e.sampler.input,values:e.sampler.output,interpolation:t,valueType:e.path==="rotation"?"quaternion":"vector",binding:{id:`node:${e.targetNodeId}:${e.path}`,getValue:()=>this.getNodeAnimationValue(e.targetNodeId,e.path),setValue:n=>this.applyNodeAnimationValue(e.targetNodeId,e.path,n)}});if(e.type==="camera"||e.type==="light")return new Ee({name:e.pointer,times:e.sampler.input,values:e.sampler.output,interpolation:t,binding:{id:e.pointer,getValue:()=>this.getSceneAnimationValue(e),setValue:n=>this.applySceneAnimationValue(e,n)}});const r=this.materials[e.targetMaterialIndex];if(!r)throw new Error(`Cannot find animation target material ${e.targetMaterialIndex} for ${e.pointer}`);return new Ee({name:e.pointer,times:e.sampler.input,values:e.sampler.output,interpolation:t,binding:{id:e.pointer,getValue:e.type==="material"?()=>Ki(r,e):void 0,setValue:n=>{e.type==="material"?ji(r,e,n):qi(r,e,n,this.materialTextureTransformState)}}})}getNodeAnimationValue(e,t){const r=this.getTargetNode(e);switch(t){case"translation":return Array.from(r.position);case"rotation":return Array.from(r.rotation);case"scale":return Array.from(r.scale);case"weights":return Array.from(r.userData.morphWeights||[]);case"visibility":return[r.display?1:0];default:return[]}}applyNodeAnimationValue(e,t,r){const n=this.getTargetNode(e);switch(t){case"translation":n.setPosition(r).updateMatrix();break;case"rotation":n.setRotation(r).updateMatrix();break;case"scale":n.setScale(r).updateMatrix();break;case"weights":De(n,r);break;case"visibility":n.setProps({display:r[0]!==0}),this.onVisibilityChange?.();break;default:L.warn(`Bad animation path ${t}`)()}}getTargetNode(e){const t=this.gltfNodeIdToNodeMap.get(e);if(!t)throw new Error(`Cannot find animation target node ${e}`);return t}getSceneAnimationValue(e){if(e.type==="camera"){const n=this.cameras[e.targetCameraIndex]?.[e.projection]?.[e.property];return typeof n=="number"?[n]:[]}const t=this.lightDefinitions[e.targetLightIndex],r=e.property==="innerConeAngle"||e.property==="outerConeAngle"?t?.spot?.[e.property]:t?.[e.property];return Array.isArray(r)?e.component===void 0?[...r]:[r[e.component]]:typeof r=="number"?[r]:[]}applySceneAnimationValue(e,t){if(e.type==="camera"){const n=this.cameras[e.targetCameraIndex];n?.[e.projection]&&(n[e.projection][e.property]=t[0]);return}const r=this.lightDefinitions[e.targetLightIndex];if(r){if(e.property==="innerConeAngle"||e.property==="outerConeAngle")r.spot||={},r.spot[e.property]=t[0];else if(e.component!==void 0){const n=[...r[e.property]||[1,1,1]];n[e.component]=t[0],r[e.property]=n}else r[e.property]=t.length===1?t[0]:[...t];this.onLightChange?.()}}},je=class extends Er{mixer;activeClip;onUpdate;previousTimeSeconds;constructor(e){const t=new dt;super(e.animations.map((r,n)=>{const i=r.name||`Animation-${n}`;return new Dt({gltfNodeIdToNodeMap:e.gltfNodeIdToNodeMap,onVisibilityChange:e.onVisibilityChange,cameras:e.cameras,lightDefinitions:e.lightDefinitions,onLightChange:e.onLightChange,materials:e.materials,mixer:t,animation:{name:i,channels:r.channels}})})),this.mixer=t,this.onUpdate=e.onUpdate,this.activeClip=this.clips[0]?.name,e.autoplay===!1?this.clips.forEach(r=>{r.playing=!1,r.action.stop()}):e.autoplay==="first"&&this.activeClip&&this.selectClip(this.activeClip)}setUpdateHandler(e){return this.onUpdate=e,this}setTime(e){const t=e/1e3,r=this.previousTimeSeconds===void 0?0:t-this.previousTimeSeconds;this.previousTimeSeconds=t;const n=r*this.mixer.timeScale;this.clips.forEach(i=>{if(!i.playing){i.action.stop();return}if(i.action.paused)return;i.action.resume();const o=Math.max(0,t-i.startTime)*i.speed;i.action.setTime(o-n*i.action.timeScale)}),this.mixer.update(r),this.onUpdate?.()}update(e){this.mixer.update(e),this.onUpdate?.()}selectClip(e,t={}){const r=this.clips.find(o=>o.name===e);if(!r)throw new Error(`Unknown animation clip: ${e}`);const n=this.clips.find(o=>o.name===this.activeClip),i=t.crossFadeDuration||0;for(const o of this.clips)o!==r&&!(i>0&&o===n)&&(o.playing=!1,o.action.stop());return r.playing=!0,i>0&&n&&n!==r?(n.playing=!0,n.action.crossFadeTo(r.action,i)):r.action.reset().setEffectiveWeight(1).play(),this.activeClip=e,r}};function Wi(e){switch(e){case"STEP":case"LINEAR":case"CUBICSPLINE":return e;default:throw new Error(`Unsupported animation interpolation: ${e}`)}}function Ki(e,t){const r=e.shaderInputs.getUniformValues().pbrMaterial?.[t.property];return Array.isArray(r)?t.component===void 0?[...r]:[r[t.component]]:typeof r=="number"?[r]:[]}function ji(e,t,r){const n=t.component!==void 0?{[t.property]:Xi($i(e,t.property),t.component,r[0])}:{[t.property]:r.length===1?r[0]:r};e.setProps({pbrMaterial:n})}function $i(e,t){const r=e.shaderInputs.getUniformValues().pbrMaterial?.[t];return Array.isArray(r)?[...r]:[]}function Xi(e,t,r){const n=[...e];return n[t]=r,n}function qi(e,t,r,n){const i=He(t.textureSlot),o=Ji(n,e,t);switch(t.path){case"offset":t.component!==void 0?o.offset[t.component]=r[0]:o.offset=[r[0],r[1]];break;case"rotation":o.rotation=r[0];break;case"scale":t.component!==void 0?o.scale[t.component]=r[0]:o.scale=[r[0],r[1]]}e.setProps({pbrMaterial:{[i.uvTransformUniform]:Zn(t.baseTransform,o)}})}function Ji(e,t,r){const n=e.get(t)||{};let i=n[r.textureSlot];return i||(i={offset:[...r.baseTransform.offset],rotation:r.baseTransform.rotation,scale:[...r.baseTransform.scale]},n[r.textureSlot]=i,e.set(t,n)),i}var $e=class{bindings;scenes;constructor(e){this.scenes=e.scenes,this.bindings=Yi(e),this.update()}update(){if(this.bindings.length===0)return;const e=new Map;for(const t of this.scenes)t.preorderTraversal((r,{worldMatrix:n})=>{r instanceof F&&e.set(r,new q(n))});for(const t of this.bindings){mt({joints:t.joints,meshNode:t.node,worldMatrices:e,inverseBindMatrices:t.inverseBindMatrices,target:t.jointMatrices});for(const r of t.models)r.model.shaderInputs.setProps({skin:{jointMatrices:t.jointMatrices}})}}getBinding(e){return this.bindings.find(t=>typeof e=="number"?t.nodeIndex===e:t.node===e)}};function Yi(e){const{gltf:t,gltfNodeIndexToNodeMap:r}=e,n=[],i=t.skins||[],o=new Set;for(const a of e.scenes)a.preorderTraversal(s=>{s instanceof F&&o.add(s)});for(const[a,s]of t.nodes.entries()){const c=s.skin;if(c===void 0||!s.mesh)continue;const l=Bt(t,c),p=i[l],m=r.get(a);if(!p||!m||!o.has(m))continue;const f=p.joints.flatMap(_=>{const S=r.get(_);return S?[S]:[]});if(f.length!==p.joints.length)continue;const u=s.mesh,d=m.userData.gltfMesh,h=d instanceof F?d:m.children.find(_=>_ instanceof F&&_.id===(u.name||u.id));if(!(h instanceof F))continue;const g=h.children.flatMap(_=>_ instanceof Q?[_]:[]),b=p.inverseBindMatrices?.value;n.push({nodeIndex:a,skinIndex:l,node:m,joints:f,...b instanceof Float32Array?{inverseBindMatrices:b}:{},jointMatrices:new Float32Array(f.length*16),models:g})}return n}function Bt(e,t){return typeof t=="number"?t:(e.skins||[]).findIndex(r=>{if(r===t||t.id&&r.id===t.id)return!0;if(r.joints.length!==t.joints?.length||!r.joints.every((n,i)=>n===t.joints?.[i]))return!1;if(typeof t.inverseBindMatrices=="number"){const n=e.accessors[t.inverseBindMatrices];return!r.inverseBindMatrices||r.inverseBindMatrices===n}return!0})}var Zi={supportLevel:"none",standardStatus:"unknown",comment:"Not currently listed in the luma.gl glTF extension support registry."},Xe={KHR_draco_mesh_compression:{supportLevel:"built-in",standardStatus:"ratified",comment:"Decoded by loaders.gl before luma.gl builds the scenegraph."},EXT_meshopt_compression:{supportLevel:"built-in",standardStatus:"ratified",comment:"EXT meshopt-compressed buffer views are decoded by loaders.gl before rendering."},KHR_meshopt_compression:{supportLevel:"none",standardStatus:"release-candidate",comment:"The installed loaders.gl GLTFLoader supports EXT_meshopt_compression, not the KHR release candidate."},KHR_mesh_quantization:{supportLevel:"built-in",standardStatus:"ratified",comment:"Loader-materialized quantized accessors retain their typed values and normalization."},EXT_mesh_features:{supportLevel:"loader-only",standardStatus:"ratified",comment:"Feature identifiers are decoded by loaders.gl; automatic rendering and picking are application-owned."},EXT_structural_metadata:{supportLevel:"loader-only",standardStatus:"ratified",comment:"Structural metadata is decoded by loaders.gl; automatic rendering and querying are application-owned."},KHR_lights_punctual:{supportLevel:"built-in",standardStatus:"ratified",comment:"Parsed into luma.gl Light objects."},KHR_materials_unlit:{supportLevel:"built-in",standardStatus:"ratified",comment:"Unlit materials bypass the default lighting path."},KHR_materials_emissive_strength:{supportLevel:"built-in",standardStatus:"ratified",comment:"Applied by the stock PBR shader."},KHR_texture_basisu:{supportLevel:"built-in",standardStatus:"ratified",comment:"BasisU / KTX2 textures pass through when the device supports them."},KHR_texture_transform:{supportLevel:"built-in",standardStatus:"ratified",comment:"Per-slot UV transforms and animated pointers are applied at runtime; avoid duplicate legacy loader-side baking."},EXT_texture_webp:{supportLevel:"loader-only",standardStatus:"ratified",comment:"Texture source is resolved during load; final support depends on browser and device decode support."},EXT_texture_avif:{supportLevel:"none",standardStatus:"ratified",comment:"The image loader can decode supported AVIF images, but GLTFLoader does not select EXT_texture_avif sources."},KHR_materials_specular:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now applies specular factors and textures to the dielectric F0 term."},KHR_materials_ior:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now drives dielectric reflectance from the glTF IOR value."},KHR_materials_transmission:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now applies transmission to the base layer and exposes transparency through alpha, without a scene-color refraction buffer."},KHR_materials_volume:{supportLevel:"built-in",standardStatus:"ratified",comment:"Thickness and attenuation now tint transmitted light in the stock shader."},KHR_materials_clearcoat:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now adds a secondary clearcoat specular lobe."},KHR_materials_sheen:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now adds a sheen lobe for cloth-like materials."},KHR_materials_iridescence:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now tints specular response with a view-dependent thin-film iridescence approximation."},KHR_materials_anisotropy:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now shapes highlights and IBL response with an anisotropy-direction approximation."},KHR_materials_pbrSpecularGlossiness:{supportLevel:"loader-only",standardStatus:"archived",comment:"Extension data can be loaded, but it is not translated into the default metallic-roughness material path."},KHR_materials_variants:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Primitive material variants can be selected and restored on the generated scenegraph."},EXT_mesh_gpu_instancing:{supportLevel:"built-in",standardStatus:"ratified",comment:"Accessor-backed instance transforms use one instanced draw per source primitive."},KHR_node_visibility:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Recursive node visibility controls rendered geometry, punctual lights, and animation."},KHR_animation_pointer:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Node transforms, morph weights and visibility, material factors, texture transforms, camera projections, and punctual lights are wired to runtime updates."},EXT_materials_bump:{supportLevel:"built-in",standardStatus:"draft",comment:"The experimental bump-map draft perturbs the canonical surface normal from a linear height texture."},KHR_materials_diffuse_transmission:{supportLevel:"built-in",standardStatus:"release-candidate",comment:"The Khronos release candidate adds energy-conserving back-lit diffuse transmission and independent color/factor textures."},KHR_materials_dispersion:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"The canonical PBR shader separates red, green, and blue transmission using wavelength-dependent refraction."},KHR_materials_volume_scatter:{supportLevel:"parsed-and-wired",standardStatus:"draft",comment:"The unratified volume-scattering draft is approximated per surface; random-walk and screen-space diffusion are not implemented."},KHR_xmp:{supportLevel:"none",standardStatus:"archived",comment:"Metadata payloads remain in the loaded glTF, but luma.gl does not interpret them."},KHR_xmp_json_ld:{supportLevel:"none",standardStatus:"ratified",comment:"Metadata is preserved in the glTF, but luma.gl does not interpret it."},EXT_lights_image_based:{supportLevel:"none",standardStatus:"multi-vendor",comment:"Use loadPBREnvironment() or custom environment setup instead."},EXT_texture_video:{supportLevel:"none",standardStatus:"multi-vendor",comment:"Video textures are not created automatically by the stock pipeline."},MSFT_lod:{supportLevel:"parsed-and-wired",standardStatus:"vendor",comment:"Node levels are parsed and selected by opt-in animated crowds; material LOD and GPU-driven selection are not implemented."}};function Ht(){return Object.entries(Xe).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>({extensionName:e,supported:Wt(t.supportLevel),...t}))}function Qi(){const e={total:0,supported:0,bySupportLevel:{"built-in":0,"parsed-and-wired":0,"loader-only":0,none:0},byStandardStatus:{ratified:0,"release-candidate":0,"multi-vendor":0,vendor:0,draft:0,archived:0,unknown:0}};for(const t of Ht())e.total++,e.supported+=t.supported?1:0,e.bySupportLevel[t.supportLevel]++,e.byStandardStatus[t.standardStatus]++;return e}function qe(e,t){const r=Array.from(ro(e)).sort(),n=new Set(e.extensionsRequired||[]),i=r.map(o=>{const a=Xe[o]||Zi,s=eo(o,a,e,t);return[o,{extensionName:o,required:n.has(o),supported:Wt(s.supportLevel),supportLevel:s.supportLevel,standardStatus:a.standardStatus,comment:s.comment}]});return new Map(i)}function kt(e,t){return Array.from(qe(e,t).values()).filter(r=>r.required&&!r.supported)}function Gt(e,t){const r=kt(e,t);if(r.length)throw new Error(`Unsupported required glTF extensions: ${r.map(n=>n.extensionName).join(", ")}`)}function eo(e,t,r,n){if(e!=="KHR_texture_basisu"||!n)return t;const i=to(r).find(o=>o===null||!n.isTextureFormatSupported(o));return i===void 0?t:{supportLevel:"none",comment:i===null?`The ${n.type} device cannot use a BasisU texture whose transcoded GPU format is missing.`:`The ${n.type} device does not support the transcoded BasisU texture format '${i}'.`}}function to(e){const t=[];for(const r of e.textures||[]){const n=r?.source?.image;if(!n?.compressed)continue;const i=Array.isArray(n.data)?n.data[0]:Array.isArray(n.mipmaps)?n.mipmaps[0]:void 0;t.push(i?.textureFormat??null)}return t}function zt(e){return Xe[e]||null}function ro(e){const t=e,r=new Set;return _e(r,e.extensionsUsed),_e(r,e.extensionsRequired),_e(r,t.extensionsRemoved),_e(r,Object.keys(e.extensions||{})),(t.lights?.length||(e.nodes||[]).some(n=>"light"in n))&&r.add("KHR_lights_punctual"),(e.materials||[]).some(n=>{const i=n;return i.unlit||i.extensions?.KHR_materials_unlit})&&r.add("KHR_materials_unlit"),r}function _e(e,t=[]){for(const r of t)e.add(r)}function Wt(e){return e==="built-in"||e==="parsed-and-wired"}function Kt(e){const t=e.animations||[],r=new Map,n=new Map;return t.flatMap((i,o)=>{const a=i.name||`Animation-${o}`,s=new Map,c=i.channels.flatMap(({sampler:l,target:p})=>{const m=co(e,p),f=`${l}:${m??0}`;let u=s.get(f);if(!u){const h=i.samplers[l];if(!h)throw new Error(`Cannot find animation sampler ${l}`);const{input:g,interpolation:b="LINEAR",output:_}=h,S=bo(e.accessors[g],r),v=vo(e.accessors[_],n);u={input:S,interpolation:b,output:m!==void 0?lo(v,S.length,b,m):v},s.set(f,u)}const d=no(e,p,u);return d?[d]:[]});return c.length?[{name:a,channels:c}]:[]})}function no(e,t,r){if(t.path==="pointer")return io(e,t,r);const n=jt(t.path);if(!n)return null;const i=e.nodes[t.node??0];if(!i)throw new Error(`Cannot find animation target ${t.node}`);return{type:"node",sampler:r,targetNodeId:i.id,path:n}}function io(e,t,r){const n=t.extensions?.KHR_animation_pointer?.pointer;if(typeof n!="string"||!n.startsWith("/"))return L.warn("KHR_animation_pointer channel is missing a valid JSON pointer and will be skipped")(),null;const i=ho(n);switch(i[0]){case"nodes":return so(e,i,r,n);case"materials":return fo(e,i,r,n);case"cameras":return oo(e,i,r,n);case"extensions":if(i[1]==="KHR_lights_punctual")return ao(e,i,r,n)}return Y(n,`top-level target "${i[0]}" has no runtime animation mapping`),null}function oo(e,t,r,n){const i=Number(t[1]),o=e.cameras?.[i],a=t[2],s=t[3];return t.length!==4||!Number.isInteger(i)||!o||a!=="perspective"&&a!=="orthographic"||o.type!==a||!(a==="perspective"?["aspectRatio","yfov","znear","zfar"]:["xmag","ymag","znear","zfar"]).includes(s)?(Y(n,"camera pointers must target a supported projection property"),null):{type:"camera",sampler:r,pointer:n,targetCameraIndex:i,projection:a,property:s}}function ao(e,t,r,n){const i=Number(t[3]),o=e.lights||e.extensions?.KHR_lights_punctual?.lights,a=t[4]==="spot",s=a?t[5]:t[4],c=!a&&s==="color"?t[5]:void 0,l=["color","intensity","range","innerConeAngle","outerConeAngle"],p=a||c!==void 0?6:5;return t[2]!=="lights"||t.length!==p||!Number.isInteger(i)||!Array.isArray(o)||!o[i]||!l.includes(s)||a&&s!=="innerConeAngle"&&s!=="outerConeAngle"||c!==void 0&&(!/^[0-2]$/.test(c)||s!=="color")?(Y(n,"punctual-light pointers must target supported typed light properties"),null):{type:"light",sampler:r,pointer:n,targetLightIndex:i,property:s,...c===void 0?{}:{component:Number(c)}}}function so(e,t,r,n){const i=t.length===5&&t[2]==="extensions"&&t[3]==="KHR_node_visibility"&&t[4]==="visible";if(t.length!==3&&!i)return Y(n,"node pointers must target transforms, morph weights, or KHR_node_visibility.visible"),null;const o=Number(t[1]),a=e.nodes[o];if(!Number.isInteger(o)||!a)return L.warn(`KHR_animation_pointer target ${n} references a missing node and will be skipped`)(),null;if(i&&r.interpolation!=="STEP")return Y(n,"boolean visibility animation requires STEP interpolation"),null;const s=i?"visibility":jt(t[2]);return s?{type:"node",sampler:r,targetNodeId:a.id,path:s}:(Y(n,`node property "${t[2]}" has no runtime animation mapping`),null)}function co(e,t){let r;if(t.path==="weights")r=t.node;else if(t.path==="pointer"){const o=t.extensions?.KHR_animation_pointer?.pointer,a=typeof o=="string"?/^\/nodes\/(\d+)\/weights$/.exec(o):null;if(!a)return;r=Number(a[1])}else return;const n=e.nodes[r??0],i=typeof n?.mesh=="number"?e.meshes[n.mesh]:n?.mesh;return n?.weights?.length||i?.weights?.length||i?.primitives?.[0]?.targets?.length||1}function lo(e,t,r,n){const i=r==="CUBICSPLINE"?3:1,o=e.length/(Math.max(t,1)*i),a=n>1?n:Number.isInteger(o)&&o>1?o:n;if(a<=1)return e;const s=e.flat(),c=[];for(let l=0;l<s.length;l+=a)c.push(s.slice(l,l+a));return c}function fo(e,t,r,n){if(t.length<3)return Y(n,"material pointers must include a material index and target property path"),null;const i=Number(t[1]),o=e.materials[i];if(!Number.isInteger(i)||!o)return L.warn(`KHR_animation_pointer target ${n} references a missing material and will be skipped`)(),null;const a=po(o,t.slice(2));return"reason"in a?(Y(n,a.reason),null):{sampler:r,pointer:n,targetMaterialIndex:i,...a}}function jt(e){switch(e){case"translation":case"rotation":case"scale":case"weights":return e;default:return null}}function po(e,t){const r=uo(e,t);if(!("reason"in r)||r.reason!=="not-a-texture-transform-target")return r;switch(t.join("/")){case"pbrMetallicRoughness/baseColorFactor":return e.pbrMetallicRoughness?{type:"material",property:"baseColorFactor"}:{reason:N(t)};case"pbrMetallicRoughness/metallicFactor":return e.pbrMetallicRoughness?{type:"material",property:"metallicRoughnessValues",component:0}:{reason:N(t)};case"pbrMetallicRoughness/roughnessFactor":return e.pbrMetallicRoughness?{type:"material",property:"metallicRoughnessValues",component:1}:{reason:N(t)};case"normalTexture/scale":return e.normalTexture?{type:"material",property:"normalScale"}:{reason:N(t)};case"occlusionTexture/strength":return e.occlusionTexture?{type:"material",property:"occlusionStrength"}:{reason:N(t)};case"emissiveFactor":return{type:"material",property:"emissiveFactor"};case"alphaCutoff":return{type:"material",property:"alphaCutoff"};case"extensions/KHR_materials_specular/specularFactor":return e.extensions?.KHR_materials_specular?{type:"material",property:"specularIntensityFactor"}:{reason:N(t)};case"extensions/KHR_materials_specular/specularColorFactor":return e.extensions?.KHR_materials_specular?{type:"material",property:"specularColorFactor"}:{reason:N(t)};case"extensions/KHR_materials_ior/ior":return e.extensions?.KHR_materials_ior?{type:"material",property:"ior"}:{reason:N(t)};case"extensions/EXT_materials_bump/bumpFactor":return e.extensions?.EXT_materials_bump?{type:"material",property:"bumpFactor"}:{reason:N(t)};case"extensions/KHR_materials_diffuse_transmission/diffuseTransmissionFactor":return e.extensions?.KHR_materials_diffuse_transmission?{type:"material",property:"diffuseTransmissionFactor"}:{reason:N(t)};case"extensions/KHR_materials_diffuse_transmission/diffuseTransmissionColorFactor":return e.extensions?.KHR_materials_diffuse_transmission?{type:"material",property:"diffuseTransmissionColorFactor"}:{reason:N(t)};case"extensions/KHR_materials_volume_scatter/multiscatterColorFactor":case"extensions/KHR_materials_volume_scatter/multiscatterColor":return e.extensions?.KHR_materials_volume_scatter?{type:"material",property:"multiscatterColorFactor"}:{reason:N(t)};case"extensions/KHR_materials_volume_scatter/scatterAnisotropy":return e.extensions?.KHR_materials_volume_scatter?{type:"material",property:"scatterAnisotropy"}:{reason:N(t)};case"extensions/KHR_materials_dispersion/dispersion":return e.extensions?.KHR_materials_dispersion?{type:"material",property:"dispersion"}:{reason:N(t)};case"extensions/KHR_materials_transmission/transmissionFactor":return e.extensions?.KHR_materials_transmission?{type:"material",property:"transmissionFactor"}:{reason:N(t)};case"extensions/KHR_materials_volume/thicknessFactor":return e.extensions?.KHR_materials_volume?{type:"material",property:"thicknessFactor"}:{reason:N(t)};case"extensions/KHR_materials_volume/attenuationDistance":return e.extensions?.KHR_materials_volume?{type:"material",property:"attenuationDistance"}:{reason:N(t)};case"extensions/KHR_materials_volume/attenuationColor":return e.extensions?.KHR_materials_volume?{type:"material",property:"attenuationColor"}:{reason:N(t)};case"extensions/KHR_materials_clearcoat/clearcoatFactor":return e.extensions?.KHR_materials_clearcoat?{type:"material",property:"clearcoatFactor"}:{reason:N(t)};case"extensions/KHR_materials_clearcoat/clearcoatRoughnessFactor":return e.extensions?.KHR_materials_clearcoat?{type:"material",property:"clearcoatRoughnessFactor"}:{reason:N(t)};case"extensions/KHR_materials_sheen/sheenColorFactor":return e.extensions?.KHR_materials_sheen?{type:"material",property:"sheenColorFactor"}:{reason:N(t)};case"extensions/KHR_materials_sheen/sheenRoughnessFactor":return e.extensions?.KHR_materials_sheen?{type:"material",property:"sheenRoughnessFactor"}:{reason:N(t)};case"extensions/KHR_materials_iridescence/iridescenceFactor":return e.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceFactor"}:{reason:N(t)};case"extensions/KHR_materials_iridescence/iridescenceIor":return e.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceIor"}:{reason:N(t)};case"extensions/KHR_materials_iridescence/iridescenceThicknessMinimum":return e.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceThicknessRange",component:0}:{reason:N(t)};case"extensions/KHR_materials_iridescence/iridescenceThicknessMaximum":return e.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceThicknessRange",component:1}:{reason:N(t)};case"extensions/KHR_materials_anisotropy/anisotropyStrength":return e.extensions?.KHR_materials_anisotropy?{type:"material",property:"anisotropyStrength"}:{reason:N(t)};case"extensions/KHR_materials_anisotropy/anisotropyRotation":return e.extensions?.KHR_materials_anisotropy?{type:"material",property:"anisotropyRotation"}:{reason:N(t)};case"extensions/KHR_materials_emissive_strength/emissiveStrength":return e.extensions?.KHR_materials_emissive_strength?{type:"material",property:"emissiveStrength"}:{reason:N(t)};default:return{reason:N(t)}}}function uo(e,t){const r=t.lastIndexOf("extensions");if(r<0||t[r+1]!=="KHR_texture_transform"||r<1)return{reason:"not-a-texture-transform-target"};const n=Yn(t.slice(0,r));if(!n)return{reason:go(t.slice(0,r))};const i=mo(e,n.pathSegments);if(!i)return{reason:`texture-transform target "${t.slice(0,r).join("/")}" does not exist on the referenced material`};const o=t[r+2];if(o==="texCoord")return{reason:"animated KHR_texture_transform.texCoord is unsupported because texCoord selection is structural, not a runtime float/vector update"};if(o!=="offset"&&o!=="rotation"&&o!=="scale")return{reason:`KHR_texture_transform property "${o}" is not animatable; supported properties are offset, rotation, and scale`};const a=t[r+3];if(t.length>r+4)return{reason:`KHR_texture_transform.${o} does not support nested property paths`};let s;if(a!==void 0){if(s=Number(a),o==="rotation")return{reason:"KHR_texture_transform.rotation does not support component indices"};if(!Number.isInteger(s)||s<0||s>1)return{reason:`KHR_texture_transform.${o} component index "${a}" is invalid; only 0 and 1 are supported`}}return{type:"textureTransform",textureSlot:n.slot,path:o,component:s,baseTransform:ke(i)}}function mo(e,t){let r=e;for(const n of t)if(r=r?.[n],!r)return null;return r}function ho(e){return e.slice(1).split("/").map(t=>t.replace(/~1/g,"/").replace(/~0/g,"~"))}function N(e){const t=$t(e);if(t){const r=zt(t);if(r?.supportLevel==="none")return`${t} is referenced by this pointer, but ${r.comment.charAt(0).toLowerCase()}${r.comment.slice(1)}`}return`no runtime target exists for material property "${e.join("/")}"`}function go(e){const t=$t(e);if(t){const r=zt(t);if(r?.supportLevel==="none")return`${t} is referenced by this pointer, but ${r.comment.charAt(0).toLowerCase()}${r.comment.slice(1)}`}return`texture-transform target "${e.join("/")}" has no runtime texture-slot mapping`}function $t(e){const t=e.indexOf("extensions"),r=e[t+1];return t>=0&&r?r:null}function Y(e,t){L.warn(`KHR_animation_pointer target ${e} will be skipped because ${t}`)()}function bo(e,t){if(t.has(e))return t.get(e);const{value:r,components:n}=Xt(e);Re(n===1,"accessorToJsArray1D must have exactly 1 component");const i=Array.from(r);return t.set(e,i),i}function vo(e,t){if(t.has(e))return t.get(e);const{value:r,components:n}=Xt(e);Re(n>=1,"accessorToJsArray2D must have at least 1 component");const i=[];for(let o=0;o<r.length;o+=n)i.push(Array.from(r.slice(o,o+n)));return t.set(e,i),i}function Xt(e){if(e.value)return{value:e.value,components:e.components};const t=e.bufferView?.data;Re(t!==void 0),Re(e.componentType===5126);const r=e.type==="SCALAR"?1:Number(e.type.slice(3));return{value:new Float32Array(t.buffer,t.byteOffset+(e.byteOffset||0),e.count*r),components:r}}function Re(e,t){if(!e)throw new Error(t)}var qt=class{variants;names;activeVariant=null;modelNodes;constructor(e,t){const r=e.extensions?.KHR_materials_variants?.variants||[];this.variants=r.map((i,o)=>({name:i.name||`Variant-${o}`,index:o})),this.names=this.variants.map(i=>i.name);const n=new Set;for(const i of t)i.preorderTraversal(o=>{o instanceof Q&&o.userData.gltfMaterialVariants&&n.add(o)});this.modelNodes=Array.from(n)}selectVariant(e){const t=this.variants.find(r=>r.name===e);if(!t)throw new Error(`Unknown glTF material variant: ${e}`);for(const r of this.modelNodes){const n=r.userData.gltfMaterialVariants,i=n.mappings.get(t.index);r.model.setMaterial(i?.material||n.defaultMaterial),r.model.setParameters(i?.parameters||n.defaultParameters)}this.activeVariant=e}resetVariant(){for(const e of this.modelNodes){const t=e.userData.gltfMaterialVariants;e.model.setMaterial(t.defaultMaterial),e.model.setParameters(t.defaultParameters)}this.activeVariant=null}};function Jt(e,t,r){r?.strictExtensions&&Gt(t,e);const{scenes:n,materials:i,gltfMeshIdToNodeMap:o,gltfNodeIdToNodeMap:a,gltfNodeIndexToNodeMap:s,generatedTextures:c}=Ei(e,t,r),l=Kt(t),p=(t.lights||t.extensions?.KHR_lights_punctual?.lights||[]).map(M=>({...M,...Array.isArray(M.color)?{color:[...M.color]}:{},...M.spot?{spot:{...M.spot}}:{}})),m=(t.cameras||[]).map(M=>{const A={...M};return M.perspective&&(A.perspective={...M.perspective}),M.orthographic&&(A.orthographic={...M.orthographic}),A}),f={useByteColors:r?.useByteColors??!0,nodeVisibility:a,lightDefinitions:p},u=Ke(t,f),d=()=>{u.splice(0,u.length,...Ke(t,f))},h=new je({onVisibilityChange:d,cameras:m,lightDefinitions:p,onLightChange:d,animations:l,gltfNodeIdToNodeMap:a,materials:i}),g=new qt(t,n),b=qe(t,e),_=n.map(M=>Yt(M.getBounds())),S=So(_),v=new $e({gltf:t,scenes:n,gltfNodeIndexToNodeMap:s});h.setUpdateHandler(()=>v.update());let R=!1;return{scenes:n,materials:i,variants:g,cameras:m,animator:h,animations:l,lights:u,extensionSupport:b,sceneBounds:_,modelBounds:S,gltfMeshIdToNodeMap:o,gltfNodeIdToNodeMap:a,gltfNodeIndexToNodeMap:s,skins:v,gltf:t,destroy:()=>{if(R)return;R=!0;const M=new Set([...n,...o.values(),...a.values()]),A=new Set,x=new Set(i);for(const C of M)C.preorderTraversal(E=>{E instanceof Q&&(A.add(E),E.model?.material&&x.add(E.model.material))});for(const C of A)C.destroy();for(const C of M)C.destroy();for(const C of x)C.destroy();for(const C of c)C.destroy();c.clear()}}}function Yt(e){if(!e)return{bounds:null,center:[0,0,0],size:[0,0,0],radius:.5,recommendedOrbitDistance:1};const t=[[e[0][0],e[0][1],e[0][2]],[e[1][0],e[1][1],e[1][2]]],r=[t[1][0]-t[0][0],t[1][1]-t[0][1],t[1][2]-t[0][2]],n=[t[0][0]+r[0]*.5,t[0][1]+r[1]*.5,t[0][2]+r[2]*.5],i=Math.max(r[0],r[1],r[2])*.5,o=Math.max(.5*Math.hypot(r[0],r[1],r[2]),.001);return{bounds:t,center:n,size:r,radius:o,recommendedOrbitDistance:Math.max(Math.max(i,.001)/Math.tan(Math.PI/6)*1.15,o*1.1)}}function So(e){let t=null;for(const r of e)if(r.bounds){if(!t){t=[[...r.bounds[0]],[...r.bounds[1]]];continue}for(let n=0;n<3;n++)t[0][n]=Math.min(t[0][n],r.bounds[0][n]),t[1][n]=Math.max(t[1][n],r.bounds[1][n])}return Yt(t)}function _o(e,t={}){if(t.enabled===!1||!e.animations?.length)return null;const r=t.sampleRate??30,n=t.maxFrames??8192;if(!Number.isFinite(r)||r<=0||!Number.isSafeInteger(n))return null;let i=0;const o=e.animations.map((a,s)=>{let c=0;for(const m of a.samplers||[]){const f=e.accessors[m.input]?.value;for(const u of f||[])c=Math.max(c,Number(u))}const l=Math.max(1,Math.ceil(c*r)+1),p={name:a.name||`Animation-${s}`,duration:c,frameOffset:i,frameCount:l};return i+=l,p});return i<=n?{sampleRate:r,frameCount:i,clips:o}:null}function Zt(e,t,r){const n=Math.min(Math.max(t,0)*r,e.frameCount-1),i=Math.floor(n),o=Math.min(i+1,e.frameCount-1);return[e.frameOffset+i,e.frameOffset+o,n-i]}var Ro=[.5,.25],Je=[.5,.2,.01],Te="MSFT_lod";function Me(e,t){const r=typeof t=="number"?t:e.nodes.findIndex(l=>l===t),n=e.nodes[r];if(!n)return null;const i=n.extensions?.[Te];if(!i)return null;k(Array.isArray(i.ids)&&i.ids.length>0);const o=[r,...i.ids],a=new Set;for(const l of o)k(Number.isSafeInteger(l)&&l>=0&&l<e.nodes.length&&!a.has(l)),a.add(l);const s=n.extras?.MSFT_screencoverage,c=er(o.length,Array.isArray(s)?s:void 0);return o.map((l,p)=>({level:p,nodeIndex:l,node:e.nodes[l],screenCoverage:c[p]}))}function Qt(e,t={}){const r=t.ratios||Ro;if(r.length===0)return e;let n=1;for(const f of r)k(Number.isFinite(f)&&f>0&&f<n),n=f;const i=new Map(e.nodes.map((f,u)=>[f,u])),o=To(e,i),a=e.nodes.map(f=>({...f,...f.extensions?{extensions:{...f.extensions}}:{},...f.extras?{extras:{...f.extras}}:{}})),s=[...e.meshes],c=[...e.accessors];for(const[f,u]of e.nodes.entries())u.children&&(a[f].children=u.children.map(d=>a[i.get(d)]));let l=!1;for(const[f,u]of e.nodes.entries()){if(!o.has(f)||!u.mesh||u.extensions?.[Te])continue;const d=[];for(const[h,g]of r.entries()){const b=Mo(u.mesh,c,g,`${f}-${h+1}`,t.preserveBoundary??!1);if(!b)continue;s.push(b);const _=a.length;d.push(_),a.push({...u,id:`${u.id}-lod-${h+1}`,name:`${u.name||u.id} LOD ${h+1}`,mesh:b,children:void 0,extensions:void 0,extras:{geometricError:b.extras?.geometricError}})}if(d.length>0){const h=a[f];h.extensions={...h.extensions,[Te]:{ids:d}},h.extras={...h.extras,MSFT_screencoverage:er(d.length+1,t.screenCoverage)},l=!0}}if(!l)return e;const p=e.scenes.map(f=>({...f,nodes:f.nodes?.map(u=>a[i.get(u)])})),m=e.scene?e.scenes.indexOf(e.scene):-1;return{...e,nodes:a,meshes:s,accessors:c,scenes:p,...m>=0?{scene:p[m]}:{},extensionsUsed:[...new Set([...e.extensionsUsed||[],Te])]}}function To(e,t){const r=new Set,n=e.scenes.flatMap(i=>i.nodes||[]);for(const i of n){const o=t.get(i);o===void 0||r.has(o)||(r.add(o),n.push(...i.children||[]))}return r}function Mo(e,t,r,n,i){let o=!1,a=0;const s=e.primitives.map((c,l)=>{const p=c.attributes.POSITION;if(!p||c.mode!==void 0&&c.mode!==4)return c;const m=Io(c.indices,p.count);if(!m||m.length<6)return c;const f=[];for(const h of["NORMAL","TEXCOORD_0","TEXCOORD_1","JOINTS_0","WEIGHTS_0"]){const g=c.attributes[h];g&&f.push({values:g.value,size:g.components})}const u=Nr({positions:p.value,indices:m,targetRatio:r,attributes:f,preserveBoundary:i});if(u.indices.length>=m.length||u.indices.length<3)return c;o=!0,a=Math.max(a,u.geometricError);const d={...c.indices||{components:1,bytesPerComponent:u.indices.BYTES_PER_ELEMENT,bytesPerElement:u.indices.BYTES_PER_ELEMENT,type:"SCALAR"},id:`${c.indices?.id||e.id}-lod-${n}-${l}`,componentType:xo(u.indices),count:u.indices.length,value:u.indices,byteOffset:0,bufferView:void 0,min:void 0,max:void 0};return t.push(d),{...c,indices:d}});return o?{...e,id:`${e.id}-lod-${n}`,name:`${e.name||e.id} LOD ${n}`,primitives:s,extras:{...e.extras,geometricError:a}}:null}function Io(e,t){if(e){const n=e.value;return n instanceof Uint8Array||n instanceof Uint16Array||n instanceof Uint32Array?n:null}if(t<3)return null;const r=t<=65535?new Uint16Array(t):new Uint32Array(t);for(let n=0;n<t;n++)r[n]=n;return r}function xo(e){return e instanceof Uint8Array?5121:e instanceof Uint16Array?5123:5125}function er(e,t){return Array.from({length:e},(r,n)=>{const i=t?.[n]??Je[n]??Je[Je.length-1]/2**(n-2);return k(Number.isFinite(i)&&i>0&&i<=1),i})}var Ye=class{id;root;animator;skins;crowd;nodesByIndex;nodesById;isPlaying;isDestroyed=!1;skinMatricesNeedUpdate=!0;constructor(e,t,r={}){this.crowd=e,this.id=t;const n=Ao(e.scenegraphs,t);this.root=n.root,this.nodesByIndex=n.nodesByIndex,this.nodesById=n.nodesById,this.isPlaying=r.playing??!0,this.skins=new $e({gltf:e.gltf,scenes:n.scenes,gltfNodeIndexToNodeMap:this.nodesByIndex}),this.animator=new je({animations:e.scenegraphs.animations.map(o=>({name:o.name,channels:o.channels.filter(a=>a.type==="node")})),gltfNodeIdToNodeMap:this.nodesById,autoplay:"first",onUpdate:()=>{this.skinMatricesNeedUpdate=!0}}),r.transform&&this.root.setMatrix(r.transform);const i=r.clip||this.animator.activeClip;if(i){this.animator.selectClip(i);const o=this.mixer.getAction(i);r.loop&&o?.setLoop(r.loop,r.repetitions),r.time!==void 0||r.phase!==void 0?this.seek(r.time??(r.phase||0)*(o?.clip.duration||0)):e.gpuAnimationEnabled||this.animator.update(0)}this.setSpeed(r.speed??1),this.isPlaying||this.pause()}get mixer(){return this.animator.mixer}get activeClip(){return this.animator.activeClip}get time(){return this.activeClip&&this.mixer.getAction(this.activeClip)?.time||0}get speed(){return this.mixer.timeScale}get playing(){return this.isPlaying}get destroyed(){return this.isDestroyed}getNode(e){return typeof e=="number"?this.nodesByIndex.get(e):this.nodesById.get(e)}setTransform(e){return this.root.setMatrix(e),this.crowd.refresh(),this}selectClip(e,t={}){const r=this.animator.selectClip(e,t);return(t.time!==void 0||t.phase!==void 0)&&this.seek(t.time??(t.phase||0)*r.clip.duration),this.isPlaying||this.pause(),this.crowd.refresh(),this}seek(e){for(const t of this.animator.getAnimations())t.action.playing&&t.action.setTime(e);return this.crowd.gpuAnimationEnabled||this.animator.update(0),this.crowd.refresh(),this}setPhase(e){const t=this.activeClip&&this.mixer.getAction(this.activeClip)?.clip.duration||0;return this.seek(t*e)}setSpeed(e){return this.mixer.timeScale=e,this}setLoop(e,t){return this.activeClip&&this.mixer.getAction(this.activeClip)?.setLoop(e,t),this}play(){this.isPlaying=!0;for(const e of this.animator.getAnimations())e.action.playing&&e.action.resume();return this}pause(){this.isPlaying=!1;for(const e of this.animator.getAnimations())e.action.playing&&e.action.pause();return this}update(e){return this.advance(e),this.crowd.refresh(),this}advance(e){this.isPlaying&&!this.isDestroyed&&(this.crowd.gpuAnimationEnabled?this.mixer.advance(e):this.animator.update(e))}updateSkinMatrices(e){if(this.skinMatricesNeedUpdate){for(const t of this.skins.bindings)mt({joints:t.joints,meshNode:t.node,worldMatrices:e,inverseBindMatrices:t.inverseBindMatrices,target:t.jointMatrices});this.skinMatricesNeedUpdate=!1}}destroy(){this.isDestroyed||(this.isDestroyed=!0,this.isPlaying=!1,this.crowd.removeActor(this.id),this.root.destroy())}},tr=class{device;gltf;scenegraphs;capacity;primitiveGroups;models;gpuAnimationEnabled;actorsById=new Map;actorLODLevels=new Map;actorLODCoverage=new Map;maximumGroupLevels=new Map;lodOptions;lodSource;lodScreenCoverage;maximumLODLevel;lodVertexCounts;gpuAnimationLayout;gpuAnimationClips;currentLODView=null;currentVertexBudget;isLODEnabled;lodBias=1;currentLODStats;nextActorIndex=0;isDestroyed=!1;suspendedRefreshCount=0;constructor(e,t,r={}){const{capacity:n=16,lod:i,gpuAnimation:o,...a}=r;k(Number.isSafeInteger(n)&&n>0),this.device=e,this.capacity=n,this.lodOptions=i,this.isLODEnabled=i?.enabled??!1,k(i?.vertexBudget===void 0||Number.isSafeInteger(i.vertexBudget)&&i.vertexBudget>=0),this.currentVertexBudget=i?.vertexBudget||void 0;const s=!!(i&&t.nodes.some(h=>{const g=Me(t,h);return!!(g&&g.length>1)}));this.gltf=i?.autoGenerate&&!s?Qt(t,{ratios:i.ratios,screenCoverage:i.screenCoverage,preserveBoundary:i.preserveBoundary}):t,this.lodSource=s?"authored":this.gltf!==t?"generated":"none";const c=o?_o(this.gltf,o):null,l=Math.max(0,...(this.gltf.skins||[]).map(h=>h.joints.length)),p=Math.max(0,...this.gltf.nodes.flatMap(h=>(h.mesh?.primitives||[]).map(g=>g.targets?.length||0))),m=4+l*4+p;this.gpuAnimationLayout=c&&(e.type==="webgpu"||m<=e.limits.maxTextureDimension2D&&c.frameCount<=e.limits.maxTextureDimension2D)?c:null,this.gpuAnimationEnabled=!!this.gpuAnimationLayout,this.gpuAnimationClips=new Map((this.gpuAnimationLayout?.clips||[]).map(h=>[h.name,h]));const f={capacity:n,jointsPerInstance:l,...this.gpuAnimationLayout?{gpuAnimation:this.gpuAnimationLayout}:{}};this.scenegraphs=Jt(e,this.gltf,{...a,modelOptions:{...a.modelOptions,userData:{...a.modelOptions?.userData,gltfAnimatedCrowd:f}}}),this.primitiveGroups=yo(this.scenegraphs,!!i),this.models=this.primitiveGroups.map(h=>h.model),this.maximumLODLevel=Math.max(0,...this.primitiveGroups.map(h=>h.lodLevel));for(const h of this.primitiveGroups)this.maximumGroupLevels.set(h.nodeIndex,Math.max(this.maximumGroupLevels.get(h.nodeIndex)||0,h.lodLevel));const u=Array.from({length:this.maximumLODLevel+1},()=>0);for(const h of this.primitiveGroups){const g=this.getMaximumGroupLevel(h.nodeIndex);for(let b=0;b<u.length;b++)Math.min(b,g)===h.lodLevel&&(u[b]+=h.vertexCount)}this.lodVertexCounts=u;const d=i?this.getAuthoredScreenCoverage():[0];this.lodScreenCoverage=i?.screenCoverage||d,this.currentLODStats={source:this.lodSource,visibleActors:0,culledActors:0,drawCount:0,triangles:0,vertices:0,...this.currentVertexBudget?{vertexBudget:this.currentVertexBudget}:{},demotedActors:0,budgetSatisfied:!0,levels:[]},this.gpuAnimationLayout&&this.bakeGPUAnimationFrames()}get actors(){return[...this.actorsById.values()]}get actorCount(){return this.actorsById.size}get destroyed(){return this.isDestroyed}get lodEnabled(){return this.isLODEnabled}get lodStats(){return this.currentLODStats}get animationStats(){return{mode:this.gpuAnimationEnabled?"gpu":"cpu",...this.gpuAnimationLayout?{sampleRate:this.gpuAnimationLayout.sampleRate}:{},frameCount:this.gpuAnimationLayout?.frameCount||0,clipCount:this.gpuAnimationLayout?.clips.length||0,morphGroupCount:this.primitiveGroups.filter(e=>e.morphTargetCount>0).length}}setLODEnabled(e){return this.isLODEnabled=e,this.actorLODLevels.clear(),this.actorLODCoverage.clear(),this.refresh(),this}setLODBias(e){return k(Number.isFinite(e)&&e>0),this.lodBias=e,this.refresh(),this}setLODVertexBudget(e){return k(e===void 0||Number.isSafeInteger(e)&&e>=0),this.currentVertexBudget=e||void 0,this.refresh(),this}setLODView(e){return this.currentLODView=e,this.isLODEnabled&&this.refresh(),this}addActor(e={}){k(!this.isDestroyed&&this.actorsById.size<this.capacity);const t=e.id||`gltf-crowd-actor-${this.nextActorIndex++}`;k(!this.actorsById.has(t));let r;this.suspendedRefreshCount++;try{r=new Ye(this,t,e),this.actorsById.set(t,r)}finally{this.suspendedRefreshCount--}return this.refresh(),r}addActors(e){k(!this.isDestroyed&&this.actorsById.size+e.length<=this.capacity);const t=[];this.suspendedRefreshCount++;try{for(const r of e)t.push(this.addActor(r))}finally{this.suspendedRefreshCount--,this.refresh()}return t}getActor(e){return this.actorsById.get(e)}removeActor(e){const t=this.actorsById.get(e);return t?(this.actorsById.delete(e),this.actorLODLevels.delete(e),this.actorLODCoverage.delete(e),t.destroyed||t.destroy(),this.refresh(),!0):!1}removeActors(e){let t=0;this.suspendedRefreshCount++;try{for(const r of e)this.removeActor(r)&&t++}finally{this.suspendedRefreshCount--,this.refresh()}return t}update(e,t){t&&(this.currentLODView=t);for(const r of this.actorsById.values())r.advance(e);return this.refresh(),this}draw(e){if(this.isDestroyed||this.actorCount===0)return 0;let t=0;for(const r of this.primitiveGroups)r.model.instanceCount>0&&r.model.draw(e)&&t++;return t}refresh(){if(this.isDestroyed||this.suspendedRefreshCount>0||!this.primitiveGroups)return;const e=[...this.actorsById.values()],t=this.gpuAnimationEnabled?[]:e.map(p=>{const m=rr(p.root);return p.updateSkinMatrices(m),m}),r=e.map(p=>this.selectActorLOD(p)),{levels:n,demotedActors:i}=this.applyVertexBudget(e,r),o=n.filter(p=>p!==null).length,a=new Map;for(const p of n){if(p===null)continue;const m=a.get(p)||{level:p,actors:0,triangles:0};m.actors++,a.set(p,m)}let s=0,c=0,l=0;for(const p of this.primitiveGroups){const m=Ze(this.scenegraphs,p.sourceNodeIndex,p.model);if(!m)continue;const f=m.userData.gltfAnimatedCrowd,u=this.getMaximumGroupLevel(p.nodeIndex);let d=0;for(let h=0;h<e.length;h++){const g=n[h];if(g===null||Math.min(g,u)!==p.lodLevel)continue;const b=e[h],_=b.getNode(p.nodeIndex),S=this.gpuAnimationEnabled?b.root.matrix:_&&t[h].get(_);for(let v=0;v<4;v++)for(let R=0;R<4;R++)f.transformColumns[v][d*4+R]=S?.[v*4+R]||0;if(f.animationParameters&&f.animationBlend&&this.writeGPUAnimationParameters(b,f,d),f.morphWeights){const v=f.morphTargetCount,R=Math.ceil(v/4),T=d*R*4;f.morphWeights.fill(0,T,T+R*4);const M=_?.userData.morphWeights;Array.isArray(M)&&f.morphWeights.set(M.slice(0,v),T)}if(f.jointMatrices){const v=b.skins.getBinding(p.nodeIndex)?.jointMatrices,R=d*f.jointsPerInstance*16;f.jointMatrices.fill(0,R,R+f.jointsPerInstance*16),v&&f.jointMatrices.set(v,R)}d++}if(d>0){for(let b=0;b<f.transformBuffers.length;b++)f.transformBuffers[b].write(f.transformColumns[b].subarray(0,d*4));if(f.animationParameterBuffer&&f.animationParameters&&f.animationParameterBuffer.write(f.animationParameters.subarray(0,d*4)),f.animationBlendBuffer&&f.animationBlend&&f.animationBlendBuffer.write(f.animationBlend.subarray(0,d*4)),f.morphWeights&&f.morphWeightData){const b=Math.ceil(f.morphTargetCount/4),_=f.morphWeights.subarray(0,d*b*4);f.morphWeightData instanceof B?f.morphWeightData.write(_):f.morphWeightData.writeData(_,{width:b,height:d})}if(f.jointMatrices&&f.skinJointMatrices){const b=f.jointMatrices.subarray(0,d*f.jointsPerInstance*16);f.skinJointMatrices instanceof B?f.skinJointMatrices.write(b):f.skinJointMatrices.writeData(b,{width:f.jointsPerInstance*4,height:d})}const h=d*p.triangleCount,g=a.get(p.lodLevel)||{level:p.lodLevel,actors:0,triangles:0};g.triangles+=h,a.set(p.lodLevel,g),c+=h,l+=d*p.vertexCount,s++}p.model.setInstanceCount(d)}this.currentLODStats={source:this.lodSource,visibleActors:o,culledActors:e.length-o,drawCount:s,triangles:c,vertices:l,...this.currentVertexBudget?{vertexBudget:this.currentVertexBudget}:{},demotedActors:i,budgetSatisfied:!this.isLODEnabled||!this.currentVertexBudget||l<=this.currentVertexBudget,levels:[...a.values()].sort((p,m)=>p.level-m.level)}}bakeGPUAnimationFrames(){const e=this.gpuAnimationLayout;if(!e)return;this.suspendedRefreshCount++;const t=new Ye(this,"__gltf-gpu-animation-baker__",{playing:!1});try{for(const r of e.clips){const n=t.animator.selectClip(r.name);n.action.setLoop("once",1);for(let i=0;i<r.frameCount;i++){const o=Math.min(i/e.sampleRate,r.duration);n.action.setTime(o),t.animator.update(0);const a=rr(t.root);t.updateSkinMatrices(a);for(const s of this.primitiveGroups){const c=Ze(this.scenegraphs,s.sourceNodeIndex,s.model);if(!c)continue;const l=c.userData.gltfAnimatedCrowd,p=l.animationFrameValues,m=l.animationFrameStride;if(!p||!m)continue;const f=(r.frameOffset+i)*m*4,u=t.getNode(s.nodeIndex),d=u&&a.get(u);d&&p.set(d,f);const h=t.skins.getBinding(s.nodeIndex)?.jointMatrices;h&&p.set(h,f+16);const g=u?.userData.morphWeights;if(Array.isArray(g))for(let b=0;b<l.morphTargetCount;b++){const _=f+(4+l.animationJointCount*4+b)*4;p[_]=Number(g[b]||0)}}}}}finally{t.destroy(),this.suspendedRefreshCount--}for(const r of this.primitiveGroups){const n=Ze(this.scenegraphs,r.sourceNodeIndex,r.model);if(!n)continue;const i=n.userData.gltfAnimatedCrowd;!i.animationFrames||!i.animationFrameValues||(i.animationFrames instanceof B?i.animationFrames.write(i.animationFrameValues):i.animationFrames.writeData(i.animationFrameValues,{width:i.animationFrameStride,height:e.frameCount}))}}writeGPUAnimationParameters(e,t,r){const n=this.gpuAnimationLayout;if(!n||!t.animationParameters||!t.animationBlend)return;const i=e.animator.getAnimations().filter(p=>p.action.shouldApply&&p.action.weight>0),o=i.find(p=>p.name===e.activeClip)||i[0],a=Zt(o&&this.gpuAnimationClips.get(o.name)||n.clips[0],o?.action.time||0,n.sampleRate),s=r*4;t.animationParameters.set([...a,o?.action.weight||1],s);const c=i.find(p=>p!==o),l=c&&this.gpuAnimationClips.get(c.name);if(c&&l){const p=Zt(l,c.action.time,n.sampleRate),m=(o?.action.weight||0)+c.action.weight;t.animationBlend.set([...p,m>0?c.action.weight/m:0],s)}else t.animationBlend.fill(0,s,s+4)}getAuthoredScreenCoverage(){for(let e=0;e<this.gltf.nodes.length;e++){const t=Me(this.gltf,e);if(t&&t.length>1)return t.map(r=>r.screenCoverage)}return[0]}getMaximumGroupLevel(e){return this.maximumGroupLevels.get(e)||0}applyVertexBudget(e,t){const r=[...t];if(!this.isLODEnabled||!this.currentVertexBudget||this.maximumLODLevel===0)return{levels:r,demotedActors:0};let n=r.reduce((a,s)=>a+(s===null?0:this.lodVertexCounts[s]),0);if(n<=this.currentVertexBudget)return{levels:r,demotedActors:0};const i=e.map((a,s)=>({actor:a,actorIndex:s})).filter(({actorIndex:a})=>r[a]!==null).sort((a,s)=>(this.actorLODCoverage.get(a.actor.id)??Number.POSITIVE_INFINITY)-(this.actorLODCoverage.get(s.actor.id)??Number.POSITIVE_INFINITY)||a.actorIndex-s.actorIndex);let o=0;for(const{actorIndex:a}of i){if(n<=this.currentVertexBudget)break;let s=r[a],c=!1;for(;n>this.currentVertexBudget&&s<this.maximumLODLevel;){const l=s+1,p=this.lodVertexCounts[s]-this.lodVertexCounts[l];if(p<0)break;r[a]=l,n-=p,s=l,c=!0}c&&o++}return{levels:r,demotedActors:o}}selectActorLOD(e){if(!this.isLODEnabled||!this.currentLODView||this.maximumLODLevel===0)return this.actorLODLevels.set(e.id,0),this.actorLODCoverage.set(e.id,Number.POSITIVE_INFINITY),0;const{viewMatrix:t,projectionMatrix:r,viewportWidth:n,viewportHeight:i}=this.currentLODView,{center:o,radius:a}=this.scenegraphs.modelBounds,s=e.root.matrix,c=s[0]*o[0]+s[4]*o[1]+s[8]*o[2]+s[12],l=s[1]*o[0]+s[5]*o[1]+s[9]*o[2]+s[13],p=s[2]*o[0]+s[6]*o[1]+s[10]*o[2]+s[14],m=t[0]*c+t[4]*l+t[8]*p+t[12],f=t[1]*c+t[5]*l+t[9]*p+t[13],u=t[2]*c+t[6]*l+t[10]*p+t[14],d=a*Math.max(Math.hypot(s[0],s[1],s[2]),Math.hypot(s[4],s[5],s[6]),Math.hypot(s[8],s[9],s[10])),h=r[0]*m+r[4]*f+r[8]*u+r[12],g=r[1]*m+r[5]*f+r[9]*u+r[13],b=r[3]*m+r[7]*f+r[11]*u+r[15];if(b<=0)return this.actorLODLevels.delete(e.id),this.actorLODCoverage.delete(e.id),null;const _=d*Math.abs(r[0])/b,S=d*Math.abs(r[5])/b;if(Math.abs(h/b)>1+_||Math.abs(g/b)>1+S)return this.actorLODLevels.delete(e.id),this.actorLODCoverage.delete(e.id),null;const v=S*(n&&i?i/Math.min(n,i):1)*this.lodBias;this.actorLODCoverage.set(e.id,v);const R=this.lodScreenCoverage.findIndex(x=>v>=x),T=R===-1?null:Math.min(R,this.maximumLODLevel),M=this.actorLODLevels.get(e.id),A=Math.max(0,Math.min(this.lodOptions?.hysteresis??.1,.99));if(M!==void 0&&T!==M){const x=this.lodScreenCoverage[T===null||T>M?M:T];if(!(T===null||T>M?v<x*(1-A):v>=x*(1+A)))return M}return T===null?(this.actorLODLevels.delete(e.id),this.actorLODCoverage.delete(e.id)):this.actorLODLevels.set(e.id,T),T}destroy(){if(!this.isDestroyed){this.isDestroyed=!0;for(const e of[...this.actorsById.values()])e.destroy();this.actorsById.clear(),this.scenegraphs.destroy()}}};function Co(e,t,r={}){return new tr(e,t,r)}function Ao(e,t){const{gltf:r,gltfNodeIndexToNodeMap:n}=e,i=new Map,o=new Map;for(let s=0;s<r.nodes.length;s++){const c=r.nodes[s],l=n.get(s);if(!l)continue;const p=new F({id:l.id,position:Array.from(l.position),rotation:Array.from(l.rotation),scale:Array.from(l.scale),matrix:Array.from(l.matrix),display:l.display}),m=l.userData.morphWeights;Array.isArray(m)&&(p.userData.morphWeights=[...m]),i.set(s,p),o.set(c.id,p)}for(let s=0;s<r.nodes.length;s++){const c=r.nodes[s],l=i.get(s);if(l){for(const p of c.children||[]){const m=o.get(p.id);m&&l.add(m)}if(c.mesh){const p=new F({id:c.mesh.name||c.mesh.id});l.userData.gltfMesh=p,l.add(p)}}}const a=r.scenes.map((s,c)=>new F({id:`${t}-scene-${c}`,children:(s.nodes||[]).flatMap(l=>{const p=o.get(l.id);return p?[p]:[]})}));return{root:new F({id:`${t}-root`,children:[...a]}),scenes:a,nodesByIndex:i,nodesById:o}}function yo(e,t){const r=[],n=new Set;for(const i of e.scenes)i.preorderTraversal(o=>{o instanceof F&&n.add(o)});for(const[i,o]of e.gltf.nodes.entries()){if(!o.mesh)continue;const a=e.gltfNodeIndexToNodeMap.get(i);if(!a||!n.has(a))continue;const s=e.skins.getBinding(i),c=(t?Me(e.gltf,i):null)||[{level:0,nodeIndex:i,node:o,screenCoverage:0}];for(const l of c){const p=e.gltfNodeIndexToNodeMap.get(l.nodeIndex)?.userData.gltfMesh;if(p instanceof F)for(const[m,f]of p.children.entries()){if(!(f instanceof Q))continue;const u=f.userData.gltfAnimatedCrowd;if(!u)continue;const d=l.node.mesh?.primitives[m],h=d?.indices?.count||d?.indices?.value?.length||f.model.vertexCount;r.push({nodeIndex:i,sourceNodeIndex:l.nodeIndex,lodLevel:l.level,triangleCount:Math.floor(h/3),vertexCount:h,model:f.model,transformBuffers:u.transformBuffers,jointCount:s?.joints.length||0,morphTargetCount:u.morphTargetCount,...u.jointMatrices?{jointMatrices:u.jointMatrices}:{},...u.skinJointMatrices?{skinJointMatrices:u.skinJointMatrices}:{},...u.morphTargetData?{morphTargetData:u.morphTargetData}:{},...u.morphWeights?{morphWeights:u.morphWeights}:{},...u.animationFrames?{animationFrames:u.animationFrames}:{},...u.animationParameters?{animationParameters:u.animationParameters}:{}})}}}return r}function Ze(e,t,r){const n=e.gltfNodeIndexToNodeMap.get(t)?.userData.gltfMesh;if(n instanceof F)return n.children.find(i=>i instanceof Q&&i.model===r)}function rr(e){const t=new Map;return e.preorderTraversal((r,{worldMatrix:n})=>{r instanceof F&&t.set(r,n)}),t}var No="4.5.5";async function Eo(e,t,r,n){return n._parse(e,t,r,n)}function oe(e,t){if(!e)throw new Error(t||"loader assertion failed.")}var j={self:typeof self<"u"&&self,window:typeof window<"u"&&window,global:typeof global<"u"&&global,document:typeof document<"u"&&document};j.self||j.window||j.global,j.window||j.self||j.global,j.global||j.self||j.window,j.document;var Lo=!!(typeof process!="object"||String(process)!=="[object process]"||process.browser),nr=typeof process<"u"&&process.version&&/v([0-9]*)/.exec(process.version);nr&&parseFloat(nr[1]);function Uo(e,t){return oe(e>=0),oe(t>0),e+(t-1)&~(t-1)}function ir(e,t,r,n){const i=Uo(r.byteLength,n),o=i-r.byteLength;if(e){const a=new Uint8Array(e.buffer,e.byteOffset+t,r.byteLength),s=new Uint8Array(r);a.set(s);for(let c=0;c<o;++c)e.setUint8(t+r.byteLength+c,32)}return t+=i,t}function Po(e,t,r,n){const i=new TextEncoder().encode(r);return t=ir(e,t,i,n),t}var Oo="",or={};function ar(e){for(const t in or)if(e.startsWith(t)){const r=or[t];e=e.replace(t,r)}return!e.startsWith("http://")&&!e.startsWith("https://")&&(e=`${Oo}${e}`),e}function wo(){if(typeof process<"u"&&typeof process.cwd<"u")return process.cwd();const e=window.location?.pathname;return e?.slice(0,e.lastIndexOf("/")+1)||""}function Fo(e){const t=e?e.lastIndexOf("/"):-1;return t>=0?e.substr(t+1):e}function sr(e){const t=e?e.lastIndexOf("/"):-1;return t>=0?e.substr(0,t):""}function Vo(...e){const t=[];for(let o=0;o<e.length;o++)t[o]=e[o];let r="",n=!1,i;for(let o=t.length-1;o>=-1&&!n;o--){let a;o>=0?a=t[o]:(i===void 0&&(i=wo()),a=i),a.length!==0&&(r=`${a}/${r}`,n=a.charCodeAt(0)===ae)}return r=Do(r,!n),n?`/${r}`:r.length>0?r:"."}var ae=47,Qe=46;function Do(e,t){let r="",n=-1,i=0,o,a=!1;for(let s=0;s<=e.length;++s){if(s<e.length)o=e.charCodeAt(s);else{if(o===ae)break;o=ae}if(o===ae){if(!(n===s-1||i===1))if(n!==s-1&&i===2){if(r.length<2||!a||r.charCodeAt(r.length-1)!==Qe||r.charCodeAt(r.length-2)!==Qe){if(r.length>2){const c=r.length-1;let l=c;for(;l>=0&&r.charCodeAt(l)!==ae;--l);if(l!==c){r=l===-1?"":r.slice(0,l),n=s,i=0,a=!1;continue}}else if(r.length===2||r.length===1){r="",n=s,i=0,a=!1;continue}}t&&(r.length>0?r+="/..":r="..",a=!0)}else{const c=e.slice(n+1,s);r.length>0?r+=`/${c}`:r=c,a=!1}n=s,i=0}else o===Qe&&i!==-1?++i:i=-1}return r}var Bo=globalThis.loaders?.parseImageNode,et=typeof Image<"u",tt=typeof ImageBitmap<"u",rt=Lo?!0:!!Bo;function Ho(e){switch(e){case"auto":return tt||et||rt;case"imagebitmap":return tt;case"image":return et;case"data":return rt;default:throw new Error(`@loaders.gl/images: image ${e} not supported in this environment`)}}function ko(){if(tt)return"imagebitmap";if(et)return"image";if(rt)return"data";throw new Error("Install '@loaders.gl/polyfills' to parse images under Node.js")}function Go(e){const t=Wo(e);if(!t)throw new Error("Not an image");return t}function zo(e){return cr(e)}function cr(e){switch(Go(e)){case"data":return e;case"image":case"imagebitmap":const t=document.createElement("canvas"),r=t.getContext("2d");if(!r)throw new Error("getImageData");return t.width=e.width,t.height=e.height,r.drawImage(e,0,0),r.getImageData(0,0,e.width,e.height);default:throw new Error("getImageData")}}function Wo(e){return typeof ImageBitmap<"u"&&e instanceof ImageBitmap?"imagebitmap":typeof Image<"u"&&e instanceof Image?"image":e&&typeof e=="object"&&e.data&&e.width&&e.height?"data":null}var Ko=/^data:image\/svg\+xml/,jo=/\.svg((\?|#).*)?$/;function nt(e){return e&&(Ko.test(e)||jo.test(e))}function $o(e,t){if(nt(t)){let r=new TextDecoder().decode(e);try{typeof unescape=="function"&&typeof encodeURIComponent=="function"&&(r=unescape(encodeURIComponent(r)))}catch(n){throw new Error(n.message)}return`data:image/svg+xml;base64,${btoa(r)}`}return lr(e,t)}function lr(e,t){if(nt(t))throw new Error("SVG cannot be parsed directly to imagebitmap");return new Blob([new Uint8Array(e)])}async function fr(e,t,r){const n=$o(e,r),i=self.URL||self.webkitURL,o=typeof n!="string"&&i.createObjectURL(n);try{return await Xo(o||n,t)}finally{o&&i.revokeObjectURL(o)}}async function Xo(e,t){const r=new Image;return r.src=e,t.image&&t.image.decode&&r.decode?(await r.decode(),r):await new Promise((n,i)=>{try{r.onload=()=>n(r),r.onerror=o=>{const a=o instanceof Error?o.message:"error";i(new Error(a))}}catch(o){i(o)}})}var pr=!0;async function qo(e,t,r){let n;nt(r)?n=await fr(e,t,r):n=lr(e,r);const i=t&&t.imagebitmap;return await Jo(n,i)}async function Jo(e,t=null){if((Yo(t)||!pr)&&(t=null),t)try{return await createImageBitmap(e,t)}catch(r){console.warn(r),pr=!1}return await createImageBitmap(e)}function Yo(e){if(!e)return!0;for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function Zo(e){return!ra(e,"ftyp",4)||(e[8]&96)===0?null:Qo(e)}function Qo(e){switch(ea(e,8,12).replace("\0"," ").trim()){case"avif":case"avis":return{extension:"avif",mimeType:"image/avif"};default:return null}}function ea(e,t,r){return String.fromCharCode(...e.slice(t,r))}function ta(e){return[...e].map(t=>t.charCodeAt(0))}function ra(e,t,r=0){const n=ta(t);for(let i=0;i<n.length;++i)if(n[i]!==e[i+r])return!1;return!0}var $=!1,se=!0;function ur(e){const t=ce(e);return ia(t)||sa(t)||oa(t)||aa(t)||na(t)}function na(e){const t=Zo(new Uint8Array(e instanceof DataView?e.buffer:e));return t?{mimeType:t.mimeType,width:0,height:0}:null}function ia(e){const t=ce(e);return t.byteLength>=24&&t.getUint32(0,$)===2303741511?{mimeType:"image/png",width:t.getUint32(16,$),height:t.getUint32(20,$)}:null}function oa(e){const t=ce(e);return t.byteLength>=10&&t.getUint32(0,$)===1195984440?{mimeType:"image/gif",width:t.getUint16(6,se),height:t.getUint16(8,se)}:null}function aa(e){const t=ce(e);return t.byteLength>=14&&t.getUint16(0,$)===16973&&t.getUint32(2,se)===t.byteLength?{mimeType:"image/bmp",width:t.getUint32(18,se),height:t.getUint32(22,se)}:null}function sa(e){const t=ce(e);if(!(t.byteLength>=3&&t.getUint16(0,$)===65496&&t.getUint8(2)===255))return null;const{tableMarkers:r,sofMarkers:n}=ca();let i=2;for(;i+9<t.byteLength;){const o=t.getUint16(i,$);if(n.has(o))return{mimeType:"image/jpeg",height:t.getUint16(i+5,$),width:t.getUint16(i+7,$)};if(!r.has(o))return null;i+=2,i+=t.getUint16(i,$)}return null}function ca(){const e=new Set([65499,65476,65484,65501,65534]);for(let t=65504;t<65520;++t)e.add(t);return{tableMarkers:e,sofMarkers:new Set([65472,65473,65474,65475,65477,65478,65479,65481,65482,65483,65485,65486,65487,65502])}}function ce(e){if(e instanceof DataView)return e;if(ArrayBuffer.isView(e))return new DataView(e.buffer);if(e instanceof ArrayBuffer)return new DataView(e);throw new Error("toDataView")}async function la(e,t){const{mimeType:r}=ur(e)||{},n=globalThis.loaders?.parseImageNode;return oe(n),await n(e,r)}async function fa(e,t,r){t=t||{};const n=(t.image||{}).type||"auto",{url:i}=r||{},o=pa(n);let a;switch(o){case"imagebitmap":a=await qo(e,t,i);break;case"image":a=await fr(e,t,i);break;case"data":a=await la(e,t);break;default:oe(!1)}return n==="data"&&(a=cr(a)),a}function pa(e){switch(e){case"auto":case"data":return ko();default:return Ho(e),e}}var mr={dataType:null,batchType:null,id:"image",module:"images",name:"Images",version:No,mimeTypes:["image/png","image/jpeg","image/gif","image/webp","image/avif","image/bmp","image/vnd.microsoft.icon","image/svg+xml"],extensions:["png","jpg","jpeg","gif","webp","bmp","ico","svg","avif"],parse:fa,tests:[e=>!!ur(new DataView(e))],options:{image:{type:"auto",decode:!0}}},ua="4.5.5",ma=e=>e&&typeof e=="object";async function da(e,t,r={}){return await it(e,t,r)}async function it(e,t,r){return Array.isArray(e)?await ga(e,t,r):ma(e)?await ha(e,t,r):await t(e,r)}async function ha(e,t,r){const n=[],i={};for(const o in e){const a=it(e[o],t,r).then(s=>{i[o]=s});n.push(a)}return await Promise.all(n),i}async function ga(e,t,r={}){const n=e.map(i=>it(i,t,r));return await Promise.all(n)}async function ba(e,t={},r){const n=ot(t);return await da(e,async i=>await dr(i,n,r))}async function dr(e,t={},r){const n=va(e,t,r),i=await Ma(t,r)(n),o=Ia(t);if(r){const s=xa(n,i,r);return await Eo(i,[mr],o,s)}const a=await i.arrayBuffer();return await mr.parse(a,o)}function ot(e={}){if(e.core?.baseUrl)return e;const t=e.baseUrl;return t?{...e,core:{...e.core,baseUrl:t}}:e}function va(e,t={},r){const n=ar(e);if(Ca(e))return n;const i=Sa(t,r);if(!i){if(n!==e||e.startsWith("@"))return n;throw new Error(`Unable to resolve relative image URL ${e} without a base URL`)}return ar(Ra(i,e))}function Sa(e,t){return t?.baseUrl?t.baseUrl:e.baseUrl?at(e.baseUrl):e.core?.baseUrl?_a(e.core.baseUrl):null}function at(e){return e.endsWith("/")?e.slice(0,-1):e}function _a(e){return at(sr(e))}function Ra(e,t){if(Ta(e))return new URL(t,`${at(e)}/`).toString();const r=Vo(e.startsWith("/")?e:`/${e}`,t);return e.startsWith("/")?r:r.slice(1)}function Ta(e){return e.startsWith("http:")||e.startsWith("https:")||e.startsWith("file:")||e.startsWith("blob:")}function Ma(e,t){const r=e.fetch??e.core?.fetch;return t?.fetch?t.fetch:typeof r=="function"?r:r&&typeof r=="object"?n=>fetch(n,r):fetch}function Ia(e){const t=e.core,r={...e};if(delete r.baseUrl,!t?.baseUrl)return r;const n={...t};return delete n.baseUrl,{...r,core:n}}function xa(e,t,r){const n=t.url||e,[i,o=""]=n.split("?");return{...r,url:n,response:t,filename:Fo(i),baseUrl:sr(i),queryString:o}}function Ca(e){return e.startsWith("data:")||e.startsWith("blob:")||e.startsWith("file:")||e.startsWith("http:")||e.startsWith("https:")||e.startsWith("/")}function st(e,t,r){return typeof e=="function"?e({...t,...r}):e}async function ct(e,t={}){return await ba(await Aa(e,t),ot(t))}async function Aa(e,t,r={}){const n=t&&t.image&&t.image.mipLevels||0;return n!==0?await ya(e,n,t,r):st(e,t,r)}async function ya(e,t,r,n){const i=[],o=ot(r);if(t==="auto"){const a=st(e,r,{...n,lod:0}),{width:s,height:c}=zo(await dr(a,o));t=Na({width:s,height:c}),i.push(a)}oe(t>0);for(let a=i.length;a<t;++a){const s=st(e,r,{...n,lod:a});i.push(s)}return i}function Na(e){return 1+Math.floor(Math.log2(Math.max(e.width,e.height)))}var Ea=1179937895,La=1313821514,Ua=5130562,X=!0;function hr(e,t,r=0,n={}){const{magic:i=Ea,version:o=2,json:a={},binary:s}=e,c=r;t&&(t.setUint32(r+0,i,X),t.setUint32(r+4,o,X),t.setUint32(r+8,0,X));const l=r+8;r+=12;const p=r;t&&(t.setUint32(r+0,0,X),t.setUint32(r+4,La,X)),r+=8;const m=JSON.stringify(a);if(r=Po(t,r,m,4),t){const f=r-p-8;t.setUint32(p+0,f,X)}if(s){const f=r;if(t&&(t.setUint32(r+0,0,X),t.setUint32(r+4,Ua,X)),r+=8,r=ir(t,r,s,4),t){const u=r-f-8;t.setUint32(f+0,u,X)}}if(t){const f=r-c;t.setUint32(l,f,X)}return r}var Pa={name:"GLB",id:"glb",module:"gltf",version:ua,extensions:["glb"],mimeTypes:["model/gltf-binary"],binary:!0,options:{glb:{}},encode:async(e,t={})=>gr(e,t),encodeSync:gr};function gr(e,t){const{byteOffset:r=0}=t??{},n=hr(e,null,r,t),i=new ArrayBuffer(n);return hr(e,new DataView(i),r,t),i}var br=34962,Oa=34963;function wa(e,t={}){return new Fa(e,t).write()}var Fa=class{scene;options;binary=new Va;bufferViews=[];accessors=[];constructor(e,t){this.scene=e,this.options=t}write(){const e={asset:{version:"2.0",generator:this.scene.generator||"@luma.gl/gltf"},scene:this.scene.scene??0};this.scene.nodes?.length&&(e.nodes=this.scene.nodes.map(n=>this.writeNode(n))),e.scenes=this.scene.scenes?.length?this.scene.scenes.map(n=>({...n,nodes:[...n.nodes]})):[{...this.scene.name?{name:this.scene.name}:{},nodes:this.collectRootNodes()}],this.scene.meshes?.length&&(e.meshes=this.scene.meshes.map(n=>this.writeMesh(n))),this.scene.materials?.length&&(e.materials=this.scene.materials.map(n=>({...n}))),this.scene.textures?.length&&(e.textures=this.scene.textures.map(n=>({...n}))),this.scene.images?.length&&(e.images=this.scene.images.map(n=>this.writeImage(n))),this.scene.samplers?.length&&(e.samplers=this.scene.samplers.map(n=>({...n}))),this.scene.cameras?.length&&(e.cameras=this.scene.cameras.map(n=>({...n}))),this.scene.skins?.length&&(e.skins=this.scene.skins.map(n=>this.writeSkin(n))),this.scene.animations?.length&&(e.animations=this.scene.animations.map(n=>this.writeAnimation(n))),this.scene.extensions&&(e.extensions={...this.scene.extensions}),this.scene.extras!==void 0&&(e.extras=this.scene.extras),this.bufferViews.length&&(e.bufferViews=this.bufferViews),this.accessors.length&&(e.accessors=this.accessors);const t=this.binary.finish();t.byteLength>0&&(e.buffers=[{byteLength:t.byteLength,...this.options.binary?{}:{uri:`data:application/octet-stream;base64,${Tr(t)}`}}]);const r=new Set(this.scene.extensionsUsed||[]);return Rr(e,r),r.size>0&&(e.extensionsUsed=[...r]),this.scene.extensionsRequired?.length&&(e.extensionsRequired=[...this.scene.extensionsRequired]),this.options.binary?Pa.encodeSync({json:e,...t.byteLength>0?{binary:t}:{}},{}):JSON.stringify(e,null,this.options.pretty===!1?void 0:2)}collectRootNodes(){const e=new Set;for(const t of this.scene.nodes||[])for(const r of t.children||[])e.add(r);return(this.scene.nodes||[]).flatMap((t,r)=>e.has(r)?[]:[r])}writeNode(e){const{instances:t,...r}=e,n={...r};if(e.children&&(n.children=[...e.children]),e.weights&&(n.weights=[...e.weights]),t&&Object.keys(t).length>0){const i={};for(const[o,a]of Object.entries(t))i[o]=this.writeAccessor(a);n.extensions={...e.extensions,EXT_mesh_gpu_instancing:{attributes:i}}}return n}writeMesh(e){return{...e.name?{name:e.name}:{},primitives:e.primitives.map(t=>this.writePrimitive(t)),...e.weights?{weights:[...e.weights]}:{},...e.extensions?{extensions:{...e.extensions}}:{},...e.extras!==void 0?{extras:e.extras}:{}}}writePrimitive(e){const t={};for(const[n,i]of Object.entries(e.attributes))t[n]=this.writeAccessor(i,{target:br,includeBounds:n==="POSITION"});const r={attributes:t};return e.indices&&(r.indices=this.writeAccessor(e.indices,{target:Oa})),e.material!==void 0&&(r.material=e.material),e.mode!==void 0&&(r.mode=e.mode),e.targets?.length&&(r.targets=e.targets.map(n=>Object.fromEntries(Object.entries(n).map(([i,o])=>[i,this.writeAccessor(o,{target:br,includeBounds:i==="POSITION"})])))),e.extensions&&(r.extensions={...e.extensions}),e.extras!==void 0&&(r.extras=e.extras),r}writeSkin(e){const{inverseBindMatrices:t,joints:r,...n}=e;return{...n,joints:[...r],...t?{inverseBindMatrices:this.writeAccessor(t)}:{}}}writeAnimation(e){return{...e.name?{name:e.name}:{},samplers:e.samplers.map(t=>({input:this.writeAccessor(t.input,{includeBounds:!0}),output:this.writeAccessor(t.output),...t.interpolation?{interpolation:t.interpolation}:{}})),channels:e.channels.map(t=>({sampler:t.sampler,target:t.target.path==="pointer"?{path:"pointer",extensions:{KHR_animation_pointer:{pointer:t.target.pointer}}}:{...t.target}})),...e.extensions?{extensions:{...e.extensions}}:{},...e.extras!==void 0?{extras:e.extras}:{}}}writeImage(e){const{data:t,...r}=e;if(!t)return{...r};const n=e.mimeType||"image/png";if(!this.options.binary)return{...r,uri:`data:${n};base64,${Tr(t)}`};const i=this.writeBufferView(t);return{...r,bufferView:i,mimeType:n}}writeAccessor(e,t={}){const r=vr(e.data),n=new Uint8Array(r.buffer,r.byteOffset,r.byteLength),i={bufferView:this.writeBufferView(n,t.target),componentType:Sr(r),count:r.length/e.size,type:Da(e.size),...e.normalized?{normalized:!0}:{}};if(e.min?i.min=[...e.min]:t.includeBounds&&(i.min=_r(r,e.size,Math.min)),e.max?i.max=[...e.max]:t.includeBounds&&(i.max=_r(r,e.size,Math.max)),e.sparse){const o=e.sparse.indices,a=vr(e.sparse.values);i.sparse={count:o.length,indices:{bufferView:this.writeBufferView(new Uint8Array(o.buffer,o.byteOffset,o.byteLength)),componentType:Sr(o)},values:{bufferView:this.writeBufferView(new Uint8Array(a.buffer,a.byteOffset,a.byteLength))}}}return this.accessors.push(i),this.accessors.length-1}writeBufferView(e,t){const r=this.binary.append(e);return this.bufferViews.push({buffer:0,byteOffset:r,byteLength:e.byteLength,...t?{target:t}:{}}),this.bufferViews.length-1}},Va=class{chunks=[];byteLength=0;append(e){const t=(4-this.byteLength%4)%4;t>0&&(this.chunks.push(new Uint8Array(t)),this.byteLength+=t);const r=this.byteLength;return this.chunks.push(e),this.byteLength+=e.byteLength,r}finish(){const e=(4-this.byteLength%4)%4,t=new Uint8Array(this.byteLength+e);let r=0;for(const n of this.chunks)t.set(n,r),r+=n.byteLength;return t}};function vr(e){return Array.isArray(e)?new Float32Array(e):e}function Sr(e){return e instanceof Int8Array?5120:e instanceof Uint8Array?5121:e instanceof Int16Array?5122:e instanceof Uint16Array?5123:e instanceof Uint32Array?5125:5126}function Da(e){return e===1?"SCALAR":e===9?"MAT3":e===16?"MAT4":`VEC${e}`}function _r(e,t,r){const n=Array.from(e.subarray(0,t));for(let i=t;i<e.length;i+=t)for(let o=0;o<t;o++)n[o]=r(n[o],e[i+o]);return n}function Rr(e,t){if(!(!e||typeof e!="object"))for(const[r,n]of Object.entries(e)){if(r==="extensions"&&n&&typeof n=="object")for(const i of Object.keys(n))t.add(i);Rr(n,t)}}function Tr(e){let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}function Ba(e,t){const r=t.specularMipLevels??1;return{brdfLutTexture:new Ne(e,{id:"brdfLUT",sampler:{addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",minFilter:"linear",magFilter:"linear"},data:ct(lt(t.brdfLutUrl))}),diffuseEnvSampler:Mr(e,{id:"DiffuseEnvSampler",getTextureForFace:n=>ct(lt(t.getTexUrl("diffuse",Ie.indexOf(n),0))),sampler:{addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",minFilter:"linear",magFilter:"linear"}}),specularEnvSampler:Mr(e,{id:"SpecularEnvSampler",getTextureForFace:n=>{const i=[],o=Ie.indexOf(n);for(let a=0;a<r;a++)i.push(ct(lt(t.getTexUrl("specular",o,a))));return Promise.all(i)},sampler:{addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",minFilter:"linear",magFilter:"linear"}})}}var Ie=["+X","-X","+Y","-Y","+Z","-Z"];function lt(e){const t=globalThis.document?.baseURI??globalThis.location?.href;return t?new URL(e,t).toString():e}function Mr(e,{id:t,getTextureForFace:r,sampler:n}){const i=Promise.all(Ie.map(o=>r(o))).then(o=>{const a={};return Ie.forEach((s,c)=>{a[s]=o[c]}),a});return new Ne(e,{id:t,dimension:"cube",mipmaps:!1,sampler:n,data:i})}export{De as A,yt as C,At as D,He as E,ue as M,Ge as O,Lt as S,ve as T,Bt as _,Co as a,Ke as b,Jt as c,Gt as d,qe as f,$e as g,kt as h,Ye as i,Ct as j,ke as k,qt as l,Ht as m,wa as n,Qt as o,Qi as p,tr as r,Me as s,Ba as t,Kt as u,Dt as v,Qn as w,Pt as x,je as y};
