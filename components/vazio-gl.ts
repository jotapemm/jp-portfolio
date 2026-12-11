/**
 * O motor do Vazio: um canvas WebGL atrás da página inteira.
 *
 * Três passes por quadro:
 *  1. ESPAÇO (resolução reduzida): o buraco negro. Cada pixel lança um raio
 *     que curva perto do horizonte (geodésica de Schwarzschild, Rs = 1),
 *     cruza o disco de acreção e, se escapar, pega o céu estrelado.
 *  2. TELA (resolução cheia): o vazio, a hachura de gravura, o X rasgado
 *     e a mancha de tinta branca, compostos por cima do espaço.
 *  3. POEIRA: pontos que sobem devagar, nunca encostam no ponteiro
 *     (o Infinito) e são puxados pro centro quando o domínio abre. Durante o
 *     selo viram brasa, como no corte do anime; quando o X abre, apagam.
 */

export type Quadro = {
  tempo: number;
  /** ponteiro em px CSS; ativo de 0 a 1 */
  ponteiro: { x: number; y: number; ativo: number };
  poeira: number;
  puxao: number;
  hachura: number;
  dissolve: number;
  xComp: number;
  xLarg: number;
  xGiro: number;
  tinta: number;
  recua: number;
  restos: number;
  espacoTotal: number;
  queda: number;
  horizonte: number;
  /** 0: só o céu (o que se vê por dentro do X); 1: o disco do buraco negro também */
  disco: number;
  /** 0: poeira branca; 1: brasas e o calor delas no fundo */
  brasa: number;
};

export type Motor = {
  desenhar(q: Quadro, dt: number): void;
  redimensionar(): void;
  destruir(): void;
};

const RUIDO = /* glsl */ `
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash13(vec3 p3){ p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
vec3 hash33(vec3 p3){ p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yxx) * p3.zyx); }
float vruido2(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}
float vruido3(vec3 p){
  vec3 i = floor(p); vec3 f = fract(p); vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash13(i), hash13(i + vec3(1.0, 0.0, 0.0)), u.x), mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), u.x), u.y),
    mix(mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), u.x), mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), u.x), u.y),
    u.z);
}
float fbm2(vec2 p){ float a = 0.5; float s = 0.0; for (int i = 0; i < 4; i++){ s += a * vruido2(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return s / 0.9375; }
float fbm3(vec3 p){ float a = 0.5; float s = 0.0; for (int i = 0; i < 4; i++){ s += a * vruido3(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s / 0.9375; }
`;

const VS_TELA = /* glsl */ `
attribute vec2 aPos;
varying vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const fsEspaco = (passos: number) => /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uTempo;
uniform float uQueda;
uniform float uDisco;
varying vec2 vUv;
${RUIDO}

// o disco é desenhado em tinta branca, do cinza ao branco do nanquim, sem cor própria:
// o azul do site é só dos Seis Olhos
vec3 paletaDisco(float t){
  vec3 a = vec3(0.10, 0.10, 0.11);
  vec3 b = vec3(0.55, 0.56, 0.58);
  vec3 d = vec3(0.933, 0.941, 0.961);
  vec3 col = mix(a, b, smoothstep(0.02, 0.40, t));
  return mix(col, d, smoothstep(0.40, 1.0, t));
}

vec3 ceu(vec3 d){
  vec3 nb = normalize(vec3(0.32, 1.0, -0.42));
  float lat = dot(d, nb);
  float banda = exp(-lat * lat / 0.03);
  float n1 = fbm3(d * 2.4 + vec3(0.0, 0.0, uTempo * 0.003));
  float n2 = fbm3(d * 6.0 + 11.0);
  // a base já é o vazio (#05050a depois do tom); a faixa da galáxia é cinza, sem nebulosa colorida
  vec3 col = vec3(0.0172, 0.0172, 0.0346);
  col += vec3(0.024, 0.024, 0.027) * banda * (0.35 + 1.3 * n1);
  col += vec3(0.010, 0.010, 0.012) * n1 * n1 * n1;
  col *= 1.0 - 0.6 * smoothstep(0.5, 0.68, n2) * banda;
  for (int l = 0; l < 2; l++){
    float fl = float(l);
    float esc = 64.0 * pow(1.9, fl);
    vec3 q = d * esc;
    vec3 id = floor(q);
    vec3 f = fract(q) - 0.5;
    float h = hash13(id + fl * 31.7);
    float lim = 0.84 - 0.1 * banda;
    if (h > lim){
      vec3 o = (hash33(id + fl * 7.3) - 0.5) * 0.5;
      float br = (h - lim) / (1.0 - lim);
      float tam = 0.10 + 0.14 * br;
      float s = smoothstep(tam, 0.0, length(f - o));
      float temp = hash13(id * 1.7 + 4.0);
      vec3 tom = mix(vec3(0.86, 0.88, 0.94), vec3(1.0, 0.97, 0.92), temp);
      float cint = 0.78 + 0.22 * sin(uTempo * (0.8 + 2.5 * temp) + h * 40.0);
      col += tom * s * (0.3 + 3.2 * br * br) * cint;
    }
  }
  return col;
}

float texturaDisco(float a, float r, float t){
  float ang = a + t * pow(r, -1.5) * 0.9;
  // fino no raio e longo no ângulo: a textura vira risco, como numa gravura
  return fbm3(vec3(cos(ang) * 1.3, sin(ang) * 1.3, r * 5.5));
}

vec4 disco(vec3 hit, float r, vec3 v){
  float a = atan(hit.z, hit.x);
  float per = 240.0;
  float t1 = mod(uTempo, per);
  float t2 = mod(uTempo + per * 0.5, per);
  float w1 = 1.0 - abs(2.0 * t1 / per - 1.0);
  float n = texturaDisco(a, r, t1) * w1 + texturaDisco(a, r, t2) * (1.0 - w1);
  // riscos nítidos com vazio entre eles: sem o brilho de fundo, o disco não vira halo
  n = smoothstep(0.42, 0.68, n);
  float I = pow(3.0 / r, 2.0) * smoothstep(2.55, 3.3, r) * (1.0 - smoothstep(9.0, 13.5, r));
  float b = min(sqrt(0.5 / max(r - 1.0, 0.05)), 0.7);
  float gam = 1.0 / sqrt(1.0 - b * b);
  vec3 vd = normalize(vec3(-hit.z, 0.0, hit.x));
  float cosT = dot(vd, -normalize(v));
  float D = 1.0 / (gam * (1.0 - b * cosT));
  float g = sqrt(max(1.0 - 1.0 / r, 0.0));
  float realce = clamp(pow(D * g, 3.0), 0.05, 5.0);
  float temp = clamp(I * 0.9 * D * g + 0.12, 0.0, 1.5);
  vec3 c = paletaDisco(temp) * I * realce * (0.06 + 1.5 * n) * 1.5;
  float alfa = clamp(I * (0.12 + 0.9 * n) * 1.4, 0.0, 0.95);
  return vec4(c, alfa);
}

void main(){
  vec2 frag = gl_FragCoord.xy;
  float sz = min(uRes.x, uRes.y);
  vec2 uv = (frag - 0.5 * uRes) / sz;
  float dist = 24.0 * pow(1.32 / 24.0, uQueda);
  float incl = mix(0.15, 0.07, uQueda);
  float az = 0.6 + uTempo * 0.012 + uQueda * 1.1;
  vec3 cam = dist * vec3(cos(incl) * sin(az), sin(incl), -cos(incl) * cos(az));
  vec3 fw = normalize(-cam);
  vec3 rt = normalize(cross(vec3(0.0, 1.0, 0.0), fw));
  vec3 up = cross(fw, rt);
  float rl = -0.2;
  vec3 r2 = rt * cos(rl) + up * sin(rl);
  vec3 u2 = up * cos(rl) - rt * sin(rl);
  // olho de peixe que abre durante a queda: perto do horizonte a sombra cobre
  // mais de meio céu, e só um campo largo ainda mostra o anel de estrelas em volta
  float campo = mix(0.78, 2.5, smoothstep(0.2, 1.0, uQueda));
  float lu = length(uv);
  float ang = lu * campo;
  vec2 du = uv / max(lu, 1e-5);
  vec3 v = normalize(fw * cos(ang) + (du.x * r2 + du.y * u2) * sin(ang));
  vec3 p = cam;
  vec3 hv = cross(p, v);
  float h2 = dot(hv, hv);
  vec3 col = vec3(0.0);
  float alfa = 0.0;
  bool preso = false;
  for (int i = 0; i < ${passos}; i++){
    float rr = dot(p, p);
    float r = sqrt(rr);
    if (r < 1.0){ preso = true; break; }
    if (r > 40.0 && dot(p, v) > 0.0) break;
    float dt = clamp(0.11 * (r - 0.85), 0.012, 2.2);
    v += -1.5 * h2 * p / (rr * rr * r) * dt;
    vec3 np = p + v * dt;
    if (p.y * np.y < 0.0){
      vec3 hit = p + (np - p) * (p.y / (p.y - np.y));
      float hr = length(hit.xz);
      if (hr > 2.5 && hr < 14.0 && uDisco > 0.001){
        vec4 dc = disco(hit, hr, v) * uDisco;
        col += (1.0 - alfa) * dc.rgb;
        alfa += (1.0 - alfa) * dc.a;
        if (alfa > 0.97) break;
      }
    }
    p = np;
  }
  if (!preso && alfa < 0.97) col += (1.0 - alfa) * ceu(normalize(v));
  col = 1.0 - exp(-col * 1.15);
  gl_FragColor = vec4(col, 1.0);
}
`;

const FS_TELA = /* glsl */ `
precision highp float;
uniform sampler2D uEspaco;
uniform vec2 uRes;
uniform float uTempo;
uniform float uPx;
uniform float uHachura;
uniform float uDissolve;
uniform float uXComp;
uniform float uXLarg;
uniform float uXGiro;
uniform float uEspacoTotal;
uniform float uTinta;
uniform float uRecua;
uniform float uRestos;
uniform float uHorizonte;
uniform float uUsaEspaco;
uniform float uBrasa;
varying vec2 vUv;
${RUIDO}

const vec3 VAZIO = vec3(0.020, 0.020, 0.039);
const vec3 TINTA = vec3(0.933, 0.941, 0.961);

float hachura(vec2 frag, vec2 p){
  float periodo = 5.0 * uPx;
  float x = frag.x + (vruido2(vec2(frag.y * 0.004 / uPx, 3.0)) - 0.5) * 6.0 * uPx;
  float fase = fract(x / periodo);
  float dens = fbm2(p * 1.6 + vec2(0.0, uTempo * 0.01));
  float borda = smoothstep(0.25, 0.95, length(p * vec2(0.8, 1.0)));
  float esp = clamp((dens - 0.35) * 1.4, 0.0, 1.0) * mix(0.2, 1.0, borda);
  float meia = esp * 0.5;
  float aa = 1.0 / periodo;
  float linha = smoothstep(meia + aa, meia - aa, abs(fase - 0.5)) * step(0.02, esp);
  linha *= smoothstep(0.25, 0.45, vruido2(vec2(floor(x / periodo) * 3.1, frag.y * 0.03 / uPx)));
  float grao = vruido2(frag * 0.15 / uPx);
  linha *= step(uDissolve * 1.05, grao);
  return linha;
}

float faixa(vec2 q, float ang, float larg, float comp, float semente, out float borda){
  vec2 dir = vec2(cos(ang), sin(ang));
  vec2 nor = vec2(-dir.y, dir.x);
  float ao = dot(q, dir);
  float tr = dot(q, nor);
  // cada borda rasga do seu jeito: ondas longas e irregulares, com dentes finos por cima.
  // com a mesma semente dos dois lados a faixa só "pulsa" e parece uma fita ondulada.
  float lado = semente + step(0.0, tr) * 13.7;
  float rasgo = (fbm2(vec2(ao * 2.6 + lado, lado * 1.3)) - 0.5) * 1.1
              + (vruido2(vec2(ao * 47.0, lado * 3.0)) - 0.5) * 0.22;
  float t = clamp(abs(ao) / max(comp, 0.0001), 0.0, 1.0);
  float base = larg * (1.0 - 0.8 * t * t);
  // o rasgo é proporcional enquanto a faixa é fina, e para de crescer quando ela alarga
  float w = base + rasgo * min(base, 0.024);
  float px = 1.5 / min(uRes.x, uRes.y);
  float ponta = smoothstep(comp, comp * 0.9, abs(ao));
  float dentro = smoothstep(w + px, w - px, abs(tr)) * ponta;
  float wr = w + 0.0022 + 0.0035 * larg / (larg + 0.05);
  borda = max(smoothstep(wr + px, wr - px, abs(tr)) * ponta - dentro, 0.0);
  return dentro;
}

/*
 * Uma mancha de nanquim, opaca:
 * - a borda é torcida em espaço cartesiano, em duas escalas (gargalos e borda roída),
 *   e solta dedos estreitos;
 * - gotas em lágrima são jogadas para fora, uma ou duas por setor do ângulo, com a cauda
 *   apontando de volta para a mancha e tamanhos em lei de potência (muitas pequenas,
 *   poucas grandes); as que caem perto da borda se fundem a ela;
 * - um spray fino de pontinhos fecha a borda.
 */
float mancha(vec2 q, float k, float semente){
  float px = 1.5 / min(uRes.x, uRes.y);
  vec2 t1 = vec2(fbm2(q * 1.7 + semente), fbm2(q * 1.7 + semente + 4.3)) - 0.5;
  vec2 t2 = vec2(vruido2(q * 11.0 + semente * 2.0), vruido2(q * 11.0 + semente * 2.0 + 7.1)) - 0.5;
  vec2 qw = q + t1 * 0.3 * k + t2 * 0.05 * k;
  float r = length(qw);
  vec2 dw = qw / max(r, 1e-5);
  float lob = fbm2(dw * 1.4 + semente);
  float dedo = pow(vruido2(dw * 8.0 + semente * 3.0), 7.0);
  float raio = k * (0.48 + 0.9 * lob) * (1.0 + 0.9 * dedo);
  float m = smoothstep(raio + px, raio - px, r);

  float au = atan(q.y, q.x);
  const float SETORES = 36.0;
  float largS = 6.2831853 / SETORES;
  float ia = floor((au + 3.14159265) / largS);
  float gotas = 0.0;
  for (int j = -1; j <= 1; j++){
    float i = mod(ia + float(j) + SETORES, SETORES);
    for (int c = 0; c < 2; c++){
      vec2 sd = vec2(i * 1.731 + float(c) * 17.3, semente * 3.7);
      if (hash12(sd) < 0.4) continue;
      float th = -3.14159265 + (i + 0.15 + 0.7 * hash12(sd + 2.0)) * largS;
      vec2 dir = vec2(cos(th), sin(th));
      float lev = hash12(sd + 3.0);
      float dist = k * (0.48 + 0.9 * vruido2(dir * 1.4 + semente)) * (1.0 + 0.85 * lev * lev);
      float tam = k * (0.010 + 0.075 * pow(hash12(sd + 4.0), 3.0)) * (1.0 - 0.55 * lev);
      vec2 d = q - dir * dist;
      float u = dot(d, dir);
      float v = dot(d, vec2(-dir.y, dir.x));
      float cauda = 1.0 + 2.5 * hash12(sd + 5.0);
      float uu = u < 0.0 ? u / cauda : u;
      float afina = 1.0 + 1.2 * max(-u, 0.0) / max(tam * cauda, 1e-4);
      gotas = max(gotas, smoothstep(tam + px, tam - px, length(vec2(uu, v * afina))));
    }
  }

  vec2 gs = q * 90.0;
  vec2 ic = floor(gs);
  vec2 os = (vec2(hash12(ic + 3.1), hash12(ic + 8.9)) - 0.5) * 0.5;
  float fora = (r - raio) / max(k, 1e-3);
  // colado na borda e sumindo rápido: espalhado, o spray vira céu estrelado
  float prob = fora > 0.0 ? 0.18 * exp(-fora * 16.0) : 0.0;
  float tamS = 0.14 + 0.2 * hash12(ic + 5.5);
  float aaS = px * 90.0;
  float spray = step(1.0 - prob, hash12(ic + semente * 11.0))
              * smoothstep(tamS + aaS, tamS - aaS, length(fract(gs) - 0.5 - os));

  return max(m, max(gotas, spray));
}

void main(){
  vec2 frag = gl_FragCoord.xy;
  float s = min(uRes.x, uRes.y);
  vec2 p = (frag - 0.5 * uRes) / s;
  vec3 col = VAZIO + vec3(0.005, 0.005, 0.008) * (1.0 - smoothstep(0.0, 1.2, length(p)));
  // a cortina de riscas verticais vem do vídeo de referência (a cortina vermelha, 0:06–0:08),
  // redesenhada em tinta branca; fraca o bastante para a poeira ler como partícula, não chuva
  if (uHachura > 0.001) col += TINTA * hachura(frag, p) * 0.065 * uHachura;
  // o calor das brasas por trás da mão, que entra pela esquerda e por baixo
  if (uBrasa > 0.001){
    vec2 c = p - vec2(-0.1, -0.24);
    col += vec3(0.11, 0.032, 0.012) * uBrasa * exp(-dot(c, c * vec2(1.0, 1.6)) * 2.6);
  }

  float m = uEspacoTotal;
  float aro = 0.0;
  if (uXComp > 0.0001 && uEspacoTotal < 0.999){
    float b1; float b2;
    float m1 = faixa(p, uXGiro + 0.62, uXLarg, uXComp, 1.0, b1);
    float m2 = faixa(p, uXGiro - 0.62, uXLarg, uXComp, 4.0, b2);
    m = max(m, max(m1, m2));
    aro = max(b1, b2) * (1.0 - uEspacoTotal);
  }
  if (m > 0.0 && uUsaEspaco > 0.5) col = mix(col, texture2D(uEspaco, vUv).rgb, m);
  col = mix(col, TINTA, clamp(aro, 0.0, 1.0) * 0.92);

  if (uTinta > 0.0001 && uRestos > 0.0001){
    float w = mancha(p, uTinta * 1.9, 2.0);
    if (uRecua > 0.0001) w *= 1.0 - mancha(p * 1.15 + vec2(0.03, -0.02), uRecua * 2.1, 7.0);
    float grao = vruido2(frag * 0.7 / uPx);
    col = mix(col, TINTA * (0.96 + 0.04 * grao), w * uRestos);
  }
  col *= 1.0 - uHorizonte;
  col += (hash12(frag + fract(uTempo * 7.13) * vec2(91.7, 37.3)) - 0.5) * 0.022;
  gl_FragColor = vec4(col, 1.0);
}
`;

const VS_POEIRA = /* glsl */ `
attribute vec4 aSemente;
uniform vec2 uRes;
uniform float uTempo;
uniform vec3 uPonteiro;
uniform float uPuxao;
uniform float uVis;
uniform float uPx;
uniform float uBrasa;
varying float vAlfa;
varying float vTom;
// o fragmento é mediump: uniforme compartilhado exige a mesma precisão, então a brasa desce como varying
varying float vBrasa;
void main(){
  float z = mix(0.2, 1.0, aSemente.z);
  vec2 area = uRes * 1.2;
  vec2 base = aSemente.xy * area - 0.1 * uRes;
  float vel = (6.0 + 22.0 * z) * uPx;
  vec2 deriva = vec2(sin(uTempo * 0.13 * (0.5 + aSemente.w) + aSemente.w * 40.0) * 24.0 * uPx * z, -uTempo * vel);
  vec2 pos = mod(base + deriva + 0.1 * uRes, area) - 0.1 * uRes;
  if (uPonteiro.z > 0.001){
    vec2 d = pos - uPonteiro.xy;
    float R = 115.0 * uPx * uPonteiro.z;
    float x = length(d) / R;
    if (x < 1.6){
      float k = 1.0 - x / 1.6;
      pos = uPonteiro.xy + normalize(d + vec2(0.001, 0.0)) * (x + 0.62 * k * k) * R;
    }
  }
  if (uPuxao > 0.0){
    vec2 c = 0.5 * uRes;
    vec2 rel = pos - c;
    float rn = length(rel) / length(c);
    float ang = uPuxao * uPuxao * (1.4 + 2.4 * z) * (1.2 - min(rn, 1.2));
    float ca = cos(ang); float sa = sin(ang);
    rel = vec2(ca * rel.x - sa * rel.y, sa * rel.x + ca * rel.y);
    rel *= 1.0 - uPuxao * (0.55 + 0.4 * z);
    pos = c + rel;
  }
  vec2 clip = pos / uRes * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  float grande = step(0.985, aSemente.w);
  gl_PointSize = (1.2 + 2.4 * z * z + grande * 2.6) * uPx * (1.0 + 0.45 * uBrasa);
  // brasa pisca mais rápido e mais fundo que poeira
  float pisca = 0.7 + 0.3 * sin(uTempo * (0.7 + aSemente.w * 1.6 + uBrasa * 2.4) + aSemente.x * 50.0);
  pisca *= 1.0 - uBrasa * 0.35 * step(0.6, fract(aSemente.y * 13.7 + uTempo * 0.21));
  vAlfa = uVis * (0.18 + 0.62 * z) * pisca * (1.0 + 0.5 * uBrasa);
  vTom = fract(aSemente.x * 7.31 + aSemente.y * 3.17);
  vBrasa = uBrasa;
}
`;

const FS_POEIRA = /* glsl */ `
precision mediump float;
varying float vAlfa;
varying float vTom;
varying float vBrasa;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.1, d) * vAlfa;
  vec3 brasa = mix(vec3(1.0, 0.3, 0.09), vec3(1.0, 0.64, 0.28), vTom);
  vec3 cor = mix(vec3(0.93, 0.94, 0.96), brasa, vBrasa);
  // o miolo quente da brasa
  vec3 miolo = vec3(1.0, 0.86, 0.62) * smoothstep(0.2, 0.0, d) * vAlfa * vBrasa * 0.7;
  gl_FragColor = vec4(cor * a + miolo, a);
}
`;

function compilar(gl: WebGLRenderingContext, tipo: number, fonte: string) {
  const s = gl.createShader(tipo);
  if (!s) return null;
  gl.shaderSource(s, fonte);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn("[vazio] shader:", gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function programa(gl: WebGLRenderingContext, vs: string, fs: string) {
  const v = compilar(gl, gl.VERTEX_SHADER, vs);
  const f = compilar(gl, gl.FRAGMENT_SHADER, fs);
  if (!v || !f) return null;
  const p = gl.createProgram();
  if (!p) return null;
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.warn("[vazio] programa:", gl.getProgramInfoLog(p));
    return null;
  }
  return p;
}

function uniformes(gl: WebGLRenderingContext, p: WebGLProgram, nomes: string[]) {
  const mapa: Record<string, WebGLUniformLocation | null> = {};
  for (const n of nomes) mapa[n] = gl.getUniformLocation(p, n);
  return mapa;
}

export function criarMotor(
  canvas: HTMLCanvasElement,
  opcoes: { leve: boolean; aoPerder: () => void },
): Motor | null {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    powerPreference: "high-performance",
  }) as WebGLRenderingContext | null;
  if (!gl) return null;

  const pEspaco = programa(gl, VS_TELA, fsEspaco(opcoes.leve ? 64 : 96));
  const pTela = programa(gl, VS_TELA, FS_TELA);
  const pPoeira = programa(gl, VS_POEIRA, FS_POEIRA);
  if (!pEspaco || !pTela || !pPoeira) return null;

  const uEsp = uniformes(gl, pEspaco, ["uRes", "uTempo", "uQueda", "uDisco"]);
  const uTel = uniformes(gl, pTela, [
    "uEspaco", "uRes", "uTempo", "uPx", "uHachura", "uDissolve", "uXComp", "uXLarg", "uXGiro",
    "uEspacoTotal", "uTinta", "uRecua", "uRestos", "uHorizonte", "uUsaEspaco", "uBrasa",
  ]);
  const uPoe = uniformes(gl, pPoeira, ["uRes", "uTempo", "uPonteiro", "uPuxao", "uVis", "uPx", "uBrasa"]);
  const aPosEsp = gl.getAttribLocation(pEspaco, "aPos");
  const aPosTel = gl.getAttribLocation(pTela, "aPos");
  const aSem = gl.getAttribLocation(pPoeira, "aSemente");

  const tri = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, tri);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

  const total = opcoes.leve ? 900 : 2200;
  const sementes = new Float32Array(total * 4);
  for (let i = 0; i < sementes.length; i++) sementes[i] = Math.random();
  const bufPoeira = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, bufPoeira);
  gl.bufferData(gl.ARRAY_BUFFER, sementes, gl.STATIC_DRAW);

  let tex: WebGLTexture | null = null;
  let fbo: WebGLFramebuffer | null = null;
  let fw = 0;
  let fh = 0;
  let qualidade = opcoes.leve ? 0.42 : 0.6;
  let px = 1;
  let perdido = false;

  const criarAlvo = (w: number, h: number) => {
    if (tex) gl.deleteTexture(tex);
    if (fbo) gl.deleteFramebuffer(fbo);
    tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    fw = w;
    fh = h;
  };

  const redimensionar = () => {
    px = Math.min(window.devicePixelRatio || 1, opcoes.leve ? 1.5 : 1.75);
    const cw = canvas.clientWidth || window.innerWidth;
    const ch = canvas.clientHeight || window.innerHeight;
    const w = Math.max(1, Math.round(cw * px));
    const h = Math.max(1, Math.round(ch * px));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const nw = Math.max(64, Math.round(cw * qualidade));
    const nh = Math.max(64, Math.round(ch * qualidade));
    if (nw !== fw || nh !== fh) criarAlvo(nw, nh);
  };

  const aoPerder = (e: Event) => {
    e.preventDefault();
    perdido = true;
    opcoes.aoPerder();
  };
  canvas.addEventListener("webglcontextlost", aoPerder);

  // ajuste de qualidade: se o espaço pesar, a resolução dele cai
  let acumulado = 0;
  let quadros = 0;

  const desenhar = (q: Quadro, dt: number) => {
    if (perdido) return;
    const usaEspaco = q.xComp > 0.0005 || q.espacoTotal > 0.0005 || q.tinta > 0.0005;

    gl.bindBuffer(gl.ARRAY_BUFFER, tri);
    if (usaEspaco && fbo) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.viewport(0, 0, fw, fh);
      gl.useProgram(pEspaco);
      gl.enableVertexAttribArray(aPosEsp);
      gl.vertexAttribPointer(aPosEsp, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(uEsp.uRes, fw, fh);
      gl.uniform1f(uEsp.uTempo, q.tempo);
      gl.uniform1f(uEsp.uQueda, q.queda);
      gl.uniform1f(uEsp.uDisco, q.disco);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.disableVertexAttribArray(aPosEsp);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(pTela);
    gl.enableVertexAttribArray(aPosTel);
    gl.vertexAttribPointer(aPosTel, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(uTel.uEspaco, 0);
    gl.uniform2f(uTel.uRes, canvas.width, canvas.height);
    gl.uniform1f(uTel.uTempo, q.tempo);
    gl.uniform1f(uTel.uPx, px);
    gl.uniform1f(uTel.uHachura, q.hachura);
    gl.uniform1f(uTel.uDissolve, q.dissolve);
    gl.uniform1f(uTel.uXComp, q.xComp);
    gl.uniform1f(uTel.uXLarg, q.xLarg);
    gl.uniform1f(uTel.uXGiro, q.xGiro);
    gl.uniform1f(uTel.uEspacoTotal, q.espacoTotal);
    gl.uniform1f(uTel.uTinta, q.tinta);
    gl.uniform1f(uTel.uRecua, q.recua);
    gl.uniform1f(uTel.uRestos, q.restos);
    gl.uniform1f(uTel.uHorizonte, q.horizonte);
    gl.uniform1f(uTel.uUsaEspaco, usaEspaco ? 1 : 0);
    gl.uniform1f(uTel.uBrasa, q.brasa);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disableVertexAttribArray(aPosTel);

    if (q.poeira > 0.002) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(pPoeira);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufPoeira);
      gl.enableVertexAttribArray(aSem);
      gl.vertexAttribPointer(aSem, 4, gl.FLOAT, false, 0, 0);
      gl.uniform2f(uPoe.uRes, canvas.width, canvas.height);
      gl.uniform1f(uPoe.uTempo, q.tempo);
      gl.uniform3f(uPoe.uPonteiro, q.ponteiro.x * px, q.ponteiro.y * px, q.ponteiro.ativo);
      gl.uniform1f(uPoe.uPuxao, q.puxao);
      gl.uniform1f(uPoe.uVis, q.poeira);
      gl.uniform1f(uPoe.uPx, px);
      gl.uniform1f(uPoe.uBrasa, q.brasa);
      gl.drawArrays(gl.POINTS, 0, total);
      gl.disableVertexAttribArray(aSem);
      gl.disable(gl.BLEND);
    }

    if (usaEspaco && dt > 0) {
      acumulado += dt;
      quadros += 1;
      if (quadros >= 45) {
        const media = acumulado / quadros;
        if (media > 0.026 && qualidade > 0.3) {
          qualidade = Math.max(0.3, qualidade * 0.85);
          redimensionar();
        }
        acumulado = 0;
        quadros = 0;
      }
    }
  };

  const destruir = () => {
    canvas.removeEventListener("webglcontextlost", aoPerder);
    if (tex) gl.deleteTexture(tex);
    if (fbo) gl.deleteFramebuffer(fbo);
    gl.deleteBuffer(tri);
    gl.deleteBuffer(bufPoeira);
    gl.deleteProgram(pEspaco);
    gl.deleteProgram(pTela);
    gl.deleteProgram(pPoeira);
  };

  redimensionar();
  return { desenhar, redimensionar, destruir };
}
