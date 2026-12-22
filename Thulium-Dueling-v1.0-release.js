/*
 * Thulium Dueling v1.1 - made by Thuliux
 * Dueling mod with similar functionality to Flintlock
 * Includes Legacy and current Revamp (3.7.2) Speedsters
 * Additionally contains an optimised speedster for Dueling, made by Thuliux to simulate Dueling before the FPS cap. 
 * SDC like arena zones which deal damage when you leave them (activatable). Three arenas sit side by side.
 */
 
// ========================
// EASY-TO-EDIT SETTINGS
// ========================
var max_gems = 720;
var infiniGemTickrate = 5;
var REGEN_GEMS = 500;         // crystals given by regen / on join (independent of max_gems)
 
var VERSION = "1.1";
var mapname = "Thulium Dueling v"+VERSION;
 
var MAX_STATS = 88888888;
var SETTLE_TICKS = 3;         // delay before re-applying values after a type change
var SPAWN_TP_TICKS = 10; 
var SPAWN_X = 0;              
var SPAWN_Y = 0;
 
// --- LEADERBOARD ---
var LB_ROW_PCT = 7;           // height of each row (and the header) as a percent of scoreboard panel's height
var LB_MAX_ROWS = 12;         // maximum number of players listed
var LB_HEADER_COLOR = "#8E44E8"; // violet-purple
var LB_MIN_GAMES_WEIGHT = 8;  // rounds played at which ranking stops being penalised
 
// --- UI ---
var UI_SCALE = 0.5;   
var UI_CENTER_X = 64;         // horizontal centre of the button row (larger = further right)
 
// --- ARENA ---
var ARENA_X = 0;              // origin: centre of arena 1
var ARENA_Y = 700;
var ARENA_RADIUS = 100;       // arena radius (same for every arena)
var ARENA_COUNT = 3;          // number of arenas
var ARENA_SPACING = 300;      // distance between arena centres along X (arena 2 = ARENA_X + ARENA_SPACING, ...)
 
var ARENA_DAMAGE_BASE = 12;            // base arena damage
var ARENA_DAMAGE_STEP = 15;            // scaled arena damage every ARENA_DAMAGE_DISTANCE away from border
var ARENA_DAMAGE_DISTANCE = 10;   
var ARENA_DAMAGE_INTERVAL_TICKS = 30;  // arena damage speed (less is faster)
var ARENA_TELEPORT_GRACE_TICKS = 60;   // arena teleport safe ticks
var ARENA_ENTER_DELAY_TICKS = 10;      // delay after entering arena
var ARENA_ENTER_TIMEOUT_TICKS = 120;   // give up on entering if the ship still isn't inside the ring after this long
var ARENA_CYCLE_GUARD_TICKS = 15;      // arena button presses within this many ticks continue from the last target (position can lag a teleport)
 
var TELEPORT_ON_SPECTATOR_RETURN = false;
 
var POPUP_TICKS = 5 * 60;     // arena popup duration
 
// ARENA
var ARENA_RING_TEXTURE_URL = "https://raw.githubusercontent.com/ThuliuxytGH/Thulium-Dueling/refs/heads/main/thulDuelRing.png";
var ARENA_PLANE_OBJ_URL = "https://starblast.data.neuronality.com/mods/objects/plane.obj";
var ARENA_PLANE_BASE_SIZE = 1;  // native width of the plane model in game units (adjust if the ring looks too big/small)
var ARENA_RING_Z = -5;          // depth of the ring (negative = behind ships)
 
// Centres of every arena, side by side starting at the origin.
var ARENAS = [];
(function () {
    for (var i = 0; i < ARENA_COUNT; i++) {
        ARENAS.push({ x: ARENA_X + i * ARENA_SPACING, y: ARENA_Y });
    }
})();
 
// TITLE CARD
var TITLE_CARD_URL = "https://raw.githubusercontent.com/ThuliuxytGH/Thulium-Dueling/refs/heads/main/thulDuelTitle.png";
var TITLE_CARD_X = 0;
var TITLE_CARD_Y = 0;
var TITLE_CARD_Z = -15;
var TITLE_CARD_WIDTH = 120;    
var TITLE_CARD_HEIGHT = 120;
var TITLE_CARD_MIRROR = true;   // flips title card (it rendered backwards bro idk)
 
// ========================
// SHIP CONFIGURATION
// ========================
var SHIP_REVAMP = 601;
var SHIP_LEGACY = 602;
var SHIP_THULIUM = 603;
var SHIP_SPECTATOR = 191;
 
let BAN_LIST = []; // don't touch these
let KILLBAN_LIST = [];
 
const ships = 
[
  Fly_101 = '{"name":"Fly","level":1,"model":1,"size":1.05,"specs":{"shield":{"capacity":[75,100],"reload":[2,3]},"generator":{"capacity":[40,60],"reload":[10,15]},"ship":{"mass":60,"speed":[125,145],"rotation":[110,130],"acceleration":[1000,1200]}},"bodies":{"main":{"section_segments":12,"offset":{"x":0,"y":0,"z":10},"position":{"x":[0,0,0,0,0,0,0,0,0,0],"y":[-65,-60,-50,-20,10,30,55,75,60],"z":[0,0,0,0,0,0,0,0,0]},"width":[0,8,10,30,25,30,18,15,0],"height":[0,6,8,12,20,20,18,15,0],"propeller":true,"texture":[4,63,10,1,1,1,12,17]},"cockpit":{"section_segments":12,"offset":{"x":0,"y":0,"z":20},"position":{"x":[0,0,0,0,0,0,0],"y":[-15,0,20,30,60],"z":[0,0,0,0,0]},"width":[0,13,17,10,5],"height":[0,18,25,18,5],"propeller":false,"texture":[7,9,9,4,4]},"cannon":{"section_segments":6,"offset":{"x":0,"y":-15,"z":-10},"position":{"x":[0,0,0,0,0,0],"y":[-40,-50,-20,0,20,30],"z":[0,0,0,0,0,20]},"width":[0,5,8,11,7,0],"height":[0,5,8,11,10,0],"angle":0,"laser":{"damage":[5,6],"rate":4,"type":1,"speed":[160,180],"number":1,"error":2.5},"propeller":false,"texture":[3,3,10,3]}},"wings":{"main":{"length":[60,20],"width":[100,50,40],"angle":[-10,10],"position":[0,20,10],"doubleside":true,"offset":{"x":0,"y":10,"z":5},"bump":{"position":30,"size":20},"texture":[11,63]}},"typespec":{"name":"Fly","level":1,"model":1,"code":101,"specs":{"shield":{"capacity":[75,100],"reload":[2,3]},"generator":{"capacity":[40,60],"reload":[10,15]},"ship":{"mass":60,"speed":[125,145],"rotation":[110,130],"acceleration":[1000,1200]}},"shape":[1.368,1.368,1.093,0.965,0.883,0.827,0.791,0.767,0.758,0.777,0.847,0.951,1.092,1.667,1.707,1.776,1.856,1.827,1.744,1.687,1.525,1.415,1.335,1.606,1.603,1.578,1.603,1.606,1.335,1.415,1.525,1.687,1.744,1.827,1.856,1.776,1.707,1.667,1.654,0.951,0.847,0.777,0.758,0.767,0.791,0.827,0.883,0.965,1.093,1.368],"lasers":[{"x":0,"y":-1.365,"z":-0.21,"angle":0,"damage":[5,6],"rate":4,"type":1,"speed":[160,180],"number":1,"spread":0,"error":2.5,"recoil":0}],"radius":1.856}}',
  
  Spectator_191 = '{"name":"Spectator","level":1.9,"model":1,"size":0.025,"zoom":2.45063709469745,"specs":{"shield":{"capacity":[1e-30,1e-30],"reload":[1000,1000]},"generator":{"capacity":[1e-30,1e-30],"reload":[1,1]},"ship":{"mass":1,"speed":[200,200],"rotation":[1000,1000],"acceleration":[1000,1000]}},"bodies":{"face":{"section_segments":100,"angle":0,"offset":{"x":0,"y":0,"z":0},"position":{"x":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"y":[-2,-2,2,2],"z":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},"width":[0,1,1,0],"height":[0,1,1,0],"vertical":true,"texture":[6]}},"typespec":{"name":"Spectator","level":1,"model":1,"code":101,"specs":{"shield":{"capacity":[1e-30,1e-30],"reload":[1000,1000]},"generator":{"capacity":[1e-30,1e-30],"reload":[1,1]},"ship":{"mass":1,"speed":[200,200],"rotation":[1000,1000],"acceleration":[1000,1000]}},"shape":[0,0,0,0,0,0,0,0,0,0],"lasers":[],"radius":200}}',
  
  Revamp_Speedster_601 = '{"name":"Revamp-Speedster","level":6,"model":1,"size":1.6,"specs":{"shield":{"capacity":[200,300],"reload":[6,8]},"generator":{"capacity":[80,140],"reload":[30,45]},"ship":{"mass":230,"speed":[90,121],"rotation":[60,90],"acceleration":[90,135]}},"bodies":{"main":{"section_segments":8,"offset":{"x":0,"y":0,"z":0},"position":{"x":[0,0,0,0,0,0],"y":[-100,-95,0,0,70,65],"z":[0,0,0,0,0,0]},"width":[0,10,40,20,20,0],"height":[0,5,30,30,15,0],"texture":[6,11,5,63,12],"propeller":true,"laser":{"damage":[38,84],"rate":1,"type":2,"speed":[175,230],"recoil":50,"number":1,"error":0}},"cockpit":{"section_segments":8,"offset":{"x":0,"y":-60,"z":15},"position":{"x":[0,0,0,0,0,0,0],"y":[-20,0,20,40,50],"z":[-7,-5,0,0,0]},"width":[0,10,10,10,0],"height":[0,10,15,12,0],"texture":[9]},"side_propulsors":{"section_segments":10,"offset":{"x":50,"y":25,"z":0},"position":{"x":[0,0,0,0,0,0,0,0,0,0],"y":[-20,-15,0,10,20,25,30,40,80,70],"z":[0,0,0,0,0,0,0,0,0,0]},"width":[0,15,20,20,20,15,15,20,10,0],"height":[0,15,20,20,20,15,15,20,10,0],"propeller":true,"texture":[4,4,2,2,5,63,5,4,12]},"cannons":{"section_segments":12,"offset":{"x":30,"y":40,"z":45},"position":{"x":[0,0,0,0,0,0,0],"y":[-50,-45,-20,0,20,30,40],"z":[0,0,0,0,0,0,0]},"width":[0,5,7,10,3,5,0],"height":[0,5,7,8,3,5,0],"angle":-10,"laser":{"damage":[8,12],"rate":2,"type":1,"speed":[100,130],"number":1,"angle":-10,"error":0},"propeller":false,"texture":[6,4,10,4,63,4]}},"wings":{"join":{"offset":{"x":0,"y":0,"z":10},"length":[40,0],"width":[10,20],"angle":[-1],"position":[0,30],"texture":[63],"bump":{"position":0,"size":25}},"winglets":{"offset":{"x":0,"y":-40,"z":10},"doubleside":true,"length":[45,10],"width":[5,20,30],"angle":[50,-10],"position":[90,80,50],"texture":[4],"bump":{"position":10,"size":30}}},"typespec":{"name":"Revamp-Speedster","level":6,"model":1,"code":601,"specs":{"shield":{"capacity":[200,300],"reload":[6,8]},"generator":{"capacity":[80,140],"reload":[30,45]},"ship":{"mass":230,"speed":[90,121],"rotation":[60,90],"acceleration":[90,135]}},"shape":[3.2,3.109,2.569,2.082,1.786,1.589,1.439,1.348,1.278,1.24,1.222,1.338,1.372,1.801,2.197,2.375,2.52,2.637,3.021,3.288,3.665,3.862,3.713,2.645,2.28,2.244,2.28,2.645,3.713,3.862,3.665,3.288,3.021,2.637,2.52,2.375,2.197,1.801,1.372,1.338,1.222,1.24,1.278,1.348,1.439,1.589,1.786,2.082,2.569,3.109],"lasers":[{"x":0,"y":-3.2,"z":0,"angle":0,"damage":[38,84],"rate":1,"type":2,"speed":[175,230],"number":1,"spread":0,"error":0,"recoil":50},{"x":1.238,"y":-0.296,"z":1.44,"angle":-10,"damage":[8,12],"rate":2,"type":1,"speed":[100,130],"number":1,"spread":-10,"error":0,"recoil":0},{"x":-1.238,"y":-0.296,"z":1.44,"angle":10,"damage":[8,12],"rate":2,"type":1,"speed":[100,130],"number":1,"spread":-10,"error":0,"recoil":0}],"radius":3.862}}',  
  Legacy_Speedster_602 = '{"name":"Legacy-Speedster","level":6,"model":2,"size":1.5,"specs":{"shield":{"capacity":[200,300],"reload":[6,8]},"generator":{"capacity":[80,140],"reload":[30,45]},"ship":{"mass":175,"speed":[90,115],"rotation":[60,80],"acceleration":[90,140]}},"bodies":{"main":{"section_segments":8,"offset":{"x":0,"y":0,"z":0},"position":{"x":[0,0,0,0,0,0],"y":[-100,-95,0,0,70,65],"z":[0,0,0,0,0,0]},"width":[0,10,40,20,20,0],"height":[0,5,30,30,15,0],"texture":[6,11,5,63,12],"propeller":true,"laser":{"damage":[38,84],"rate":1,"type":2,"speed":[175,230],"recoil":50,"number":1,"error":0}},"cockpit":{"section_segments":8,"offset":{"x":0,"y":-60,"z":15},"position":{"x":[0,0,0,0,0,0,0],"y":[-20,0,20,40,50],"z":[-7,-5,0,0,0]},"width":[0,13,13,10,0],"height":[0,10,15,12,0],"texture":[4]},"side_propulsors":{"section_segments":10,"offset":{"x":50,"y":25,"z":0},"position":{"x":[0,0,0,0,0,0,0,0,0,0],"y":[-20,-15,0,10,20,25,30,40,80,70],"z":[0,0,0,0,0,0,0,0,0,0]},"width":[0,15,20,20,20,15,15,20,10,0],"height":[0,15,20,20,20,15,15,20,10,0],"propeller":true,"texture":[4,4,2,2,5,63,5,4,12]},"cannons":{"section_segments":12,"offset":{"x":30,"y":40,"z":45},"position":{"x":[0,0,0,0,0,0,0],"y":[-50,-45,-20,0,20,30,40],"z":[0,0,0,0,0,0,0]},"width":[0,5,7,10,3,5,0],"height":[0,5,7,8,3,5,0],"angle":-10,"laser":{"damage":[8,12],"rate":2,"type":1,"speed":[100,130],"number":1,"angle":-10,"error":0},"propeller":false,"texture":[6,4,10,4,63,4]}},"wings":{"join":{"offset":{"x":0,"y":0,"z":10},"length":[40,0],"width":[10,20],"angle":[-1],"position":[0,30],"texture":[63],"bump":{"position":0,"size":25}},"winglets":{"offset":{"x":0,"y":-40,"z":10},"doubleside":true,"length":[45,10],"width":[5,20,30],"angle":[50,-10],"position":[90,80,50],"texture":[4],"bump":{"position":10,"size":30}}},"typespec":{"name":"Legacy-Speedster","level":6,"model":2,"code":602,"specs":{"shield":{"capacity":[200,300],"reload":[6,8]},"generator":{"capacity":[80,140],"reload":[30,45]},"ship":{"mass":175,"speed":[90,115],"rotation":[60,80],"acceleration":[90,140]}},"shape":[3,2.914,2.408,1.952,1.675,1.49,1.349,1.263,1.198,1.163,1.146,1.254,1.286,1.689,2.06,2.227,2.362,2.472,2.832,3.082,3.436,3.621,3.481,2.48,2.138,2.104,2.138,2.48,3.481,3.621,3.436,3.082,2.832,2.472,2.362,2.227,2.06,1.689,1.286,1.254,1.146,1.163,1.198,1.263,1.349,1.49,1.675,1.952,2.408,2.914],"lasers":[{"x":0,"y":-3,"z":0,"angle":0,"damage":[38,84],"rate":1,"type":2,"speed":[175,230],"number":1,"spread":0,"error":0,"recoil":50},{"x":1.16,"y":-0.277,"z":1.35,"angle":-10,"damage":[8,12],"rate":2,"type":1,"speed":[100,130],"number":1,"spread":-10,"error":0,"recoil":0},{"x":-1.16,"y":-0.277,"z":1.35,"angle":10,"damage":[8,12],"rate":2,"type":1,"speed":[100,130],"number":1,"spread":-10,"error":0,"recoil":0}],"radius":3.621}}',
  Thulium_Speedster_603 = '{"name":"Thulium-Speedster","level":6,"model":3,"size":1.5,"specs":{"shield":{"capacity":[200,300],"reload":[6,8]},"generator":{"capacity":[80,140],"reload":[30,45]},"ship":{"mass":175,"speed":[90,118],"rotation":[60,90],"acceleration":[90,150]}},"bodies":{"main":{"section_segments":8,"offset":{"x":0,"y":0,"z":0},"position":{"x":[0,0,0,0,0,0],"y":[-100,-95,0,0,70,65],"z":[0,0,0,0,0,0]},"width":[0,10,40,20,20,0],"height":[0,5,30,30,15,0],"texture":[17,11,5,63,12],"propeller":true,"laser":{"damage":[38,84],"rate":1,"type":2,"speed":[175,230],"recoil":50,"number":1,"error":0}},"cockpit":{"section_segments":8,"offset":{"x":0,"y":-60,"z":15},"position":{"x":[0,0,0,0,0,0,0],"y":[-20,0,20,40,50],"z":[-7,-5,0,0,0]},"width":[0,15,19,15,0],"height":[0,10,15,12,0],"texture":[4]},"cockpitTm":{"section_segments":8,"offset":{"x":0,"y":-60,"z":15},"position":{"x":[0,0,0,0,0,0,0],"y":[-20,0,20,40,50],"z":[-7,-5,0,0,0]},"width":[0,16,20,16,0],"height":[0,7,10,11,0],"texture":[17]},"side_propulsors":{"section_segments":10,"offset":{"x":50,"y":25,"z":0},"position":{"x":[0,0,0,0,0,0,0,0,0,0],"y":[-20,-15,0,10,20,25,30,40,80,70],"z":[0,0,0,0,0,0,0,0,0,0]},"width":[0,15,20,20,20,15,15,20,10,0],"height":[0,15,20,20,20,15,15,20,10,0],"propeller":true,"texture":[4,4,2,2,5,17,5,4,12]},"cannons":{"section_segments":12,"offset":{"x":30,"y":40,"z":45},"position":{"x":[0,0,0,0,0,0,0],"y":[-50,-45,-20,0,20,30,40],"z":[0,0,0,0,0,0,0]},"width":[0,5,7,10,3,5,0],"height":[0,5,7,8,3,5,0],"angle":-10,"laser":{"damage":[8,12],"rate":2,"type":1,"speed":[100,130],"number":1,"angle":-10,"error":0},"propeller":false,"texture":[6,4,10,4,17,4]}},"wings":{"join":{"offset":{"x":0,"y":0,"z":10},"length":[40,0],"width":[10,20],"angle":[-1],"position":[0,30],"texture":[63],"bump":{"position":0,"size":25}},"winglets":{"offset":{"x":0,"y":-40,"z":10},"doubleside":true,"length":[45,10],"width":[5,20,30],"angle":[50,-10],"position":[90,80,50],"texture":[4],"bump":{"position":10,"size":30}}},"typespec":{"name":"Thulium-Speedster","level":6,"model":3,"code":603,"specs":{"shield":{"capacity":[200,300],"reload":[6,8]},"generator":{"capacity":[80,140],"reload":[30,45]},"ship":{"mass":175,"speed":[90,118],"rotation":[60,90],"acceleration":[90,150]}},"shape":[3,2.914,2.408,1.952,1.675,1.49,1.349,1.263,1.198,1.163,1.146,1.254,1.286,1.689,2.06,2.227,2.362,2.472,2.832,3.082,3.436,3.621,3.481,2.48,2.138,2.104,2.138,2.48,3.481,3.621,3.436,3.082,2.832,2.472,2.362,2.227,2.06,1.689,1.286,1.254,1.146,1.163,1.198,1.263,1.349,1.49,1.675,1.952,2.408,2.914],"lasers":[{"x":0,"y":-3,"z":0,"angle":0,"damage":[38,84],"rate":1,"type":2,"speed":[175,230],"number":1,"spread":0,"error":0,"recoil":50},{"x":1.16,"y":-0.277,"z":1.35,"angle":-10,"damage":[8,12],"rate":2,"type":1,"speed":[100,130],"number":1,"spread":-10,"error":0,"recoil":0},{"x":-1.16,"y":-0.277,"z":1.35,"angle":10,"damage":[8,12],"rate":2,"type":1,"speed":[100,130],"number":1,"spread":-10,"error":0,"recoil":0}],"radius":3.621}}',
  Test_Speedster_604 = '{"name":"Test-Speedster","level":6,"model":4,"size":1.5,"specs":{"shield":{"capacity":[200,300],"reload":[6,8]},"generator":{"capacity":[80,140],"reload":[30,45]},"ship":{"mass":180,"speed":[90,121],"rotation":[60,90],"acceleration":[1090,1135]}},"bodies":{"main":{"section_segments":8,"offset":{"x":0,"y":0,"z":0},"position":{"x":[0,0,0,0,0,0],"y":[-100,-95,0,0,70,65],"z":[0,0,0,0,0,0]},"width":[0,10,40,20,20,0],"height":[0,5,30,30,15,0],"texture":[6,11,5,63,12],"propeller":true,"laser":{"damage":[38,84],"rate":1,"type":2,"speed":[175,230],"recoil":50,"number":1,"error":0}},"cockpit":{"section_segments":8,"offset":{"x":0,"y":-60,"z":15},"position":{"x":[0,0,0,0,0,0,0],"y":[-20,0,20,40,50],"z":[-7,-5,0,0,0]},"width":[0,10,10,10,0],"height":[0,10,15,12,0],"texture":[9]},"side_propulsors":{"section_segments":10,"offset":{"x":50,"y":25,"z":0},"position":{"x":[0,0,0,0,0,0,0,0,0,0],"y":[-20,-15,0,10,20,25,30,40,80,70],"z":[0,0,0,0,0,0,0,0,0,0]},"width":[0,15,20,20,20,15,15,20,10,0],"height":[0,15,20,20,20,15,15,20,10,0],"propeller":true,"texture":[4,4,2,2,5,63,5,4,12]},"cannons":{"section_segments":12,"offset":{"x":30,"y":40,"z":45},"position":{"x":[0,0,0,0,0,0,0],"y":[-50,-45,-20,0,20,30,40],"z":[0,0,0,0,0,0,0]},"width":[0,5,7,10,3,5,0],"height":[0,5,7,8,3,5,0],"angle":-10,"laser":{"damage":[8,12],"rate":2,"type":1,"speed":[100,130],"number":1,"angle":-10,"error":0},"propeller":false,"texture":[6,4,10,4,63,4]}},"wings":{"join":{"offset":{"x":0,"y":0,"z":10},"length":[40,0],"width":[10,20],"angle":[-1],"position":[0,30],"texture":[63],"bump":{"position":0,"size":25}},"winglets":{"offset":{"x":0,"y":-40,"z":10},"doubleside":true,"length":[45,10],"width":[5,20,30],"angle":[50,-10],"position":[90,80,50],"texture":[4],"bump":{"position":10,"size":30}}},"typespec":{"name":"Test-Speedster","level":6,"model":1,"code":601,"specs":{"shield":{"capacity":[200,300],"reload":[6,8]},"generator":{"capacity":[80,140],"reload":[30,45]},"ship":{"mass":180,"speed":[90,121],"rotation":[60,90],"acceleration":[1090,1135]}},"shape":[3,2.914,2.408,1.952,1.675,1.49,1.349,1.263,1.198,1.163,1.146,1.254,1.286,1.689,2.06,2.227,2.362,2.472,2.832,3.082,3.436,3.621,3.481,2.48,2.138,2.104,2.138,2.48,3.481,3.621,3.436,3.082,2.832,2.472,2.362,2.227,2.06,1.689,1.286,1.254,1.146,1.163,1.198,1.263,1.349,1.49,1.675,1.952,2.408,2.914],"lasers":[{"x":0,"y":-3,"z":0,"angle":0,"damage":[38,84],"rate":1,"type":2,"speed":[175,230],"number":1,"spread":0,"error":0,"recoil":50},{"x":1.16,"y":-0.277,"z":1.35,"angle":-10,"damage":[8,12],"rate":2,"type":1,"speed":[100,130],"number":1,"spread":-10,"error":0,"recoil":0},{"x":-1.16,"y":-0.277,"z":1.35,"angle":10,"damage":[8,12],"rate":2,"type":1,"speed":[100,130],"number":1,"spread":-10,"error":0,"recoil":0}],"radius":3.621}}'
];
 
const VOCABULARY = [
    // 1
    {text: "You",       icon: "\u004e", key: "O"},
    {text: "Me",        icon: "\u004f", key: "E"},
    {text: "Wait",      icon: "\u0048", key: "T"},
    {text: "Yes",       icon: "\u004c", key: "Y"},
    // 2
    {text: "No",        icon: "\u004d", key: "N"},
    {text: "Hello",     icon: "\u0045", key: "H"},
    {text: "Sorry",     icon: "\u00a1", key: "S"},
    {text: "My ship",   icon: "\u0061", key: "M"},
    // 3
    {text: "Attack",    icon: "\u0049", key: "A"},
    {text: "Follow Me", icon: "\u0050", key: "F"},
    {text: "Good Game", icon: "\u00a3", key: "G"},
    {text: "Leave",     icon: "\u00b3", key: "L"},
    // 4
    {text: "2v2",     icon: "\u00bd", key: "V"},
    {text: "Hmm",       icon: "\u004b", key: "Q"},
    {text: "Arena",     icon: "\u002b", key: "U"},
    {text: "Bruh",      icon: "\u{1F480}", key: "X"},
    // 5
    {text: "Discord",   icon: "\u007b", key: "D"},
    {text: "Idiot",     icon: "\u{1F913}", key: "I"},
    {text: "Lag",       icon: "\u0069", key: "J"},
    {text: "Spectate",  icon: "\u0059", key: "W"},
    // Infinity
]
 

const customMap = 
"                        8                                                                                        8                                                                                      \n"+
"                                              8                                                                                                                                                         \n"+
"  8                                  8                    8             8                               8       8      8       8                               8     8        8                  8      \n"+
"    8 8     8                                                                             8      8                      8             8                                                  8              \n"+
"  8                                                                                                                                            8                                                        \n"+
"                   8        8                                                                                                    8                        8                                             \n"+
"                           8         8                            8             8    8                                                                                                                  \n"+
" 8          8                                8           8              8                     8          8                            8                              8                           8      \n"+
"       8                                                                                  8                                                       8                              8                      \n"+
"                          8        8                                        8          8                                                                                               8                \n"+
"              8     8                                8         8                                            8                   8                            8                                          \n"+
"    8                                       8                                                                    8    8                                                                                 \n"+
"                                                                      8                              8    8                                                                                             \n"+
"     8                                                                               8   8                        8                                                                              8      \n"+
"          8                                                                   8                                           8       8         8                          8                   8            \n"+
"  8                                 8                  8                                                                                           8           8                                        \n"+
"                         8                                 8        8                  8      8                                                                  8                8                     \n"+
"                    8        8                                  8           8                       8                          8                8      8                                                \n"+
"          8   8                           8         8                                                        8                                 8                                                        \n"+
"                                                         8             8         8                                       8                 8                 8                                          \n"+
"                                   8                                                             8                           8     8                                  8   8                    8        \n"+
"    8                 8                                                                    8                                                            8               8          8                    \n"+
"                                                          8     8                8            8                                       8           8          8  8                      8           8    \n"+
"            8                8     8            8                                                      8                      8           8    8      8              8                    8             \n"+
"                                           8            8     8    8  8    8          8             8              8      8       8     8                  8                8     8                 8   \n"+
"         8                            8        8    8                                                         8       8              8          8   8    8                     8     8                  \n"+
"                          8                               8                                           8                                   8                                                   8         \n"+
"                 8               8         8                   8               8                           8   8             8 8     8                8        8   8                    8               \n"+
"                                   8    8        8                                            8    8                               8       8     8                     8      8     8                   \n"+
"    8       8               8                        8            8                                   8                                       8              8             8                            \n"+
"                     8   8               8   8           8    8                         8      8             8      8     8                        8    8                       8       8               \n"+
"                       8                                               8     8                     8                               8  8          8            8    8 8                8        8        \n"+
"                                                 8          8                                         8      8                           8   8                            8        8               8    \n"+
"                                 8    8                           8       8             8                   8           8                                                                   8           \n"+
"                            8              8                                       8               8                8       8  8     8             8      8        8                                    \n"+
"          8            8                                                                     8                                         8               8     8  8             8         8               \n"+
"                     8                                   8   8                                       8  8       8         8                 8    8                 8   8                                \n"+
"                         8                                    8    8          8      8                                        8                                                  8  8                   \n"+
"                                      8                                   8                 8                                      8                                                                 8  \n"+
"  8                          8               8                                                        8                                   8             8          8         8     8    8         8     \n"+
"       8                                          8                                                             8    8     8                   8            8       8                  8     8          \n"+
"                  8  8         8   8                      8   8  8                                  8      8                         8              8   8         8      8      8                       \n"+
"                                                  8                          8      8                                                                                       8                        8  \n"+
"                         8                8                            8                8              8  8                        8    8                                                              8\n"+
"                                                        8                                      8              8     8   8                    8   8     8                 8          8                   \n"+
"                            8  8    8                                                                   8                                                                                               \n"+
"   8                                                       8    8    8   8                                         8                          8              8                 8    8   8               \n"+
"                8     8                        8                  8               8         8              8     8           8                                     8                                    \n"+
"                          8                                                                                                                            8                   8                       8    \n"+
"           8                               8            8              8            8   8                     8        8         8     8                                8            8         8        \n"+
"                                                                                                     8           8                                                                                      \n"+
"                      8             8          8          8                                      8                                               8           8                                          \n"+
"    8     8       8       8      8         8        8                                                                                                                                              8  8 \n"+
"                               8   8           8                                                                                                         8                      8           8           \n"+
"   8                                                         8  8            8           8                                8                                            8                                \n"+
"                         8                               8              8                                 8       8                                               8                 8                 8 \n"+
"                                       8     8                8              8     8                                            8            8                             8                            \n"+
"                                                                8                                                                                  8              8                                     \n"+
"      8                                        8     8               8                                8                                                   8                                             \n"+
"   8    8                                                                8        8                            8                                                                                    8   \n"+
"              8           8                                8                             8   8                                                                                   8    8          8      \n"+
"          8                    8                                                                                                                                                           8            \n"+
"                                           8       8                                              8                               8  8                                  8                               \n"+
"   8  8                8     8                                           8   8   8      8    8                                                8                                                    8    \n"+
"                                        8                       8                                                        8                              8             8                  8              \n"+
"         8         8                         8                              8                        8               8                                           8                                    8 \n"+
"                                                                                              8              8                                                        8     8    8     8                \n"+
"   8                    8                 8           8                           8                                            8                              8                                         \n"+
"                                                         8                                8    8                                               8                        8                          8    \n"+
"                                                                                                     8                                                                                                  \n"+
"  8 8                                                           8                   8                                                      8                                                            \n"+
"         8                8                                                                                      8                                                                                      \n"+
"                                     8                                                                                 8          8                                                                     \n"+
"                 8             8              8              8            8                  8           8                                                                                    8         \n"+
"       8               8                                                      8      8                                                         8        8        8      8       8       8               \n"+
"                                                                                                                   8             8                                                                      \n"+
"            8                        8             8                          8                      8                                                                                             8    \n"+
"                           8                                     8                      8                                8             8                             8                                  \n"+
"                                                                                                          8                                                   8              8                          \n"+
"         8                                                                                                           8                        8                                    8       8            \n"+
"   8              8                    8                                                                                                              8                                                 \n"+
"                       8                                               8             8                                        8     8                                                                   \n"+
"                    8                             8           8                                  8              8                                             8                                 8       \n"+
"       8                     8   8       8                                                                                                                            8                                 \n"+
"                                                                                                                                          8                                                             \n"+
"                                                                              8                                                                                                  8                      \n"+
"                               8                                                                                          8                                  8                                          \n"+
"                                                                                                      8                                                                                                 \n"+
"     8    8          8   8                    8                                         8                                                                                                               \n"+
"                                                                                                   8       8                                                      8                            8        \n"+
"                              8     8                         8    8    8                                            8          8      8         8                                8     8               \n"+
"             8                                                                       8                                                                   8                8                             \n"+
"                       8                          8                        8                     8  8                                                           8       8                      8   8    \n"+
"                                   8      8                                                                                               8     8                               8       8               \n"+
"                                                                 8                                                      8    8    8                      8                                              \n"+
"                                                                        8                                                                                                                          8    \n"+
"     8 8         8         8                                                                                                                                                       8                    \n"+
"                                                                                                                                       8               8      8        8                                \n"+
"                     8                  8           8                                                                                                            8                             8        \n"+
"            8               8     8                                8         8                                                  8             8            8                                            \n"+
"    8                                                     8                                                              8                                                                              \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        \n"+
"                                                                                                                                                                                                        ";

var shipTypes = [SHIP_REVAMP, SHIP_LEGACY, SHIP_THULIUM];
var shipNames = {
    601: "REVAMP",
    602: "LEGACY",
    603: "THULIUM"
};
 
this.options = {
    root_mode: "",
    map_size: 200,
    crystal_value: 0,
    asteroid_strength: 0.3,
    ships: ships,
    reset_tree: true,
    custom_map: customMap,
    map_name: mapname,
    starting_ship: 801, // infinite lives
    weapons_store: false,
    speed_mod: 1.2,
    vocabulary: VOCABULARY
};
 
 
// UI ----------------------------------------------------------------------------------
 
var buttonDefinitions = [
    { id: "duel_spectate", shortcut: "1", header: "SPECT", color: "#A8DDE0" },
    { id: "duel_regen",    shortcut: "2", header: "REGEN", color: "#FF7770" },
    { id: "duel_warp",     shortcut: "3", header: "WARP",  color: "#F2E96D" },
    { id: "duel_arena",    shortcut: "4", header: "ARENA", color: "#A8DDE0" },
    { id: "duel_ship",     shortcut: "5", header: "REVAMP",color: "#FF1680" }
];
 
var buttonWidth = 8 * UI_SCALE;
var buttonHeight = 12 * UI_SCALE;
var buttonSpacing = 8.8 * UI_SCALE;
var buttonY = 2;
var buttonX = [];
(function () {
    var span = (buttonDefinitions.length - 1) * buttonSpacing + buttonWidth;
    var startX = UI_CENTER_X - span / 2;
    for (var i = 0; i < buttonDefinitions.length; i++) {
        buttonX.push(startX + i * buttonSpacing);
    }
})();
 
// hide UI settings
var HIDE_UI_X = 25;
var HIDE_UI_Y = 2;
var HIDE_UI_W = 14;
var HIDE_UI_H = 3;
 
// Arena popup settings
var POPUP_X = 30;
var POPUP_Y = 14;
var POPUP_W = 40;
var POPUP_H = 9;
 
function makeButton(definition, x, shipType) {
    var header = definition.header;
    if (definition.id === "duel_ship") {
        header = shipNames[shipType] || "REVAMP";
    }
 
    return {
        id: definition.id,
        position: [x, buttonY, buttonWidth, buttonHeight],
        clickable: true,
        shortcut: definition.shortcut,
        visible: true,
        components: [
            {
                type: "box",
                position: [0, 0, 100, 36],
                fill: definition.color,
                stroke: definition.color,
                width: 0
            },
            {
                type: "text",
                position: [0, 1, 100, 34],
                value: header,
                color: "#101010",
                align: "center"
            },
            {
                type: "box",
                position: [0, 39, 100, 61],
                fill: "rgba(20,30,40,0.78)",
                stroke: "rgba(255,255,255,0.10)",
                width: 1
            },
            {
                type: "text",
                position: [0, 39, 100, 61],
                value: definition.shortcut,
                color: definition.color,
                align: "center"
            }
        ]
    };
}
 
function refreshShipButton(ship) {
    if (ship.custom.duel_ui_hidden === true) return;
    var selectedType = ship.custom.duel_selected_ship || SHIP_REVAMP;
    ship.setUIComponent(makeButton(buttonDefinitions[4], buttonX[4], selectedType));
}
 
function drawHideToggle(ship) {
    var hidden = ship.custom.duel_ui_hidden === true;
    ship.setUIComponent({
        id: "duel_hide_ui",
        position: [HIDE_UI_X, HIDE_UI_Y, HIDE_UI_W, HIDE_UI_H],
        clickable: true,
        shortcut: "6",
        visible: true,
        components: [
            {
                type: "text",
                position: [0, 0, 100, 100],
                value: hidden ? "[6] Show all UI" : "[6] Hide all UI",
                color: "rgba(255,255,255,0.75)",
                align: "left"
            }
        ]
    });
}
 
function hideMainUI(ship) {
    for (var i = 0; i < buttonDefinitions.length; i++) {
        ship.setUIComponent({ id: buttonDefinitions[i].id, position: [0, 0, 0, 0], visible: false });
    }
    ship.setUIComponent({ id: "arena_popup", position: [0, 0, 0, 0], visible: false });
    ship.setUIComponent({ id: "scoreboard", position: [0, 0, 0, 0], visible: false });
    ship.custom.duel_popup_until = null;
}
 
// Draws/hides all UI
function drawAllUI(ship) {
    drawHideToggle(ship);
 
    if (ship.custom.duel_ui_hidden === true) {
        hideMainUI(ship);
        return;
    }
 
    for (var i = 0; i < buttonDefinitions.length; i++) {
        if (i === 4) {
            refreshShipButton(ship);
        } else {
            ship.setUIComponent(makeButton(buttonDefinitions[i], buttonX[i], SHIP_REVAMP));
        }
    }
 
    if (leaderboardComponent) ship.setUIComponent(leaderboardComponent);
}
 
function toggleUI(ship) {
    ship.custom.duel_ui_hidden = !(ship.custom.duel_ui_hidden === true);
    drawAllUI(ship);
}
 
function installButtons(ship) {
    if (!ship || !ship.custom) return;
 
    if (!isSpectator(ship) && shipTypes.indexOf(ship.type) < 0) {
        ship.custom.duel_selected_ship = SHIP_REVAMP;
        ship.set({ type: SHIP_REVAMP });
    } else if (shipTypes.indexOf(ship.type) >= 0) {
        ship.custom.duel_selected_ship = ship.type;
    }
 
    if (!isSpectator(ship)) {
        ship.set({ stats: MAX_STATS });
        fillShip(ship);
 
        ship.custom.duel_pending = { at: ship.game.step + SETTLE_TICKS, stats: true, regen: true };
    }
 
    drawAllUI(ship);
 
 
    ship.custom.duel_spawn_tp_at = ship.game.step + SPAWN_TP_TICKS;
 
    ship.custom.duel_buttons_installed = true;
}
 
// ========================
// ARENA
// ========================
var arenaObjectPlaced = false;
 
function placeArenaObject(game) {
    if (!ARENA_RING_TEXTURE_URL || ARENA_RING_TEXTURE_URL.indexOf("PUT_") === 0) return;
 
    var s = (ARENA_RADIUS * 2) / ARENA_PLANE_BASE_SIZE;
 
    // One ring object per arena.
    for (var i = 0; i < ARENAS.length; i++) {
        game.setObject({
            id: "duel_arena_ring_" + (i + 1),
            type: {
                id: "duel_arena_ring_type",
                obj: ARENA_PLANE_OBJ_URL,
                diffuse: ARENA_RING_TEXTURE_URL,
                emissive: ARENA_RING_TEXTURE_URL,
                transparent: true
            },
            position: { x: ARENAS[i].x, y: ARENAS[i].y, z: ARENA_RING_Z },
            rotation: { x: 0, y: 0, z: 0 },
            scale: { x: s, y: s, z: s }
        });
    }
}
 
function placeTitleCard(game) {
    if (!TITLE_CARD_URL) return;
 
    game.setObject({
        id: "duel_title_card",
        type: {
            id: "duel_title_card_type",
            obj: ARENA_PLANE_OBJ_URL,
            diffuse: TITLE_CARD_URL,
            emissive: TITLE_CARD_URL,
            transparent: true
        },
        position: { x: TITLE_CARD_X, y: TITLE_CARD_Y, z: TITLE_CARD_Z },
        rotation: { x: 0, y: 0, z: 0 },
        scale: {
            x: TITLE_CARD_WIDTH / ARENA_PLANE_BASE_SIZE,
            y: (TITLE_CARD_MIRROR ? -1 : 1) * TITLE_CARD_HEIGHT / ARENA_PLANE_BASE_SIZE,
            z: 1
        }
    });
}
 
// Index (0-based) of the arena containing the point, or -1 if it is in none of them.
function arenaIndexAt(x, y) {
    for (var i = 0; i < ARENAS.length; i++) {
        var dx = x - ARENAS[i].x;
        var dy = y - ARENAS[i].y;
        if ((dx * dx + dy * dy) <= (ARENA_RADIUS * ARENA_RADIUS)) return i;
    }
    return -1;
}
 
function insideArena(ship) {
    return arenaIndexAt(ship.x, ship.y) >= 0;
}
 
// idx = the arena the popup refers to (0-based)
function showArenaPopup(ship, entered, idx) {
    if (ship.custom.duel_ui_hidden === true) return; // all custom UI is hidden
    var num = (typeof idx === "number") ? " " + (idx + 1) : "";
    var color = entered ? "#7CFFB2" : "#FF7770";
    var title = entered ? "ENTERED ARENA" + num : "LEFT ARENA" + num;
    var sub = entered ? "Leaving the ring deals damage" : "You no longer take ring damage";
 
    ship.setUIComponent({
        id: "arena_popup",
        position: [POPUP_X, POPUP_Y, POPUP_W, POPUP_H],
        clickable: false,
        visible: true,
        components: [
            {
                type: "box",
                position: [0, 0, 100, 100],
                fill: "rgba(20,30,40,0.78)",
                stroke: color,
                width: 2
            },
            {
                type: "text",
                position: [0, 8, 100, 52],
                value: title,
                color: color,
                align: "center"
            },
            {
                type: "text",
                position: [0, 58, 100, 34],
                value: sub,
                color: "#FFFFFF",
                align: "center"
            }
        ]
    });
 
    ship.custom.duel_popup_until = ship.game.step + POPUP_TICKS;
}
 
function hideArenaPopup(ship) {
    ship.setUIComponent({
        id: "arena_popup",
        position: [0, 0, 0, 0],
        visible: false
    });
    ship.custom.duel_popup_until = null;
}
 
 

function setArenaState(ship, inArena, opts) {
    opts = opts || {};
    var was = ship.custom.duel_in_arena === true;
    var wasIdx = (typeof ship.custom.duel_arena_idx === "number") ? ship.custom.duel_arena_idx : 0;
 
    ship.custom.duel_arena_enter_at = null;
    ship.custom.duel_arena_enter_deadline = null;
    ship.custom.duel_arena_enter_idx = null;
    ship.custom.duel_arena_enter_silent = false;
    ship.custom.duel_rejoin_arena = false;
 
    var idx = 0;
    if (inArena) {
        idx = (typeof opts.arena === "number") ? opts.arena : arenaIndexAt(ship.x, ship.y);
        if (idx < 0 || idx >= ARENAS.length) idx = 0;
    }
 
    if (inArena && opts.teleport) {
        ship.custom.duel_spawn_tp_at = null;
        ship.custom.duel_respawn_pos = null;
        ship.set({ x: ARENAS[idx].x, y: ARENAS[idx].y, vx: 0, vy: 0 });
 
        // The ship's position can lag behind the teleport, which would make the
        // damage check think it is hundreds of units outside the ring. So arena state
        // is only switched on a moment later, once the ship is actually inside
 
        var step = ship.game.step;
        ship.custom.duel_in_arena = false;
        ship.custom.duel_arena_idx = null;
        ship.custom.duel_arena_enter_idx = idx;
        ship.custom.duel_arena_enter_at = step + ARENA_ENTER_DELAY_TICKS;
        ship.custom.duel_arena_enter_deadline = step + ARENA_ENTER_TIMEOUT_TICKS;
        return;
    }
 
    ship.custom.duel_in_arena = inArena;
    ship.custom.duel_arena_idx = inArena ? idx : null;
 
    if (was !== inArena && !opts.silent) {
        showArenaPopup(ship, inArena, inArena ? idx : wasIdx);
    }
}
 
 
// The arena button cycles: spawn -> arena 1 -> arena 2 -> ... -> last arena -> spawn.
function toggleArena(ship) {
    var step = ship.game.step;
    var cur;
 
    if (typeof ship.custom.duel_cycle_idx === "number" &&
        step - ship.custom.duel_cycle_at < ARENA_CYCLE_GUARD_TICKS) {
        // Quick repeat press: position may still be catching up, continue from the last target.
        cur = ship.custom.duel_cycle_idx;
    } else if (ship.custom.duel_in_arena === true && typeof ship.custom.duel_arena_idx === "number") {
        cur = ship.custom.duel_arena_idx;
    } else if (typeof ship.custom.duel_arena_enter_at === "number" &&
               typeof ship.custom.duel_arena_enter_idx === "number") {
        cur = ship.custom.duel_arena_enter_idx;
    } else {
        cur = arenaIndexAt(ship.x, ship.y); // -1 when not in any arena
    }
 
    var next = cur + 1; // -1 (spawn) -> 0 (arena 1)
 
    if (!isSpectator(ship)) enterSpectator(ship);
 
    ship.custom.duel_spawn_tp_at = null;
    ship.custom.duel_respawn_pos = null;
    ship.custom.duel_arena_grace_until = step + ARENA_TELEPORT_GRACE_TICKS;
 
    if (next >= ARENAS.length) {
        ship.custom.duel_cycle_idx = -1;
        ship.set({ x: SPAWN_X, y: SPAWN_Y, vx: 0, vy: 0 });
    } else {
        ship.custom.duel_cycle_idx = next;
        ship.set({ x: ARENAS[next].x, y: ARENAS[next].y, vx: 0, vy: 0 });
    }
    ship.custom.duel_cycle_at = step;
}
 

function applyArenaDamage(ship) {
    var arena = ARENAS[ship.custom.duel_arena_idx];
    if (!arena) return;
 
    var dx = ship.x - arena.x;
    var dy = ship.y - arena.y;
    var outside = Math.sqrt(dx * dx + dy * dy) - ARENA_RADIUS;
    if (outside <= 0) return;
 
    var damage = ARENA_DAMAGE_BASE +
        ARENA_DAMAGE_STEP * Math.floor(outside / ARENA_DAMAGE_DISTANCE);
 
    var shield = Number(ship.shield) || 0;
    var crystals = Number(ship.crystals) || 0;
 
    if (shield > damage) {
        ship.set({ shield: shield - damage });
        return;
    }
 
    var remaining = damage - shield;
    if (crystals > remaining) {
        ship.set({ shield: 0, crystals: crystals - remaining });
    } else {
        ship.set({ kill: true });
    }
}
 
// ========================
// LEADERBOARD
// ========================
// Stats are kept by ship id: W = kills, L = deaths. The board is only rebuilt
// and pushed when a player joins, leaves or dies.
var duelStats = {};
var trackedCount = 0;
var joinCounter = 0;
var leaderboardDirty = false;
var leaderboardComponent = null;
 
function ensureStats(ship) {
    var st = duelStats[ship.id];
    if (!st) {
        st = duelStats[ship.id] = { w: 0, l: 0, order: joinCounter++ };
        trackedCount++;
        leaderboardDirty = true; // player joined
    }
    return st;
}
 
function pruneStats(game) {
    var present = {};
    for (var i = 0; i < game.ships.length; i++) {
        if (game.ships[i]) present[game.ships[i].id] = true;
    }
    var count = 0;
    for (var id in duelStats) {
        if (present[id]) {
            count++;
        } else {
            delete duelStats[id];
        }
    }
    trackedCount = count;
    leaderboardDirty = true; // player left
}
 
// Win rate as a fraction 0-1: wins out of all games played.
function winRate(st) {
    var games = st.w + st.l;
    return games > 0 ? st.w / games : 0;
}
 
// Hidden ranking value: games played (clamped 0..8) * win rate.
// Fewer than 8 games penalises score
function rankScore(st) {
    var games = Math.max(0, Math.min(LB_MIN_GAMES_WEIGHT, st.w + st.l));
    return games * winRate(st);
}
 
function rebuildLeaderboard(game) {
    var list = [];
    for (var i = 0; i < game.ships.length; i++) {
        var sh = game.ships[i];
        if (!sh) continue;
        var st = duelStats[sh.id];
        if (!st) continue;
        list.push({ id: sh.id, w: st.w, l: st.l, wr: winRate(st), score: rankScore(st), order: st.order });
    }
 
    list.sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.order - b.order;
    });
 
    var rows = Math.min(list.length, LB_MAX_ROWS);
    var rowH = LB_ROW_PCT;
 
    var colP = [2, 60], colW = [62, 8], colL = [70, 8], colWR = [78, 22];
 
    var comps = [
        { type: "box", position: [0, 0, 100, rowH], fill: LB_HEADER_COLOR, stroke: LB_HEADER_COLOR, width: 0 },
        { type: "text", position: [colP[0], 0, colP[1], rowH], value: "Players", color: "#FFFFFF", align: "left" },
        { type: "text", position: [colW[0], 0, colW[1], rowH], value: "W", color: "#FFFFFF", align: "center" },
        { type: "text", position: [colL[0], 0, colL[1], rowH], value: "L", color: "#FFFFFF", align: "center" },
        { type: "text", position: [colWR[0], 0, colWR[1], rowH], value: "WR", color: "#FFFFFF", align: "center" }
    ];
 
    for (var r = 0; r < rows; r++) {
        var e = list[r];
        var y = rowH * (r + 1);
        comps.push({
            type: "box",
            position: [0, y, 100, rowH],
            fill: (r % 2 === 0) ? "rgba(20,30,40,0.78)" : "rgba(30,40,55,0.78)",
            stroke: "rgba(255,255,255,0.06)",
            width: 1
        });
        comps.push({ type: "player", id: e.id, position: [colP[0], y, colP[1], rowH], color: "#FFFFFF", align: "left" });
        comps.push({ type: "text", position: [colW[0], y, colW[1], rowH], value: String(e.w), color: "#FFFFFF", align: "center" });
        comps.push({ type: "text", position: [colL[0], y, colL[1], rowH], value: String(e.l), color: "#FFFFFF", align: "center" });
        comps.push({ type: "text", position: [colWR[0], y, colWR[1], rowH], value: Math.round(e.wr * 100) + "%", color: "#FFFFFF", align: "center" });
    }
 
 
    leaderboardComponent = {
        id: "scoreboard",
        position: [0, 0, 100, 100],
        clickable: false,
        visible: true,
        components: comps
    };
 
    for (var j = 0; j < game.ships.length; j++) {
        var target = game.ships[j];
        if (!target || !target.custom) continue;
        if (target.custom.duel_ui_hidden === true) continue;
        target.setUIComponent(leaderboardComponent);
    }
}
 
// ========================
// BUTTONS
// ========================
function isSpectator(ship) {
    return ship.type === SHIP_SPECTATOR || ship.custom.duel_is_spectator === true;
}
 
function fillShip(ship) {
    ship.set({ crystals: REGEN_GEMS, shield: 9999 });
}
 
function regenerate(ship) {
    if (isSpectator(ship)) return;
    fillShip(ship);
}
 
 
function enterSpectator(ship) {
    var step = ship.game.step;
 
    setArenaState(ship, false);
 
    ship.custom.duel_is_spectator = true;
    ship.custom.duel_selected_ship = SHIP_REVAMP;
    ship.custom.duel_collider_enable_at = null;
    ship.set({ type: SHIP_SPECTATOR, collider: false, crystals: 0, shield: 0 });
    ship.custom.duel_pending = { at: step + SETTLE_TICKS, zero: true };
 
    refreshShipButton(ship);
}
 
function toggleSpectator(ship) {
    var step = ship.game.step;
 
    if (isSpectator(ship)) {
        // Which arena (if any) they are standing in, checked before the type change.
        var returningArena = arenaIndexAt(ship.x, ship.y);
 
        ship.custom.duel_is_spectator = false;
        ship.custom.duel_selected_ship = SHIP_REVAMP;
        ship.set({ type: SHIP_REVAMP, collider: false, stats: MAX_STATS });
        fillShip(ship);
        ship.custom.duel_collider_enable_at = step + 60;
        ship.custom.duel_pending = { at: step + SETTLE_TICKS, stats: true, regen: true };
 
        if (returningArena >= 0) {
            setArenaState(ship, true, { arena: returningArena, teleport: TELEPORT_ON_SPECTATOR_RETURN });
        }
    } else {
        enterSpectator(ship);
    }
 
    refreshShipButton(ship);
}
 
function warpToNextPlayer(ship, game) {
    if (!game || !game.ships || game.ships.length < 2) return;
 
    var currentIndex = -1;
    for (var i = 0; i < game.ships.length; i++) {
        if (game.ships[i].id === ship.id) {
            currentIndex = i;
            break;
        }
    }
 
    if (currentIndex < 0) return;
 
    var nextIndex = ship.custom.duel_warp_next_index;
    if (typeof nextIndex !== "number" || nextIndex < 0 || nextIndex >= game.ships.length) {
        nextIndex = (currentIndex + 1) % game.ships.length;
    }
 
    for (var n = 0; n < game.ships.length; n++) {
        var candidateIndex = (nextIndex + n) % game.ships.length;
        var target = game.ships[candidateIndex];
 
        if (target && target.id !== ship.id && target.alive) {
 
            if (!isSpectator(ship)) enterSpectator(ship);
            ship.custom.duel_spawn_tp_at = null;
            ship.custom.duel_respawn_pos = null;
            ship.custom.duel_arena_grace_until = ship.game.step + ARENA_TELEPORT_GRACE_TICKS;
 
            ship.set({
                x: target.x,
                y: target.y,
                vx: 0,
                vy: 0
            });
 
            ship.custom.duel_warp_next_index = (candidateIndex + 1) % game.ships.length;
            return;
        }
    }
}
 
function cycleShip(ship) {
    if (isSpectator(ship)) return;
 
    var currentType = ship.custom.duel_selected_ship || ship.type;
    var currentIndex = shipTypes.indexOf(currentType);
    if (currentIndex < 0) currentIndex = 0;
 
    var nextType = shipTypes[(currentIndex + 1) % shipTypes.length];
    ship.custom.duel_selected_ship = nextType;
    ship.set({ type: nextType, stats: MAX_STATS });
    ship.custom.duel_pending = { at: ship.game.step + SETTLE_TICKS, stats: true };
    refreshShipButton(ship);
}
 
// TERMINAL COMMANDS -------------------------------------------------------------------------------------------
function disconnect(target)
{
  let ship = game.ships[target]
  ship.gameover({})
}
 
function enforceDeathban()
{
  let name = ""
  for (let index in KILLBAN_LIST)
  {
    name = KILLBAN_LIST[index]
    for (let ship in game.ships)
    {
      if (game.ships[ship].name == name)
      {
        game.ships[ship].set({kill:true})
      }
    }
  }
}
 
help = function() 
{
  echo("\n[[ub;#00FF90;]Info about commands:]\n"+
  "[[b;#FFE600;]- help() -] shows this tooltip\n"+
  "[[b;#FFE600;]- kick(<id>) -] disconnect player with a certain ID\n"+
  "[[b;#FFE600;]- playerList() -] shows players' IDs and relevant stats\n"+
  "[[b;#FFE600;]- ban(<id>) -] bans a specific ID, preventing the same nickname from re-joining (use carefully)\n"+
  "[[b;#FFE600;]- deathban(<id>) -] like ban(), allows a specific ID's nickname to join but repeatedly kills them on spawn.\n"+
  "USE RESPONSIBLY:\n"+
  "[[b;#FFE600;]- crash(<id>) -] spams UI components to crash a player's game. (MAY LAG MOD TEMPORARILY!)\n"+
  "Effects can have varying severity on player's PC. Some clients can negate this effect.");
}
 
playerList = function(){
  echo("\n[[bu;#00FF90;]List of players and their indexes:");
  for (let i=0; i<game.ships.length; i++)
echo("[[b;#FFE600;]"+i+" - "+game.ships[i].name + "], position:(" + Math.trunc(game.ships[i].x) + ", " + Math.trunc(game.ships[i].y) + "), shield:" + game.ships[i].shield + ", crystals: " + game.ships[i].crystals + ", ship code:" + game.ships[i].type);
};
 
crash = function(target)
{
  try
  {
    for (let i = 0; i < 50000; i++) game.ships[target].setUIComponent({id: i, visible: true, position: [0,0,200,120]});
    echo("\n[[b;#FFE600;]"+game.ships[target].name+"][[b;#990000;] received crash payload.]")
  } catch(e)
  {
    echo("\n[[b;#FF2600;]Did not find specified ID. Use playerList() for IDs.")
  }
}
 
kick = function(target)
{
  try
  {
    let name = game.ships[target].name
    echo("\n[[b;#FFE600;]"+name+"][[b;#990000;] was kicked from the match. \n")
    disconnect(target);
  } catch(e)
  {
    echo("\n[[b;#FF2600;]Did not find specified ID. Use playerList() for IDs.")
  }
}
 
binfo = function(id) // for debugging only
{
  echo(BAN_LIST[id])
  echo(KILLBAN_LIST[id])
}
 
ban = function(target)
{
  try
  {
    let name = game.ships[target].name
    echo("\n[[b;#FFE600;]"+name+"][[b;#990000;] was banned and identical names cannot rejoin.")
    BAN_LIST.push(name)
    disconnect(target)
 
  } catch(e)
  {
    echo("\n[[b;#FF2600;]Player with the requested ID could not be found.\nplayerList() to display IDs.")    
  }
  
}
 
deathban = function(target)
{
  try
  {
    let name = game.ships[target].name
    KILLBAN_LIST.push(name)
    echo("\n[[b;#FFE600;]"+name+"][[b;#990000;] was deathbanned and will be immediately killed on spawn.\nIdentical names cannot rejoin without deathban.")
  } catch(e)
  {
    echo("\n[[b;#FF2600;]Player with the requested ID could not be found.\nplayerList() to display IDs.")    
  }
}
 
echo("\n[[ubi;#C600FF;]Starting...")
echo("\n[[ub;#7B00FF;]Thulium Dueling v"+VERSION)
echo("\n[[b;#00EEFF;]Type "+"[[ib;#00FF90;]help()"+"[[b;#00EEFF;] for info about console commands.")
 
this.tick = function(game) {
    if (!game || !game.ships) return;
 
    if (!arenaObjectPlaced) {
        placeArenaObject(game);
        placeTitleCard(game);
        arenaObjectPlaced = true;
    }
    
    var tickrate = Math.max(1, Math.floor(Number(infiniGemTickrate) || 1));
    var damageInterval = Math.max(1, Math.floor(Number(ARENA_DAMAGE_INTERVAL_TICKS) || 1));
 
    var trackedBefore = trackedCount;
    var matched = 0;
    
    if (game.step % 10 === 0)
    {
      enforceDeathban();
    }
    
 
    for (var i = 0; i < game.ships.length; i++) {
        var ship = game.ships[i];
        if (!ship || !ship.custom) continue;
 
        if (duelStats[ship.id]) {
            matched++;
        } else {
            ensureStats(ship);
        }
 
        if (!ship.custom.duel_buttons_installed) {
            installButtons(ship);
        }
 
        if (typeof ship.custom.duel_spawn_tp_at === "number" &&
            game.step >= ship.custom.duel_spawn_tp_at) {
            var rp = ship.custom.duel_respawn_pos;
            if (ship.custom.duel_rejoin_arena === true) {
                // Died in arena state: stay in that same arena. Respawn on the spot if it is
                // inside that arena's ring, otherwise at that arena's centre.
                var rIdx = (typeof ship.custom.duel_rejoin_idx === "number") ? ship.custom.duel_rejoin_idx : 0;
                var ra = ARENAS[rIdx] || ARENAS[0];
                if (!ARENAS[rIdx]) rIdx = 0;
 
                var px = rp ? rp.x : ra.x;
                var py = rp ? rp.y : ra.y;
                var inRing = ((px - ra.x) * (px - ra.x) + (py - ra.y) * (py - ra.y)) <=
                    (ARENA_RADIUS * ARENA_RADIUS);
                if (inRing) {
                    ship.set({ x: px, y: py, vx: 0, vy: 0 });
                } else {
                    ship.set({ x: ra.x, y: ra.y, vx: 0, vy: 0 });
                }
 
                ship.custom.duel_rejoin_arena = false;
                ship.custom.duel_arena_enter_idx = rIdx;
                ship.custom.duel_arena_enter_at = game.step + ARENA_ENTER_DELAY_TICKS;
                ship.custom.duel_arena_enter_deadline = game.step + ARENA_ENTER_TIMEOUT_TICKS;
                ship.custom.duel_arena_enter_silent = true;
                ship.custom.duel_arena_grace_until = game.step + ARENA_TELEPORT_GRACE_TICKS;
            } else if (rp) {
                ship.set({ x: rp.x, y: rp.y, vx: 0, vy: 0 });
            } else {
                ship.set({ x: SPAWN_X, y: SPAWN_Y, vx: 0, vy: 0 });
            }
            ship.custom.duel_respawn_pos = null;
            ship.custom.duel_spawn_tp_at = null;
        }
 
        var p = ship.custom.duel_pending;
        if (p && game.step >= p.at) {
            if (p.stats) ship.set({ stats: MAX_STATS });
            if (p.regen) fillShip(ship);
            if (p.zero) ship.set({ crystals: 0, shield: 0 });
            ship.custom.duel_pending = null;
        }
 
        if (typeof ship.custom.duel_popup_until === "number" &&
            game.step >= ship.custom.duel_popup_until) {
            hideArenaPopup(ship);
        }
 
        // Re-enable collision 60 game ticks after leaving spectator mode.
        if (typeof ship.custom.duel_collider_enable_at === "number" &&
            game.step >= ship.custom.duel_collider_enable_at) {
            ship.set({ collider: true });
            ship.custom.duel_collider_enable_at = null;
        }
 
        // Finish a pending arena entry once the delay has passed and the ship is inside the target arena.
        if (typeof ship.custom.duel_arena_enter_at === "number" &&
            game.step >= ship.custom.duel_arena_enter_at) {
            var eIdx = ship.custom.duel_arena_enter_idx;
            if (arenaIndexAt(ship.x, ship.y) === eIdx) {
                ship.custom.duel_arena_enter_at = null;
                ship.custom.duel_arena_enter_deadline = null;
                ship.custom.duel_arena_enter_idx = null;
                ship.custom.duel_in_arena = true;
                ship.custom.duel_arena_idx = eIdx;
                if (ship.custom.duel_arena_enter_silent !== true) showArenaPopup(ship, true, eIdx);
                ship.custom.duel_arena_enter_silent = false;
            } else if (game.step >= ship.custom.duel_arena_enter_deadline) {
                // The teleport never landed inside the ring: don't enable damage.
                ship.custom.duel_arena_enter_at = null;
                ship.custom.duel_arena_enter_deadline = null;
                ship.custom.duel_arena_enter_idx = null;
                ship.custom.duel_arena_enter_silent = false;
            }
        }
 
        if (ship.custom.duel_in_arena === true && !isSpectator(ship) && ship.alive &&
            game.step % damageInterval === 0 &&
            game.step >= (ship.custom.duel_arena_grace_until || 0)) {
            applyArenaDamage(ship);
        }
 
        if (game.step % tickrate === 0 && !isSpectator(ship) &&
            ship.crystals >= max_gems) {
            ship.set({ crystals: max_gems - 1 });
        }
 
        if (game.step % tickrate === 0 && isSpectator(ship) && ship.crystals > 0) {
            ship.set({ crystals: 0 });
        }
    }
 
    // Someone tracking is gone: they left.
    if (matched < trackedBefore) pruneStats(game);
 
    // Leaderboard only updates after a join, leave or death.
    if (leaderboardDirty) {
        rebuildLeaderboard(game);
        leaderboardDirty = false;
    }
};
 
 
this.event = function(event, game) {
    if (!event) return;
 
    if (event.name === "ship_spawned" && event.ship) {
 
        var spawnedShip = event.ship;
        if (!spawnedShip.custom.hasJoinedBefore)
        {
          spawnedShip.custom.hasJoinedBefore = true;
          echo("\n[[bi;#FFE600;]"+spawnedShip.name+"][[bi;#C600FF;] joined the game.]")
        }
        
        for (let index in BAN_LIST) // kicks banned players FIRST to skip all other resource demanding spawn logic
        {
          if (spawnedShip.name == BAN_LIST[index])
          {
            echo("\nJoin attempt blocked from "+spawnedShip.name)
            spawnedShip.gameover({})
          }
        }
        if (spawnedShip.custom) {
            if (spawnedShip.type === SHIP_SPECTATOR) {
                spawnedShip.custom.duel_is_spectator = true;
            } else {
                spawnedShip.custom.duel_is_spectator = false;
                if (shipTypes.indexOf(spawnedShip.type) >= 0) {
                    spawnedShip.custom.duel_selected_ship = spawnedShip.type;
                } else {
                    spawnedShip.custom.duel_selected_ship = SHIP_REVAMP;
                }
            }
 
 
            // Players who died in arena state rejoin the SAME arena after respawning.
            spawnedShip.custom.duel_rejoin_arena = spawnedShip.custom.duel_died_in_arena === true;
            spawnedShip.custom.duel_rejoin_idx = spawnedShip.custom.duel_died_arena_idx;
            spawnedShip.custom.duel_died_in_arena = false;
            spawnedShip.custom.duel_died_arena_idx = null;
 
            spawnedShip.custom.duel_in_arena = false;
            spawnedShip.custom.duel_arena_idx = null;
            spawnedShip.custom.duel_arena_enter_at = null;
            spawnedShip.custom.duel_arena_enter_deadline = null;
            spawnedShip.custom.duel_arena_enter_idx = null;
            spawnedShip.custom.duel_cycle_idx = null;
            spawnedShip.custom.duel_popup_until = 0; // tick hides any leftover popup
            spawnedShip.custom.duel_buttons_installed = false;
        }
        return;
    }
 
    if (event.name === "ship_destroyed" && event.ship) {
        var dead = event.ship;
 
        // Remember where they died so the respawn happens on the spot.
        if (dead.custom) {
            dead.custom.duel_respawn_pos = { x: dead.x, y: dead.y };
            // Remember whether (and in which arena) they were in arena state when they died.
            dead.custom.duel_died_in_arena = dead.custom.duel_in_arena === true;
            dead.custom.duel_died_arena_idx = dead.custom.duel_arena_idx;
        }
 
        // L = deaths, W = kills.
        ensureStats(dead).l++;
        var killer = event.killer;
        if (killer && killer.id !== dead.id) {
            ensureStats(killer).w++;
        }
 
        leaderboardDirty = true; // player died
        return;
    }
 
    if (event.name !== "ui_component_clicked" || !event.ship) return;
 
    var ship = event.ship;
    var buttonId = event.id;
 
    switch (buttonId) {
        case "duel_spectate":
            toggleSpectator(ship);
            break;
 
        case "duel_regen":
            regenerate(ship);
            break;
 
        case "duel_warp":
            warpToNextPlayer(ship, game);
            break;
 
        case "duel_arena":
            toggleArena(ship);
            break;
 
        case "duel_ship":
            cycleShip(ship);
            break;
 
        case "duel_hide_ui":
            toggleUI(ship);
            break;
    }
};
 
