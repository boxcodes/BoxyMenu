// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Boxy. Modified from iiDk's MIT-licensed Quest menu; see THIRD_PARTY_NOTICES.md.
// BoxyMenu, adapted from the original open-source Quest menu by @goldentrophy / @crimsoncauldron
// Warning: Ugly code. I hate TypeScript.

declare const Il2Cpp: any;
declare const Java: any;
declare const console: any;
declare const XRNode: any;

const version = "1.5.9";
let boardMaterial = null;
let buttonClickDelay = 0.0;
let menu = null;
let reference = null;
let referenceCollider = null;

let leftPrimary = false;
let leftSecondary = false;

let rightPrimary = false;
let rightSecondary = false;

let leftGrab = false;
let rightGrab = false;

let leftTrigger = false;
let rightTrigger = false;

let deltaTime = 0.0;
let time = 0.0;
let frameCount = 0;

let buttonSound = 8;
let LerpMenu = false;
let menuscale = 1;

let previousGhostKey = false;
let previousInvisKey = false;
let previousNoclipKey = false;
let perviousTeleportKey = false;

let walkPos = null;
let walkNormal = null;

let previousDash = false;

let closePosition = null;
let tagGunDelay = 0.0;
let idGunDelay = 0.0;
let playerInfoGunDelay = 0.0;
let idCopyGunDelay = 0.0;
let splashDelay = 0.0;
let lagGunDelay = 0.0;

let lastTime = 0.0;
let oldSlide = null;

let leftPlatform = null;
let rightPlatform = null;

let checkpoint = null;
let positions = [];

let lineRenderHolder = null;
let isLineRenderQueued = false;
let linePool = []; // retained for compatibility with older menu features
let cosmeticLinePool = [], casualLinePool = [], nearestLinePool = [];
let cubePool = [], cuboidPool = [], spherePool = [], capsulePool = [];

let lvT = null;
let rvT = null;

let buttonNotifications: boolean = true;
let enabledRecent: boolean = false;

let highPunchPower = false;

let espCollide = false;

let bgColor: [number, number, number, number] = [1.0, 0.5, 0.0, 1.0];
let textColor: [number, number, number, number] = [1.0, 0.7450981, 0.4901961, 1.0];

let buttonColor: [number, number, number, number] = [0.666, 0.333, 0.0, 1.0];
let buttonPressedColor: [number, number, number, number] = [0.333, 0.150, 0.0, 1.0];

let menuName: string = "<b>BoxyMenu</b> V1.5.9";
let themeIndex = 0;
let buttonIndex = 0;
let favoriteColor = 2;

let currentNotification: string = "";
let notifactionResetTime: number = 0;

console.log(`
 .==================================================.
 |                                                  |
 |              B O X Y M E N U                    |
 |                  Q U E S T                       |
 |                                                  |
 '=================================================='
`);
console.log("[BoxyMenu] waiting for the game...");
Il2Cpp.perform(() => {
    console.log("[BoxyMenu] startup began");
    const images = {
        "Assembly-CSharp": Il2Cpp.domain.assembly("Assembly-CSharp").image,
        "UnityEngine.CoreModule": Il2Cpp.domain.assembly("UnityEngine.CoreModule").image,
        "UnityEngine.PhysicsModule": Il2Cpp.domain.assembly("UnityEngine.PhysicsModule").image,
        "UnityEngine.UIModule": Il2Cpp.domain.assembly("UnityEngine.UIModule").image,
        "UnityEngine.UI": Il2Cpp.domain.assembly("UnityEngine.UI").image,
        "UnityEngine.TextRenderingModule": Il2Cpp.domain.assembly("UnityEngine.TextRenderingModule").image,
        "PhotonUnityNetworking": Il2Cpp.domain.assembly("PhotonUnityNetworking").image,
        "Unity.TextMeshPro": Il2Cpp.domain.assembly("Unity.TextMeshPro").image,
    };

    const AssemblyCSharp = images["Assembly-CSharp"];
    const UnityEngineCore = images["UnityEngine.CoreModule"];
    const UnityEnginePhysics = images["UnityEngine.PhysicsModule"];
    const UnityEngineUI = images["UnityEngine.UI"];
    const UnityEngineUIModule = images["UnityEngine.UIModule"];
    const UnityEngineTextRendering = images["UnityEngine.TextRenderingModule"];
    const PhotonUnityNetworking = images["PhotonUnityNetworking"];
    const UnityTextMeshPro = images["Unity.TextMeshPro"];

    const ControllerInputPoller = AssemblyCSharp.class("ControllerInputPoller").field("instance").value;
    const GorillaTaggerClass = AssemblyCSharp.class("GorillaTagger");
    const GTPlayerClass = AssemblyCSharp.class("GorillaLocomotion.GTPlayer");
    const VRRig = AssemblyCSharp.class("VRRig");
    const MonkeAgent = AssemblyCSharp.class("MonkeAgent");
    const GorillaParentClass = AssemblyCSharp.class("GorillaParent");
    const NetworkSystemClass = AssemblyCSharp.class("NetworkSystem");
    const GorillaReportButton = AssemblyCSharp.class("GorillaReportButton");
    const GameMode = AssemblyCSharp.class("GorillaGameModes.GameMode");
    const GorillaVelocityTracker = AssemblyCSharp.class("GorillaLocomotion.Climbing.GorillaVelocityTracker");
    const PhotonNetwork = PhotonUnityNetworking.class("Photon.Pun.PhotonNetwork");
    const RpcTarget = PhotonUnityNetworking.class("Photon.Pun.RpcTarget");

    const GameObject = UnityEngineCore.class("UnityEngine.GameObject");
    const Object = UnityEngineCore.class("UnityEngine.Object");
    const SystemObject = Il2Cpp.corlib.class("System.Object");
    const Thread = Il2Cpp.corlib.class("System.Threading.Thread");
    const Vector3 = UnityEngineCore.class("UnityEngine.Vector3");
    const Quaternion = UnityEngineCore.class("UnityEngine.Quaternion");
    const Time = UnityEngineCore.class("UnityEngine.Time");
    const Resources = UnityEngineCore.class("UnityEngine.Resources");
    const Material = UnityEngineCore.class("UnityEngine.Material");
    const Renderer = UnityEngineCore.class("UnityEngine.Renderer");
    const Shader = UnityEngineCore.class("UnityEngine.Shader");
    const Color = UnityEngineCore.class("UnityEngine.Color");
    const RectTransform = UnityEngineCore.class("UnityEngine.RectTransform");
    const LineRenderer = UnityEngineCore.class("UnityEngine.LineRenderer");
    const PlayerPrefs = UnityEngineCore.class("UnityEngine.PlayerPrefs");

    const MeshCollider = UnityEnginePhysics.class("UnityEngine.MeshCollider");
    const BoxCollider = UnityEnginePhysics.class("UnityEngine.BoxCollider");
    const SphereCollider = UnityEnginePhysics.class("UnityEngine.SphereCollider");
    const CapsuleCollider = UnityEnginePhysics.class("UnityEngine.CapsuleCollider");
    const Collider = UnityEnginePhysics.class("UnityEngine.Collider");
    const Rigidbody = UnityEnginePhysics.class("UnityEngine.Rigidbody");
    const Physics = UnityEnginePhysics.class("UnityEngine.Physics");
    const Ray = UnityEngineCore.class("UnityEngine.Ray");
    const RaycastHit = UnityEnginePhysics.class("UnityEngine.RaycastHit");

    const Canvas = UnityEngineUIModule.class("UnityEngine.Canvas");
    const CanvasScaler = UnityEngineUI.class("UnityEngine.UI.CanvasScaler");
    const GraphicRaycaster = UnityEngineUI.class("UnityEngine.UI.GraphicRaycaster");
    const Text = UnityEngineUI.class("UnityEngine.UI.Text");
    const Font = UnityEngineTextRendering.class("UnityEngine.Font");

    const TextMeshPro = UnityTextMeshPro.class("TMPro.TextMeshPro");

    // Player Info Gun speech is synthesized inside the menu by eSpeak (src/tts.js),
    // so it needs no Android TTS engine or Java bridge. It plays through the Soundboard path.
    let playerInfoSpeechPending = "";
    let playerInfoMessage = "";
    let playerInfoGunPreviousTrigger = false;
    let idCopyGunPreviousTrigger = false;

    function speakPlayerInfo(text: string) {
        playerInfoSpeechPending = text;
    }

    const GorillaTagger = GorillaTaggerClass.field("_instance").value;
    const GorillaParent = GorillaParentClass.field("instance").value;
    const MonkeAgentInst = MonkeAgent.field("instance").value;
    const NetworkSystem = NetworkSystemClass.field("Instance").value;
    const rigidbody = GorillaTagger.field("<rigidbody>k__BackingField").value;

    const LocalRig = GorillaTagger.field("offlineVRRig").value;
    const GTPlayer = GTPlayerClass.field("_instance").value;
    const GorillaComputer = Il2Cpp.domain.assembly("Assembly-CSharp").image.class("GorillaNetworking.GorillaComputer").field("instance").value;

    const UberShader = Shader.method("Find").invoke(Il2Cpp.string("GorillaTag/UberShader"));
    const TextShader = Shader.method("Find").invoke(Il2Cpp.string("GUI/Text Shader"));

    const GorillaSurfaceOverride = AssemblyCSharp.class("GorillaSurfaceOverride");

    const zeroVector = Vector3.field("zeroVector").value;
    const oneVector = Vector3.field("oneVector").value;
    const identityQuaternion = Quaternion.field("identityQuaternion").value;

    const leftHandTransform = GorillaTagger.field("leftHandTransform").value;
    const rightHandTransform = GorillaTagger.field("rightHandTransform").value;
    const headCollider = GorillaTagger.field("headCollider").value;
    const bodyCollider = GorillaTagger.field("bodyCollider").value;

    const punchLastLeft = [zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector];
    const punchLastRight = [zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector];

    let LPrev = Vector3.field("zeroVector").value;
    let RPrev = Vector3.field("zeroVector").value;
    let LVel = Vector3.field("zeroVector").value;
    let RVel = Vector3.field("zeroVector").value;
    let AvgVel = Vector3.field("zeroVector").value;

    let righthand = false;

    const arial = Resources
        .method("GetBuiltinResource", 1)
        .inflate(Font)
        .invoke(Il2Cpp.string("Arial.ttf"));

    function Destroy(object) {
        Object.method("Destroy", 1).invoke(object);
    }

    function getComponent(obj: any, type) {
        return obj.method("GetComponent", 1).inflate(type).invoke();
    }

    function getComponentInParent(obj: any, type) {
        return obj.method("GetComponentInParent", 0).inflate(type).invoke();
    }

    function addComponent(obj: any, type) {
        return obj.method("AddComponent", 1).inflate(type).invoke();
    }

    function getOrAddComponent(obj: any, type) {
        let returnType = getComponent(obj, type);
        if (returnType != null && returnType != undefined) {
            return returnType
        }
        return addComponent(obj, type);
    }

    function getObject(obj) {
        return GameObject.method("Find", 1).invoke(Il2Cpp.string(obj));
    }

    function playerIsLocal(player) {
        return player.method("get_isLocal").invoke();
    }

    function setPlayerName(name) {
        GorillaComputer.field("currentName").value = Il2Cpp.string(name);
        GorillaComputer.field("savedName").value = Il2Cpp.string(name);

        PlayerPrefs.method("SetString").invoke(Il2Cpp.string("playerName"), Il2Cpp.string(name))
        PlayerPrefs.method("Save").invoke();

        PhotonNetwork.method("get_LocalPlayer").invoke().method("set_NickName").invoke(Il2Cpp.string(name));
    }

    // object[] RPC arguments must be boxed; raw JS values and references are not valid objects
    function boxFloat(value: number) {
        const single = Il2Cpp.corlib.class("System.Single");
        const data = Memory.alloc(4);
        data.writeFloat(value);
        return new Il2Cpp.ValueType(data, single.type).box();
    }

    function boxBool(value: boolean) {
        const boolean = Il2Cpp.corlib.class("System.Boolean");
        const data = Memory.alloc(1);
        data.writeU8(value ? 1 : 0);
        return new Il2Cpp.ValueType(data, boolean.type).box();
    }

    function sendSplash(hand) {
        const myRig = GorillaTagger.method("get_myVRRig").invoke();
        if (myRig.isNull()) return;

        const objectArray = Il2Cpp.array(SystemObject, [
            hand.method("get_position").invoke().box(),
            hand.method("get_rotation").invoke().box(),
            boxFloat(1.0), boxFloat(0.5), boxBool(true), boxBool(false)
        ]);
        myRig.method("SendRPC", 3).overload("System.String", "Photon.Pun.RpcTarget", "System.Object[]")
            .invoke(Il2Cpp.string("RPC_PlaySplashEffect"), 0, objectArray);
    }

    function setPlayerColor(color) {
        PlayerPrefs.method("SetFloat").invoke(Il2Cpp.string("redValue"), color[0]);
        PlayerPrefs.method("SetFloat").invoke(Il2Cpp.string("greenValue"), color[1]);
        PlayerPrefs.method("SetFloat").invoke(Il2Cpp.string("blueValue"), color[2]);
        PlayerPrefs.method("Save").invoke();

        sendPlayerColor(color);
    }

    function sendPlayerColor(color) {
        GorillaTagger.method("UpdateColor").invoke(color[0], color[1], color[2]);
        const objectArray = Il2Cpp.array(SystemObject, [
            boxFloat(color[0]),
            boxFloat(color[1]),
            boxFloat(color[2])
        ]);

        const myVRRig = GorillaTagger.method("get_myVRRig").invoke();
        if (myVRRig.isNull()) return;
        const method = myVRRig.method("SendRPC", 3).overload(
            "System.String",
            "Photon.Pun.RpcTarget",
            "System.Object[]");

        method.invoke(Il2Cpp.string("RPC_InitializeNoobMaterial"), 0, objectArray);
    }

    let rgbDelay = 0;

    function getTransform(obj: any) {
        return obj.method("get_transform").invoke();
    }

    function world2Player(position) {
        position = Vector3.method("op_Subtraction", 2).invoke(position, getTransform(bodyCollider).method("get_position").invoke());
        position = Vector3.method("op_Addition", 2).invoke(position, getTransform(GorillaTagger).method("get_position").invoke());
        return position;
    }

    function teleportPlayer(position) {
        GTPlayer.method("TeleportTo", 3).invoke(world2Player(position), getTransform(GTPlayer).method("get_rotation").invoke(), false);
    }

    function sendAllOutgoing() {
        MonkeAgentInst.field("rpcErrorMax").value = Number.MAX_SAFE_INTEGER;
        MonkeAgentInst.field("rpcCallLimit").value = Number.MAX_SAFE_INTEGER;
        MonkeAgentInst.field("logErrorMax").value = Number.MAX_SAFE_INTEGER;
        PhotonNetwork.method("set_MaxResendsBeforeDisconnect").invoke(Number.MAX_SAFE_INTEGER);
        PhotonNetwork.method("set_QuickResends").invoke(Number.MAX_SAFE_INTEGER);
        PhotonNetwork.method("SendAllOutgoingCommands").invoke();
    }

    function serialize() {
        PhotonNetwork.method("RunViewUpdate").invoke();
    }

    function renderMenuText(
        canvasObject,
        text: string = "",
        color: [number, number, number, number] = [1, 1, 1, 1],
        pos = zeroVector,
        size = oneVector
    ) {
        const title = addComponent(createObject(zeroVector, identityQuaternion, oneVector, 3, [0, 0, 0, 0], getTransform(canvasObject)), Text);
        title.method("set_text").invoke(Il2Cpp.string(text));
        title.method("set_font").invoke(arial);
        title.method("set_fontSize").invoke(1);
        title.method("set_color").invoke(color);
        if (color === textColor && isRainbow(2)) rainbowTexts.push(title);
        title.method("set_fontStyle").invoke(2);
        title.method("set_alignment").invoke(4);
        title.method("set_resizeTextForBestFit").invoke(true);
        title.method("set_resizeTextMinSize").invoke(0);

        const rectTransform = getComponent(title, RectTransform);
        rectTransform.method("set_sizeDelta").invoke(size);
        rectTransform.method("set_position").invoke(pos);
        rectTransform.method("set_rotation").invoke(Quaternion.method("Euler").invoke(180.0, 90.0, 90.0))
    }

    function createMaterial(shader) {
        const material = Material.new();
        return Material.method("CreateWithShader").invoke(material, shader);
    }

    const materialCache: { [key: string]: any } = {};
    function keep(asset: any) {
        asset.method("set_hideFlags").invoke(61); // HideAndDontSave
        asset.ref(false); // and stop the garbage collector taking it
    }

    // Custom menu colours: -1 keeps the theme's colour, the last choice is rainbow
    const palette: [string, [number, number, number, number]][] = [
        ["Red", [0.8, 0.05, 0.05, 1]], ["Orange", [1, 0.45, 0, 1]], ["Yellow", [1, 0.85, 0, 1]], ["Green", [0.05, 0.6, 0.1, 1]],
        ["Cyan", [0, 0.7, 0.8, 1]], ["Blue", [0.05, 0.2, 0.8, 1]], ["Purple", [0.45, 0.1, 0.75, 1]], ["Pink", [1, 0.35, 0.65, 1]],
        ["White", [1, 1, 1, 1]], ["Grey", [0.3, 0.3, 0.3, 1]], ["Black", [0.02, 0.02, 0.02, 1]]
    ];
    const colorParts = ["BG Color", "Button Color", "Text Color"];
    let colorChoice = [-1, -1, -1];
    const rainbowMaterials: any[] = [null, null];
    let rainbowTexts: any[] = [];

    function isRainbow(part: number) {
        return colorChoice[part] == palette.length;
    }

    function applyColors() {
        const picked = colorChoice.map(c => c >= 0 && c < palette.length ? palette[c][1] : null);
        if (picked[0]) bgColor = picked[0];
        if (picked[1]) {
            buttonColor = picked[1];
            buttonPressedColor = picked[1].map((v, i) => i == 3 ? 1 : v > 0.1 ? v * 0.45 : v + 0.25) as [number, number, number, number];
        }
        if (picked[2]) textColor = picked[2];
    }

    function cycleColor(part: number) {
        colorChoice[part] = colorChoice[part] >= palette.length ? -1 : colorChoice[part] + 1;
        const choice = colorChoice[part];
        if (choice == -1) {
            // run the theme button once without moving to another theme
            themeIndex = (themeIndex + 10) % 11;
            getIndex("Change Menu Theme").method();
        }
        applyColors();
        sendNotification(colorParts[part] + ": " + (choice < 0 ? "Theme" : isRainbow(part) ? "Rainbow" : palette[choice][0]));
        reloadMenu();
    }

    function updateRainbowMenu() {
        if (menu == null || frameCount % 3 != 0 || !colorChoice.some((_, i) => isRainbow(i))) return;
        const color = rainbowColor();
        rainbowMaterials.forEach((m, i) => { if (m && isRainbow(i)) m.method("set_color").invoke(color); });
        if (isRainbow(2)) rainbowTexts.forEach(t => t.method("set_color").invoke(color));
    }

    function rainbowMaterial(part: number): any {
        if (!rainbowMaterials[part] || !Object.method("op_Implicit").invoke(rainbowMaterials[part])) {
            const material = Material.alloc();
            material.method(".ctor", 1).overload("UnityEngine.Shader").invoke(UberShader);
            keep(material);
            rainbowMaterials[part] = material;
        }
        return rainbowMaterials[part];
    }

    function sharedMaterial(color: number[]): any {
        if (color === bgColor && isRainbow(0)) return rainbowMaterial(0);
        if (color === buttonColor && isRainbow(1)) return rainbowMaterial(1);
        const key = color.join();
        if (!materialCache[key] || !Object.method("op_Implicit").invoke(materialCache[key])) {
            const result = Material.alloc();
            result.method(".ctor", 1).overload("UnityEngine.Shader").invoke(UberShader);
            result.method("set_color").invoke(color);
            keep(result);
            materialCache[key] = result;
        }
        return materialCache[key];
    }

    // Platform position and size are now consistent in every room.
    function platformPosition(hand: any): any {
        const p = hand.method("get_position").invoke() as any;
        return [p.field("x").value, p.field("y").value - 0.06, p.field("z").value];
    }

    function platformSize(): [number, number, number] {
        return [0.05, 0.22, 0.3];
    }

    function createObject(
        pos = zeroVector,
        rot = identityQuaternion,
        scale = oneVector,
        primitiveType: number = 3,
        colorArr: [number, number, number, number] = [1, 1, 1, 1],
        parent = null
    ) {
        const obj = GameObject.method("CreatePrimitive").invoke(primitiveType);

        const renderer = getComponent(obj, Renderer);

        if (colorArr[3] == 0) {
            renderer.method("set_enabled").invoke(false);
        } else {
            renderer.method("set_sharedMaterial").invoke(sharedMaterial(colorArr));
        }

        const transform = getTransform(obj);
        if (parent != null) {
            transform.method("SetParent", 2).invoke(parent, false);
        }

        transform.method("set_position").invoke(pos);
        transform.method("set_rotation").invoke(rot);
        transform.method("set_localScale").invoke(scale);

        return obj;
    }

    function sendNotification(NotificationText: string = "", requiresReload: boolean = true, clearTime: number = 5) {
        const isOld = (currentNotification == NotificationText);
        notifactionResetTime = time + clearTime;
        currentNotification = NotificationText;
        if (requiresReload && !isOld)
            reloadMenu();
    }

    function renderMenu() {
        rainbowTexts = [];
        applyColors();
        menu = createObject(zeroVector, identityQuaternion, [0.1, 0.3, 0.3825], 3, [0, 0, 0, 0]);
        Destroy(getComponent(menu, BoxCollider))

        const menuBackground = createObject([0.1, 0, 0], identityQuaternion, [0.1, 1, 1], 3, bgColor, getTransform(menu))
        Destroy(getComponent(menuBackground, BoxCollider))

        const canvasObject = createObject(zeroVector, identityQuaternion, oneVector, 3, [0, 0, 0, 0], getTransform(menu));
        const canvas = addComponent(canvasObject, Canvas);
        Destroy(getComponent(canvasObject, BoxCollider))

        const canvasScaler = addComponent(canvasObject, CanvasScaler);
        addComponent(canvasObject, GraphicRaycaster);
        canvas.method("set_renderMode").invoke(2);
        canvasScaler.method("set_dynamicPixelsPerUnit").invoke(400.0);

        renderMenuText(canvasObject, menuName + `<color=grey>[</color><color=white>${currentPage + 1}</color><color=grey>]</color>`, textColor, [0.112, 0, 0.175], [1, 0.1]);

        if (time > notifactionResetTime)
            currentNotification = "";
        renderMenuText(canvasObject, currentNotification, textColor, [0.112, 0, 0.275], [1, 0.1]);

        const disconnectButton = createObject([0.1, 0.0, 0.225], identityQuaternion, [0.09, 0.9, 0.08], 3, buttonColor, getTransform(menu));
        disconnectButton.method("set_name").invoke(Il2Cpp.string("@Disconnect"));

        addComponent(disconnectButton, GorillaReportButton);
        getComponent(disconnectButton, BoxCollider).method("set_isTrigger").invoke(true);
        renderMenuText(canvasObject, "Disconnect", textColor, [0.112, 0, 0.225], [1, 0.1]);

        const returnButton = createObject([0.1, -0.175, -0.225], identityQuaternion, [0.09, 0.09, 0.09], 3, buttonColor, getTransform(menu));
        returnButton.method("set_name").invoke(Il2Cpp.string("@GlobalReturn"));

        addComponent(returnButton, GorillaReportButton);
        getComponent(returnButton, BoxCollider).method("set_isTrigger").invoke(true);
        renderMenuText(canvasObject, "<", textColor, [0.112, -0.175, -0.225], [1, 0.1]);

        {
            const pageButton = createObject([0.1, 0.2, 0], identityQuaternion, [0.09, 0.2, 0.9], 3, buttonColor, getTransform(menu));
            pageButton.method("set_name").invoke(Il2Cpp.string("@PreviousPage"));

            addComponent(pageButton, GorillaReportButton);
            getComponent(pageButton, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, "<", textColor, [0.112, 0.2, 0], [1, 0.1]);
        }

        {
            const pageButton = createObject([0.1, -0.2, 0], identityQuaternion, [0.09, 0.2, 0.9], 3, buttonColor, getTransform(menu));
            pageButton.method("set_name").invoke(Il2Cpp.string("@NextPage"));

            addComponent(pageButton, GorillaReportButton);
            getComponent(pageButton, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, ">", textColor, [0.112, -0.2, 0], [1, 0.1]);
        }

        let i = 0;
        const targetMods = buttons[currentCategory]
            .slice(currentPage * 8)
            .slice(0, 8);
        
        const favorited = [];
        buttons[11].forEach((buttonData) => {
            if (buttonData.buttonText != "Exit Favorite Mods")
                favorited.push(buttonData.buttonText);
        });
        const favTextColor: [number, number, number, number] = [
            Math.max( Math.min(textColor[0] + (favoriteColor == 0 ? (+1.0) : 0.2), 1), 0 ),
            Math.max( Math.min(textColor[1] + (favoriteColor == 1 ? (-0.1) : (favoriteColor == 0 ? (-0.1) : 0.2)), 1), 0 ),
            Math.max( Math.min(textColor[2] + (favoriteColor == 2 ? (-0.1) : (favoriteColor == 0 ? (-0.2) : 0.2)), 1), 0 ),
            Math.max( Math.min(textColor[3] + (favoriteColor == 3 ? (-0.7) : 0.0), 1), 0 )
        ]
        
        targetMods.forEach((buttonData, index) => {
            const button = createObject([0.105, 0, 0.13 - (i * 0.04)], identityQuaternion, [0.09, 0.9, 0.08], 3, buttonColor, getTransform(menu));
            button.method("set_name").invoke(Il2Cpp.string("@" + buttonData.buttonText));

            addComponent(button, GorillaReportButton);
            getComponent(button, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, buttonData.buttonText, favorited.includes(buttonData.buttonText) ? favTextColor : textColor, [0.112, 0, 0.13 - (i * 0.04)], [1, 0.1]);
            updateButtonColor(button, buttonData);
            i++;
        });
        getTransform(menu).method("set_localScale").invoke(Vector3.method("op_Multiply").invoke(Vector3.method("op_Multiply").invoke(getTransform(menu).method("get_localScale").invoke(), GTPlayer.field("nativeScale").value), menuscale));
        recenterMenu();
    }

    function renderReference() {
        if (righthand) {
            reference = createObject(zeroVector, identityQuaternion, [0.01, 0.01, 0.01], 0, bgColor, leftHandTransform)
            referenceCollider = getComponent(reference, Collider);

            getTransform(reference).method("set_localPosition").invoke([0.01, -0.117, 0.05]);
            reference.method("set_layer").invoke(2);
            addComponent(reference, Rigidbody).method("set_isKinematic").invoke(true);
        }
        else {
            reference = createObject(zeroVector, identityQuaternion, [0.01, 0.01, 0.01], 0, bgColor, rightHandTransform)
            referenceCollider = getComponent(reference, Collider);

            getTransform(reference).method("set_localPosition").invoke([0.01, -0.117, 0.05]);
            reference.method("set_layer").invoke(2);
            addComponent(reference, Rigidbody).method("set_isKinematic").invoke(true);
        }
    }
    
    function toggleFavorite(info: ButtonInfo) {
        let exists = false;
        for (let index = 0; index < buttons[11].length; index++) {
            const mod = buttons[11][index];
            if (mod.buttonText == info.buttonText)
            {
                exists = true;
                break;
            }
        }
        if (exists) {
            if (info.buttonText == "Exit Favorite Mods")
                return;
            for (let index = 0; index < buttons[11].length; index++) {
                const mod = buttons[11][index];
                if (mod.buttonText == info.buttonText)
                {
                    buttons[11].splice(index, 1);
                    break;
                }
            }
        } else {
            if (info.buttonText == "Exit Favorite Mods")
                return;
            buttons[11].push(info);
        }
    }
    function loadEnabled() {
        buttons[12].splice(1);
        buttons.forEach((buttonList, index) => {
            if (index != 12 && index != 11) {
                buttonList.forEach(button => {
                    if (button.enabled)
                        buttons[12].push(button);
                });
            }
        });
    }

    let gunLocked = false;
    let lockTarget = null;
    let GunPointer = null;
    let GunLine = null;
    const PhotonView = PhotonUnityNetworking.class("Photon.Pun.PhotonView");

    // Stands in for the C# OnHit?.Invoke(target.Owner): put whatever the gun should do to a hit player here
    function onHit(player: any) {
        const nick = player.method("get_NickName").invoke();
        sendNotification(nick.isNull() ? "Hit a player" : nick.content);
    }

    function renderGun(overrideLayerMask = null) {
        const StartPosition = rightHandTransform.method("get_position").invoke();
        const Direction = rightHandTransform.method("get_forward").invoke();

        const DirectionDivided = Vector3.method("op_Division").invoke(Direction, 4);
        const rayStartPosition = Vector3.method("op_Addition").invoke(StartPosition, DirectionDivided);

        const layerMask = overrideLayerMask || -3180559;

        const hits = Physics.method("RaycastAll", 4).invoke(
            rayStartPosition,
            Direction,
            512.0,
            layerMask
        );

        let finalDistance = Infinity;
        let finalRay = null;
        for (const hit of hits) {
            const distance = Vector3.method("Distance").invoke(hit.method("get_point").invoke(), StartPosition);
            if (distance < finalDistance) {
                finalRay = hit;
                finalDistance = distance;
            }
        }

        let EndPosition;
        if (gunLocked) {
            EndPosition = getTransform(lockTarget).method("get_position").invoke();
        } else if (finalRay) {
            EndPosition = finalRay.method("get_point").invoke();
        } else {
            // pointing at open sky: nothing was hit, so the beam just runs out far ahead
            EndPosition = Vector3.method("op_Addition").invoke(StartPosition, Vector3.method("op_Multiply").invoke(Direction, 512));
        }

        if (Vector3.method("op_Equality").invoke(EndPosition, zeroVector)) {
            const farDirection = Vector3.method("op_Multiply").invoke(Direction, 512);
            EndPosition = Vector3.method("op_Addition").invoke(StartPosition, farDirection);
        }

        if (GunPointer == null) {
            GunPointer = createObject(EndPosition, identityQuaternion, [0.1, 0.1, 0.1], 0, [1, 1, 1, 1]);
        }

        GunPointer.method("SetActive").invoke(true);
        const pointerTransform = getTransform(GunPointer);
        pointerTransform.method("set_position").invoke(EndPosition);

        const PointerRenderer = getComponent(GunPointer, Renderer);
        const material = PointerRenderer.method("get_material").invoke();

        material.method("set_shader").invoke(TextShader);

        const pointerColor = (gunLocked || rightTrigger) ? buttonPressedColor : buttonColor;
        material.method("set_color").invoke(pointerColor);

        const collider = getComponent(GunPointer, Collider);
        if (collider != null) {
            Destroy(collider);
        }

        if (GunLine == null) {
            const lineObj = createObject(zeroVector, identityQuaternion, oneVector, 0, [0, 0, 0, 0]);
            GunLine = addComponent(lineObj, LineRenderer);
        } else {
            GunLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
        }

        const lineMaterial = GunLine.method("get_material").invoke();
        lineMaterial.method("set_shader").invoke(TextShader);

        GunLine.method("set_startColor").invoke(bgColor);
        GunLine.method("set_endColor").invoke(bgColor);

        const lineWidth = 0.025;
        GunLine.method("set_startWidth").invoke(lineWidth);
        GunLine.method("set_endWidth").invoke(lineWidth);

        GunLine.method("set_positionCount").invoke(2);
        GunLine.method("set_useWorldSpace").invoke(true);

        GunLine.method("set_numCapVertices").invoke(10);

        GunLine.method("SetPosition").invoke(0, StartPosition);
        GunLine.method("SetPosition").invoke(1, EndPosition);

        if (rightTrigger || gunLocked) {
            const Step = 10;
            GunLine.method("set_positionCount").invoke(Step);
            GunLine.method("SetPosition").invoke(0, StartPosition);

            for (let i = 1; i < (Step - 1); i++) {
                const t = i / (Step - 1);
                const Position = Vector3.method("Lerp").invoke(StartPosition, EndPosition, t);

                const randomValue = Math.random();
                let offset = zeroVector;

                if (randomValue > 0.75) {
                    offset = [
                        (Math.random() * 0.2) - 0.1,
                        (Math.random() * 0.2) - 0.1,
                        (Math.random() * 0.2) - 0.1
                    ];
                }

                const finalPosition = Vector3.method("op_Addition").invoke(Position, offset);
                GunLine.method("SetPosition").invoke(i, finalPosition);
            }

            GunLine.method("SetPosition").invoke(Step - 1, EndPosition);
        }

        return { ray: finalRay, gunPointer: GunPointer };
    }

    function recenterMenu() {
        const menuTransform = getTransform(menu);
        let targetPos, targetRot;

        if (righthand) {
            targetPos = rightHandTransform.method("get_position").invoke();
            targetRot = rightHandTransform.method("get_rotation").invoke();
            targetRot = Quaternion.method("op_Multiply").invoke(targetRot, Quaternion.method("Euler").invoke(0, 0, 180));
        } else {
            targetPos = leftHandTransform.method("get_position").invoke();
            targetRot = leftHandTransform.method("get_rotation").invoke();
            targetRot = Quaternion.method("op_Multiply").invoke(targetRot, Quaternion.method("Euler").invoke(0, 0, 0));
        }

        if (LerpMenu) {
            const menuPos = menuTransform.method("get_position").invoke();
            const distance = Vector3.method("Distance").invoke(menuPos, zeroVector);
            if (distance < 1) {
                menuTransform.method("set_position").invoke(targetPos);
                menuTransform.method("set_rotation").invoke(targetRot);
            } else {
                const newPos = Vector3.method("Lerp").invoke(menuPos, targetPos, deltaTime * 15);
                menuTransform.method("set_position").invoke(newPos);
                const newRot = Quaternion.method("Slerp").invoke(menuTransform.method("get_rotation").invoke(), targetRot, deltaTime * 15);
                menuTransform.method("set_rotation").invoke(newRot);
            }
        } else {
            menuTransform.method("set_position").invoke(targetPos);
            menuTransform.method("set_rotation").invoke(targetRot);
        }
    }

    function reloadMenu() {
        if (menu != null) {
            Object.method("Destroy", 1).invoke(menu);
            menu = null;
        }
    }

    function updateButtonColor(button, buttonData) {
        const RendererClass = Il2Cpp.domain
            .assembly("UnityEngine.CoreModule")
            .image
            .class("UnityEngine.Renderer");

        const renderer = getComponent(button, RendererClass);
        if (!renderer) {
            return;
        }

        renderer.method("set_sharedMaterial").invoke(sharedMaterial(buttonData.enabled ? buttonPressedColor : buttonColor));
    }

    function playButtonSound() {
        LocalRig.method("PlayHandTapLocal").invoke(buttonSound, false, 0.3);
        if (righthand) {
            GorillaTagger.method("StartVibration").invoke(true, 0.5, 0.075);
        }
        else {
            GorillaTagger.method("StartVibration").invoke(false, 0.5, 0.075);
        }
    }

    function toggleColliders(enabled) {
        const meshColliders = Object.method("FindObjectsOfType").inflate(MeshCollider).invoke();

        for (let i = 0; i < meshColliders.length; i++) {
            const meshCollider = meshColliders.get(i);
            meshCollider.method("set_enabled").invoke(enabled);
        }
    }

    interface ButtonInfoConfig {
        buttonText: string;
        method?: () => void;
        enableMethod?: () => void;
        disableMethod?: () => void;
        isTogglable?: boolean;
        toolTip?: string;
        enabled?: boolean;
    }

    class ButtonInfo {
        buttonText: string;
        method?: () => void;
        enableMethod?: () => void;
        disableMethod?: () => void;
        isTogglable: boolean;
        toolTip?: string;
        enabled: boolean;

        constructor(config: ButtonInfoConfig) {
            this.buttonText = config.buttonText;
            this.method = config.method;
            this.enableMethod = config.enableMethod;
            this.disableMethod = config.disableMethod;
            this.isTogglable = config.isTogglable ?? true;
            this.toolTip = config.toolTip ?? null;
            this.enabled = config.enabled ?? false;
        }
    }

    const flySpeeds = [10, 25, 40, 60, 100];
    let flySpeed = 25;

    let currentCategory = 0;
    let currentPage = 0;

    // Player visual trackers. Each mode owns its pool so simultaneous toggles
    // remain independent. Geometry is updated every LateUpdate for smooth tracking.
    function ensureTrackerHolder() {
        if (lineRenderHolder == null) lineRenderHolder = GameObject.new("LineRender_Holder");
        return lineRenderHolder;
    }

    function hideTrackerLines(pool: any[]) {
        for (const line of pool) {
            try { line.method("get_gameObject").invoke().method("SetActive").invoke(false); } catch (_) { }
        }
    }

    function getTrackerLine(pool: any[]) {
        let line = pool.find(item => !item.method("get_gameObject").invoke().method("get_activeSelf").invoke());
        if (line != null) {
            line.method("get_gameObject").invoke().method("SetActive").invoke(true);
            return line;
        }

        const holder = ensureTrackerHolder();
        const lineObject = GameObject.new("Player_Tracer");
        getTransform(lineObject).method("set_parent").invoke(getTransform(holder));
        line = addComponent(lineObject, LineRenderer);
        const material = line.method("get_material").invoke();
        material.method("set_shader").invoke(TextShader);
        line.method("set_startWidth").invoke(0.025);
        line.method("set_endWidth").invoke(0.025);
        line.method("set_useWorldSpace").invoke(true);
        line.method("set_positionCount").invoke(2);
        try { line.method("set_numCapVertices").invoke(8); } catch (_) { }
        line.method("get_gameObject").invoke().method("set_layer").invoke(holder.method("get_layer").invoke());
        line.method("get_gameObject").invoke().method("SetActive").invoke(true);
        pool.push(line);
        return line;
    }

    function drawPlayerTracer(pool: any[], start: any, rig: any) {
        const line = getTrackerLine(pool);
        const color = rig.field("playerColor").value;
        line.method("set_startColor").invoke(color);
        line.method("set_endColor").invoke(color);
        line.method("SetPosition").invoke(0, start);
        line.method("SetPosition").invoke(1, getTransform(rig).method("get_position").invoke());
    }

    function hideTrackerShapes(pool: any[]) {
        for (const shape of pool) {
            try { shape.method("SetActive").invoke(false); } catch (_) { }
        }
    }

    function destroyTrackerShapes(pool: any[]) {
        for (const shape of pool) {
            try { Destroy(shape); } catch (_) { }
        }
        pool.splice(0, pool.length);
    }

    function getTrackerShape(pool: any[], primitive: number, scale: number[], colliderType: any) {
        let shape = pool.find(item => !item.method("get_activeSelf").invoke());
        if (shape == null) {
            const holder = ensureTrackerHolder();
            shape = GameObject.method("CreatePrimitive").invoke(primitive);
            getTransform(shape).method("set_parent").invoke(getTransform(holder));
            const renderer = getComponent(shape, Renderer);
            renderer.method("get_material").invoke().method("set_shader").invoke(TextShader);
            if (!espCollide) {
                const collider = getComponent(shape, colliderType);
                if (collider != null && !collider.isNull()) Destroy(collider);
            }
            pool.push(shape);
        }
        getTransform(shape).method("set_localScale").invoke(scale);
        shape.method("SetActive").invoke(true);
        return shape;
    }

    function updatePlayerShapeESP(pool: any[], primitive: number, scale: number[], colliderType: any) {
        hideTrackerShapes(pool);
        const vrrigs = GorillaParent.field("vrrigs").value;
        const total = vrrigs.method("get_Count").invoke();
        for (let i = 0; i < total; i++) {
            const rig = vrrigs.method("get_Item").invoke(i);
            if (rig == null || rig.isNull() || playerIsLocal(rig)) continue;
            const shape = getTrackerShape(pool, primitive, scale, colliderType);
            const transform = getTransform(shape);
            const playerTransform = getTransform(rig);
            transform.method("set_position").invoke(playerTransform.method("get_position").invoke());
            transform.method("set_rotation").invoke(playerTransform.method("get_rotation").invoke());
            getComponent(shape, Renderer).method("get_material").invoke()
                .method("set_color").invoke(rig.field("playerColor").value);
        }
    }

    let idGunButton: ButtonInfo = null;

    const buttons: ButtonInfo[][] = [
        [ // Main [0]
            new ButtonInfo({
                buttonText: "Settings",
                method: () => { currentCategory = 2; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the settings category."
            }),
            new ButtonInfo({
                buttonText: "Favorite Mods",
                method: () => { currentCategory = 11; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens your favorite mods."
            }),
            new ButtonInfo({
                buttonText: "Enabled Mods",
                method: () => { currentCategory = 12; currentPage = 0; loadEnabled() },
                isTogglable: false,
                toolTip: "Opens your enabled mods."
            }),
            new ButtonInfo({
                buttonText: "Movement Mods",
                method: () => { currentCategory = 3; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the movement category."
            }),
            new ButtonInfo({
                buttonText: "Fun Mods",
                method: () => { currentCategory = 4; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the fun category."
            }),
            new ButtonInfo({
                buttonText: "Advantage Mods",
                method: () => { currentCategory = 5; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the advantage category."
            }),
            new ButtonInfo({
                buttonText: "Rig Mods",
                method: () => { currentCategory = 6; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the rig category."
            }),
            new ButtonInfo({
                buttonText: "Misc Mods",
                method: () => { currentCategory = 7; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the misc category."
            }),
            new ButtonInfo({
                buttonText: "Visual Mods",
                method: () => { currentCategory = 8; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the visual category."
            }),
            new ButtonInfo({
                buttonText: "Overpowered Mods",
                method: () => { currentCategory = 9; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the op category."
            }),
            new ButtonInfo({
                buttonText: "Safety Mods",
                method: () => { currentCategory = 10; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the safety category."
            }),
            new ButtonInfo({
                buttonText: "Funny Mods",
                method: () => { currentCategory = 14; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the funny category."
            }),
            new ButtonInfo({
                buttonText: "Soundboard",
                method: () => { currentCategory = 15; currentPage = 0; refreshSounds() },
                isTogglable: false,
                toolTip: "Opens the soundboard."
            }),
            new ButtonInfo({
                buttonText: "Cosmetics",
                method: () => { currentCategory = 16; currentPage = 0; refreshCosmetics(true) },
                isTogglable: false,
                toolTip: "Opens custom cosmetics."
            }),
            new ButtonInfo({ buttonText: "Objects", method: () => { currentCategory = 17; currentPage = 0; refreshCosmetics(true); findGameObjects() }, isTogglable: false, toolTip: "Spawns objects." }),
            new ButtonInfo({ buttonText: "Players", method: () => openPlayers(), isTogglable: false, toolTip: "Lists the players in your room." }),
            // Keep Credits as the last tab: add new tabs above this one
            new ButtonInfo({
                buttonText: "Credits",
                method: () => { currentCategory = 13; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the credits."
            }),
        ],

        [ // Hidden [1]
            new ButtonInfo({
                buttonText: "Disconnect",
                method: () => NetworkSystem.method("ReturnToSinglePlayer").invoke(),
                isTogglable: false,
                toolTip: "Disconnects you from the room."
            }),
            new ButtonInfo({
                buttonText: "PreviousPage",
                method: () => {
                    const lastPage = Math.ceil(buttons[currentCategory].length / 8) - 1;

                    currentPage--;
                    if (currentPage < 0)
                        currentPage = lastPage;
                },
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "NextPage",
                method: () => {
                    const lastPage = Math.ceil(buttons[currentCategory].length / 8) - 1;

                    currentPage++;
                    currentPage %= lastPage + 1;
                },
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "GlobalReturn",
                method: () => {
                    currentCategory = 0;
                    currentPage = 0;
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            })
        ],

        [ // Settings [2]
            new ButtonInfo({
                buttonText: "Exit Settings",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Change Menu Theme",
                method: () => {
                    themeIndex++;
                    themeIndex %= 11;

                    switch (themeIndex) {
                        case 0:
                            bgColor = [1.0, 0.5, 0.0, 1.0];
                            textColor = [1.0, 0.7450981, 0.4901961, 1.0];

                            buttonColor = [0.666, 0.333, 0.0, 1.0];
                            buttonPressedColor = [0.333, 0.150, 0.0, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 1:
                            bgColor = [1.0, 0.0, 0.0, 1.0];
                            textColor = [1.0, 1.0, 1.0, 1.0];

                            buttonColor = [0.0, 0.0, 0.0, 1.0];
                            buttonPressedColor = [1.0, 0.0, 0.0, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 2:
                            bgColor = [0.0, 1.0, 0.0, 1.0];
                            textColor = [1.0, 1.0, 1.0, 1.0];

                            buttonColor = [0.0, 0.0, 0.0, 1.0];
                            buttonPressedColor = [0.0, 1.0, 0.0, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 3:
                            bgColor = [0.0, 0.0, 1.0, 1.0];
                            textColor = [1.0, 1.0, 1.0, 1.0];

                            buttonColor = [0.0, 0.0, 0.0, 1.0];
                            buttonPressedColor = [0.0, 0.0, 1.0, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 4:
                            bgColor = [0.5, 0.0, 0.5, 1.0];
                            textColor = [1.0, 0.9, 1.0, 1.0];

                            buttonColor = [0.25, 0.0, 0.25, 1.0];
                            buttonPressedColor = [0.7, 0.0, 0.7, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 5:
                            bgColor = [0.0, 0.7, 0.7, 1.0];
                            textColor = [1.0, 0.2, 0.8, 1.0];

                            buttonColor = [0.0, 0.3, 0.3, 1.0];
                            buttonPressedColor = [1.0, 0.0, 0.7, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 6:
                            bgColor = [0.9, 0.7, 0.1, 1.0];
                            textColor = [0.0, 0.0, 0.0, 1.0];

                            buttonColor = [0.2, 0.2, 0.2, 1.0];
                            buttonPressedColor = [1.0, 0.84, 0.0, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 7:
                            bgColor = [0.7, 0.9, 1.0, 1.0];
                            textColor = [0.1, 0.2, 0.4, 1.0];

                            buttonColor = [0.5, 0.7, 0.9, 1.0];
                            buttonPressedColor = [0.2, 0.4, 0.8, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 8:
                            bgColor = [0.6, 0.0, 0.0, 1.0];
                            textColor = [1.0, 0.7, 0.2, 1.0];

                            buttonColor = [0.2, 0.0, 0.0, 1.0];
                            buttonPressedColor = [1.0, 0.3, 0.0, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 9:
                            bgColor = [0.05, 0.05, 0.1, 1.0];
                            textColor = [0.6, 0.8, 1.0, 1.0];

                            buttonColor = [0.1, 0.1, 0.2, 1.0];
                            buttonPressedColor = [0.4, 0.6, 1.0, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 10:
                            bgColor = [0.125, 0.125, 0.125, 1.0];
                            textColor = [1.0, 1.0, 0.9, 1.0];

                            buttonColor = [0.111, 0.111, 0.222, 1.0];
                            buttonPressedColor = [0.111, 0.111, 0.67, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                    }
                },
                isTogglable: false,
                toolTip: "Changes the theme of the menu."
            }),
            new ButtonInfo({
                buttonText: "Change Button Sound",
                method: () => {
                    buttonIndex++;
                    buttonIndex %= 5;

                    switch (buttonIndex) {
                        case 0:
                            buttonSound = 8;
                            break;
                        case 1:
                            buttonSound = 66;
                            break;
                        case 2:
                            buttonSound = 67;
                            break;
                        case 3:
                            buttonSound = 84;
                            break;
                        case 4:
                            buttonSound = 106;
                            break;
                        case 5:
                            buttonSound = 189;
                            break;
                    }
                },
                isTogglable: false,
                toolTip: "Changes the button sound."
            }),
            new ButtonInfo({
                buttonText: "Change Favorite Color",
                method: () => {
                    favoriteColor++;
                    favoriteColor %= 4;
                },
                isTogglable: false,
                toolTip: "Changes the text color of favorite mods."
            }),
            new ButtonInfo({
                buttonText: "Change Menu Scale",
                method: () => {
                    menuscale += 0.1;
                    if (menuscale > 1.5) {
                        menuscale = 0.3;
                    }
                },
                isTogglable: false,
                toolTip: "Changes the button sound."
            }),
            new ButtonInfo({
                buttonText: "Freeze Player in Menu",
                enabled: true,
                method: () => {
                    if (menu != null) {
                        if (closePosition == null) {
                            closePosition = getTransform(rigidbody).method("get_position").invoke();
                        }
                        else {
                            getTransform(rigidbody).method("set_position").invoke(closePosition);
                            rigidbody.method("set_velocity").invoke(zeroVector);
                        }
                    } else {
                        closePosition = null;
                    }
                },
                toolTip: "Freezes your character while in the menu."
            }),
            new ButtonInfo({
                buttonText: "Button Notifications",
                enabled: true,
                method: () => buttonNotifications = true,
                disableMethod: () => buttonNotifications = false,
                toolTip: "Shows notifications when clicking menu buttons, may cause lag."
            }),
            new ButtonInfo({
                buttonText: "Enabled Recent",
                method: () => enabledRecent = true,
                disableMethod: () => enabledRecent = false,
                toolTip: "Shows recently disabled mods in enabled mods."
            }),
            new ButtonInfo({
                buttonText: "Right Hand",
                method: () => righthand = true,
                disableMethod: () => righthand = false,
                toolTip: "Lets you switch menu hand."
            }),
            new ButtonInfo({
                buttonText: "Lerp Menu",
                method: () => LerpMenu = true,
                disableMethod: () => LerpMenu = false,
                toolTip: "Makes the menu Lerped."
            }),
            new ButtonInfo({
                buttonText: "High Punch Power",
                enableMethod: () => highPunchPower = true,
                disableMethod: () => highPunchPower = false,
                toolTip: "Makes punch mod more powerful."
            }),
            new ButtonInfo({
                buttonText: "ESP Collisions",
                enableMethod: () => {
                    for (const shape of [...cubePool, ...cuboidPool, ...spherePool, ...capsulePool]) Destroy(shape);
                    cubePool = []; cuboidPool = []; spherePool = []; capsulePool = [];
                    espCollide = true
                },
                disableMethod: () => {
                    for (const shape of [...cubePool, ...cuboidPool, ...spherePool, ...capsulePool]) Destroy(shape);
                    cubePool = []; cuboidPool = []; spherePool = []; capsulePool = [];
                    espCollide = false
                },
                toolTip: "Makes ESP have collisions."
            }),
            new ButtonInfo({ buttonText: "0-255 Colors", enableMethod: () => { color255 = true }, disableMethod: () => { color255 = false } }),
            new ButtonInfo({ buttonText: "Fast Color Steps", enableMethod: () => { fastSteps = true }, disableMethod: () => { fastSteps = false } }),
            new ButtonInfo({ buttonText: "Red +", method: () => changeColor(0, 1), isTogglable: false }),
            new ButtonInfo({ buttonText: "Red -", method: () => changeColor(0, -1), isTogglable: false }),
            new ButtonInfo({ buttonText: "Green +", method: () => changeColor(1, 1), isTogglable: false }),
            new ButtonInfo({ buttonText: "Green -", method: () => changeColor(1, -1), isTogglable: false }),
            new ButtonInfo({ buttonText: "Blue +", method: () => changeColor(2, 1), isTogglable: false }),
            new ButtonInfo({ buttonText: "Blue -", method: () => changeColor(2, -1), isTogglable: false }),
            new ButtonInfo({ buttonText: "BG Color", method: () => cycleColor(0), isTogglable: false }),
            new ButtonInfo({ buttonText: "Button Color", method: () => cycleColor(1), isTogglable: false }),
            new ButtonInfo({ buttonText: "Text Color", method: () => cycleColor(2), isTogglable: false }),
            new ButtonInfo({ buttonText: "Soft Sounds", enabled: true, enableMethod: () => { softSounds = true }, disableMethod: () => { softSounds = false } }),
        ],

        [ // Movement Mods [3]
            new ButtonInfo({
                buttonText: "Exit Movement Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),

            new ButtonInfo({
                buttonText: "Platforms",
                method: () => {
                    if (leftGrab) {
                        if (leftPlatform == null) {
                            const handTransform = leftHandTransform;
                            leftPlatform = createObject(platformPosition(handTransform), handTransform.method("get_rotation").invoke(), platformSize(), 3, bgColor);
                        }
                    } else {
                        if (leftPlatform != null) {
                            Destroy(leftPlatform);
                            leftPlatform = null;
                        }
                    }

                    if (rightGrab) {
                        if (rightPlatform == null) {
                            const handTransform = rightHandTransform;
                            rightPlatform = createObject(platformPosition(handTransform), handTransform.method("get_rotation").invoke(), platformSize(), 3, bgColor);
                        }
                    } else {
                        if (rightPlatform != null) {
                            Destroy(rightPlatform);
                            rightPlatform = null;
                        }
                    }
                },
                toolTip: "Spawns platforms when pressing grip."
            }),

            new ButtonInfo({
                buttonText: "Trigger Platforms",
                method: () => {
                    if (leftTrigger) {
                        if (leftPlatform == null) {
                            const handTransform = leftHandTransform;
                            leftPlatform = createObject(platformPosition(handTransform), handTransform.method("get_rotation").invoke(), platformSize(), 3, bgColor);
                        }
                    } else {
                        if (leftPlatform != null) {
                            Destroy(leftPlatform);
                            leftPlatform = null;
                        }
                    }

                    if (rightTrigger) {
                        if (rightPlatform == null) {
                            const handTransform = rightHandTransform;
                            rightPlatform = createObject(platformPosition(handTransform), handTransform.method("get_rotation").invoke(), platformSize(), 3, bgColor);
                        }
                    } else {
                        if (rightPlatform != null) {
                            Destroy(rightPlatform);
                            rightPlatform = null;
                        }
                    }
                },
                toolTip: "Spawns platforms when pressing trigger."
            }),

            new ButtonInfo({
                buttonText: "Frozone",
                method: () => {
                    if (leftGrab) {
                        if (leftPlatform == null) {
                            const handTransform = leftHandTransform;
                            leftPlatform = createObject(platformPosition(handTransform), handTransform.method("get_rotation").invoke(), platformSize(), 3, bgColor);
                            addComponent(leftPlatform, GorillaSurfaceOverride).field("overrideIndex").value = 61;
                        }
                    } else {
                        if (leftPlatform != null) {
                            Destroy(leftPlatform);
                            leftPlatform = null;
                        }
                    }

                    if (rightGrab) {
                        if (rightPlatform == null) {
                            const handTransform = rightHandTransform;
                            rightPlatform = createObject(platformPosition(handTransform), handTransform.method("get_rotation").invoke(), platformSize(), 3, bgColor);
                            addComponent(rightPlatform, GorillaSurfaceOverride).field("overrideIndex").value = 61;
                        }
                    } else {
                        if (rightPlatform != null) {
                            Destroy(rightPlatform);
                            rightPlatform = null;
                        }
                    }
                },
                toolTip: "Spawns slippy platforms when pressing grip."
            }),

            new ButtonInfo({
                buttonText: "Fly",
                method: () => {
                    if (rightPrimary) {
                        rigidbody.method("set_velocity").invoke(Vector3.field("zeroVector").value);

                        const transform = getTransform(GorillaTagger);
                        let forward = getTransform(headCollider).method("get_forward").invoke();

                        let position = transform.method("get_position").invoke();
                        forward = Vector3.method("op_Multiply", 2).invoke(forward, flySpeed * deltaTime);

                        position = Vector3.method("op_Addition", 2).invoke(position, forward);

                        transform.method("set_position").invoke(position);
                    }
                },
                toolTip: "Lets you fly around while holding A."
            }),

            new ButtonInfo({
                buttonText: "Change Fly Speed",
                method: () => {
                    flySpeed = flySpeeds[(flySpeeds.indexOf(flySpeed) + 1) % flySpeeds.length];
                    sendNotification("Fly speed: " + flySpeed);
                },
                isTogglable: false,
                toolTip: "Changes how fast the fly mods go."
            }),

            new ButtonInfo({
                buttonText: "Trigger Fly",
                method: () => {
                    if (rightTrigger) {
                        rigidbody.method("set_velocity").invoke(Vector3.field("zeroVector").value);

                        const transform = getTransform(GorillaTagger);
                        let forward = getTransform(headCollider).method("get_forward").invoke();

                        let position = transform.method("get_position").invoke();
                        forward = Vector3.method("op_Multiply", 2).invoke(forward, flySpeed * deltaTime);

                        position = Vector3.method("op_Addition", 2).invoke(position, forward);

                        transform.method("set_position").invoke(position);
                    }
                },
                toolTip: "Lets you fly around while holding trigger."
            }),

            new ButtonInfo({
                buttonText: "Hand Fly",
                method: () => {
                    if (rightPrimary) {
                        const mulQV = Quaternion.methods.find(m =>
                            m.name === "op_Multiply" &&
                            m.parameterCount === 2 &&
                            m.parameters[1].type.name.endsWith("Vector3")
                        ); // chatgpt no orhweer way to find this

                        rigidbody.method("set_velocity").invoke(Vector3.field("zeroVector").value);

                        const transform = getTransform(GorillaTagger);
                        const vrot = Quaternion.method("op_Multiply", 2).invoke(rightHandTransform.method("get_rotation").invoke(), GTPlayer.field("rightHand").field("handRotOffset").value);
                        const vfor = Vector3.method("get_forward").invoke();
                        let forward = mulQV.invoke(vrot, vfor);

                        let position = transform.method("get_position").invoke();
                        forward = Vector3.method("op_Multiply", 2).invoke(forward, flySpeed * deltaTime);

                        position = Vector3.method("op_Addition", 2).invoke(position, forward);

                        transform.method("set_position").invoke(position);
                    }
                },
                toolTip: "Lets you fly around with your hand while holding A."
            }),

            new ButtonInfo({
                buttonText: "Slow Time",
                method: () => {
                    const speed = -0.15;
                    let disp = Vector3.method("op_Addition", 2).invoke(rigidbody.method("get_linearVelocity").invoke(), Physics.method("get_gravity").invoke());
                    disp = Vector3.method("op_Multiply", 2).invoke(disp, Time.method("get_fixedDeltaTime").invoke() * speed);
                    rigidbody.method("MovePosition").invoke(Vector3.method("op_Addition", 2).invoke(rigidbody.method("get_position").invoke(), disp))
                },
                toolTip: "Slows down physics."
            }),

            new ButtonInfo({
                buttonText: "Quick Time",
                method: () => {
                    const speed = 0.15;
                    let disp = Vector3.method("op_Addition", 2).invoke(rigidbody.method("get_linearVelocity").invoke(), Physics.method("get_gravity").invoke());
                    disp = Vector3.method("op_Multiply", 2).invoke(disp, Time.method("get_fixedDeltaTime").invoke() * speed);
                    rigidbody.method("MovePosition").invoke(Vector3.method("op_Addition", 2).invoke(rigidbody.method("get_position").invoke(), disp))
                },
                toolTip: "Speeds up physics."
            }),

            new ButtonInfo({
                buttonText: "Up And Down",
                method: () => {
                    if (rightTrigger && rightGrab) {
                        rigidbody.method("set_velocity").invoke(Vector3.field("zeroVector").value);
                    }
                    if (rightTrigger && !rightGrab) {
                        rigidbody.method("AddForce").invoke(Vector3.field("upVector").value, 175 * deltaTime);
                    }
                    if (!rightTrigger && rightGrab) {
                        rigidbody.method("AddForce").invoke(Vector3.field("downVector").value, 175 * deltaTime);
                    }
                },
                toolTip: "Makes you go up when holding trigger, and down when holding grip."
            }),

            new ButtonInfo({
                buttonText: "Size Changer",
                disableMethod: () => {
                    GTPlayer.field("nativeScale").value = 1;
                    getTransform(LocalRig).method("set_localScale").invoke(Vector3.field("one").value.method("op_Multiply").invoke(LocalRig.field("NativeScale").value));
                },
                method: () => {
                    if (rightTrigger) {
                        GTPlayer.field("nativeScale").value += 0.01;
                        getTransform(LocalRig).method("set_localScale").invoke(Vector3.field("one").value.method("op_Multiply").invoke(LocalRig.field("NativeScale").value));
                    }
                    if (leftTrigger) {
                        GTPlayer.field("nativeScale").value -= 0.01;
                        getTransform(LocalRig).method("set_localScale").invoke(Vector3.field("one").value.method("op_Multiply").invoke(LocalRig.field("NativeScale").value));
                    }
                },
                toolTip: "Makes you able to change size with triggers."
            }),

            new ButtonInfo({
                buttonText: "Checkpoint",
                disableMethod: () => {
                    if (checkpoint != null) {
                        Destroy(checkpoint);
                        checkpoint = null;
                    }
                },
                method: () => {
                    if (rightGrab && !rightPrimary) {
                        if (checkpoint == null) {
                            const handTransform = rightHandTransform;
                            checkpoint = createObject(handTransform.method("get_position").invoke(), identityQuaternion, [0.2, 0.2, 0.2], 3, bgColor);
                            Destroy(getComponent(checkpoint, BoxCollider));
                        } else {
                            const handTransform = rightHandTransform;
                            checkpoint.method("get_transform").invoke().method("set_position").invoke(handTransform.method("get_position").invoke())
                        }
                    }
                    if (rightPrimary) {
                        if (checkpoint != null) {
                            teleportPlayer(checkpoint.method("get_transform").invoke().method("get_position").invoke())
                            rigidbody.method("set_velocity").invoke(zeroVector);
                        }
                    }
                },
                toolTip: "Place a checkpoint with grip and teleport to it with A."
            }),

            new ButtonInfo({
                buttonText: "Rewind",
                disableMethod: () => {
                    positions = [];
                },
                method: () => {
                    if (rightTrigger) {
                        const pos = positions[positions.length - 1];

                        teleportPlayer(pos[0]);
                        leftHandTransform.method("set_position").invoke(pos[1]);
                        rightHandTransform.method("set_position").invoke(pos[2]);
                        leftHandTransform.method("set_rotation").invoke(pos[3]);
                        rightHandTransform.method("set_rotation").invoke(pos[4]);
                        rigidbody.method("set_linearVelocity").invoke(pos[5]);

                        positions.pop();
                    } else {
                        positions.push([
                            bodyCollider.method("get_transform").invoke().method("get_position").invoke(),

                            leftHandTransform.method("get_position").invoke(),
                            rightHandTransform.method("get_position").invoke(),
                            
                            leftHandTransform.method("get_rotation").invoke(),
                            rightHandTransform.method("get_rotation").invoke(),

                            rigidbody.method("get_linearVelocity").invoke()
                        ]);
                        if (positions.length > 8640) {
                            positions.shift();
                        }
                    }
                },
                toolTip: "Brings you back in time when holding trigger."
            }),

            new ButtonInfo({
                buttonText: "No Tag Freeze",
                method: () => GTPlayer.field("disableMovement").value = false,
                toolTip: "Disables tag freeze on your character.",
            }),

            new ButtonInfo({
                buttonText: "Low Gravity",
                method: () => {
                    const force = Vector3.method("op_Multiply", 2).invoke(Vector3.field("upVector").value, (deltaTime * (6.66 / deltaTime)));
                    rigidbody.method("AddForce", 2).invoke(force, 5);
                },
                toolTip: "Makes gravity lower on your character."
            }),

            new ButtonInfo({
                buttonText: "Zero Gravity",
                method: () => {
                    const force = Vector3.method("op_Multiply", 2).invoke(Vector3.field("upVector").value, (deltaTime * (9.81 / deltaTime)));
                    rigidbody.method("AddForce", 2).invoke(force, 5);
                },
                toolTip: "Makes gravity lower on your character."
            }),

            new ButtonInfo({
                buttonText: "High Gravity",
                method: () => {
                    const force = Vector3.method("op_Multiply", 2).invoke(Vector3.field("downVector").value, (deltaTime * (7.77 / deltaTime)));
                    rigidbody.method("AddForce", 2).invoke(force, 5);
                },
                toolTip: "Makes gravity higher on your character."
            }),

            new ButtonInfo({
                buttonText: "Weak Wall Walk",
                method: () => {
                    if (GTPlayer.method("IsHandTouching").invoke(true) || GTPlayer.method("IsHandTouching").invoke(false)) {
                        const ray = GTPlayer.field("lastHitInfoHand").value;
                        walkPos = ray.method("get_point").invoke();
                        walkNormal = ray.method("get_normal").invoke();
                    }
                    if (walkPos != Vector3.field("zeroVector").value && rightGrab) {
                        const force = Vector3.method("op_Multiply", 2).invoke(walkNormal, -5);
                        rigidbody.method("AddForce").invoke(force, 5);
                        const zeroForce = Vector3.method("op_Multiply", 2).invoke(Vector3.field("upVector").value, (deltaTime * (9.81 / deltaTime)));
                        rigidbody.method("AddForce", 2).invoke(zeroForce, 5);
                    }
                },
                toolTip: "Makes you get brought towards any wall you touch when holding grip, but weaker."
            }),

            new ButtonInfo({
                buttonText: "Wall Walk",
                method: () => {
                    if (GTPlayer.method("IsHandTouching").invoke(true) || GTPlayer.method("IsHandTouching").invoke(false)) {
                        const ray = GTPlayer.field("lastHitInfoHand").value;
                        walkPos = ray.method("get_point").invoke();
                        walkNormal = ray.method("get_normal").invoke();
                    }
                    if (walkPos != Vector3.field("zeroVector").value && rightGrab) {
                        const force = Vector3.method("op_Multiply", 2).invoke(walkNormal, -9.81);
                        rigidbody.method("AddForce").invoke(force, 5);
                        const zeroForce = Vector3.method("op_Multiply", 2).invoke(Vector3.field("upVector").value, (deltaTime * (9.81 / deltaTime)));
                        rigidbody.method("AddForce", 2).invoke(zeroForce, 5);
                    }
                },
                toolTip: "Makes you get brought towards any wall you touch when holding grip."
            }),

            new ButtonInfo({
                buttonText: "Teleport Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const gunPointer = gunData.gunPointer;

                        if (rightTrigger && !perviousTeleportKey) {
                            teleportPlayer(getTransform(gunPointer).method("get_position").invoke())
                            rigidbody.method("set_velocity").invoke(zeroVector);
                        }

                        perviousTeleportKey = rightTrigger;
                    }
                },
                toolTip: "Teleports you to wherever your hand desires."
            }),

            new ButtonInfo({
                buttonText: "Airstrike Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const gunPointer = gunData.gunPointer;

                        if (rightTrigger && !perviousTeleportKey) {
                            teleportPlayer(Vector3.method("op_Addition", 2).invoke([0, 30, 0], getTransform(gunPointer).method("get_position").invoke()))
                            rigidbody.method("set_velocity").invoke(zeroVector);
                        }

                        perviousTeleportKey = rightTrigger;
                    }
                },
                toolTip: "Teleports you to wherever your hand desires, except farther up, then launches you back down."
            }),

            new ButtonInfo({
                buttonText: "Airstrike Random",
                method: () => {
                    const vrrigs = GorillaParent.field("vrrigs").value;
                    const vrrigtotal = vrrigs.method("get_Count").invoke();
                    const playerRig = vrrigs.method("get_Item").invoke(Math.floor(Math.random() * vrrigtotal));
                    teleportPlayer(Vector3.method("op_Addition", 2).invoke([0, 30, 0], getTransform(playerRig).method("get_position").invoke()));
                    rigidbody.method("set_velocity").invoke(zeroVector);
                },
                isTogglable: false,
                toolTip: "Teleports you to a random player, except farther up, then launches you back down."
            }),

            new ButtonInfo({
                buttonText: "Teleport To Random",
                method: () => {
                    const vrrigs = GorillaParent.field("vrrigs").value;
                    const vrrigtotal = vrrigs.method("get_Count").invoke();
                    const playerRig = vrrigs.method("get_Item").invoke(Math.floor(Math.random() * vrrigtotal));
                    teleportPlayer(getTransform(playerRig).method("get_position").invoke());
                    rigidbody.method("set_velocity").invoke(zeroVector);
                },
                isTogglable: false,
                toolTip: "Teleports you to a random player."
            }),

            new ButtonInfo({
                buttonText: "Dash",
                method: () => {
                    if (rightPrimary && !previousDash) {
                        const leftRightVector = getTransform(headCollider).method("get_forward").invoke();
                        const leftForce = Vector3.method("op_Multiply", 2).invoke(leftRightVector, 10.0);
                        rigidbody.method("AddForce", 2).invoke(leftForce, 2);
                    }
                    previousDash = rightPrimary;
                },
                toolTip: "Flings your character forwards when pressing A."
            }),

            new ButtonInfo({
                buttonText: "Iron Man",
                method: () => {
                    if (leftPrimary) {
                        const leftRightVector = leftHandTransform.method("get_right").invoke();
                        const leftForce = Vector3.method("op_Multiply", 2).invoke(leftRightVector, -15.0 * deltaTime);
                        rigidbody.method("AddForce", 2).invoke(leftForce, 2);
                    }
                    if (rightPrimary) {
                        const leftRightVector = rightHandTransform.method("get_right").invoke();
                        const leftForce = Vector3.method("op_Multiply", 2).invoke(leftRightVector, 15.0 * deltaTime);
                        rigidbody.method("AddForce", 2).invoke(leftForce, 2);
                    }
                },
                toolTip: "Turns you into iron man. Use A and X to fly."
            }),

            new ButtonInfo({
                buttonText: "Noclip",
                method: () => {
                    if (rightTrigger && !previousNoclipKey) {
                        toggleColliders(false);
                    }

                    if (!rightTrigger && previousNoclipKey) {
                        toggleColliders(true);
                    }

                    previousNoclipKey = rightTrigger;
                },
                toolTip: "Lets you clip through objects while holding right trigger."
            }),

            new ButtonInfo({
                buttonText: "Legit Long Arms",
                method: () => {
                    getTransform(GorillaTagger).method("set_localScale").invoke([1.08, 1.08, 1.08]);
                },
                disableMethod: () => {
                    getTransform(GorillaTagger).method("set_localScale").invoke(oneVector);
                },
                toolTip: "Gives you Slightly longer arms."
            }),

            new ButtonInfo({
                buttonText: "Long Arms",
                method: () => {
                    getTransform(GorillaTagger).method("set_localScale").invoke([1.25, 1.25, 1.25]);
                },
                disableMethod: () => {
                    getTransform(GorillaTagger).method("set_localScale").invoke(oneVector);
                },
                toolTip: "Gives you longer arms."
            }),

            new ButtonInfo({
                buttonText: "Speed Boost",
                method: () => {
                    GTPlayer.field("maxJumpSpeed").value = 9.0;
                    GTPlayer.method("set_jumpMultiplier").invoke(1.5);
                },
                toolTip: "Gives you a speed boost."
            }),

            new ButtonInfo({
                buttonText: "Slide Control",
                enableMethod: () => {
                    oldSlide = GTPlayer.field("slideControl").value;
                    GTPlayer.field("slideControl").value = 1;
                },
                disableMethod: () => GTPlayer.field("slideControl").value = oldSlide,
                toolTip: "Lets you control yourself on ice perfectly."
            }),

            new ButtonInfo({
                buttonText: "Predictions",
                enableMethod: () => {
                    lvT = createObject(zeroVector, identityQuaternion, zeroVector, 0, [0.0, 0.0, 0.0, 0.0]);
                    Destroy(getComponent(lvT, BoxCollider))
                    addComponent(lvT, GorillaVelocityTracker);

                    rvT = createObject(zeroVector, identityQuaternion, zeroVector, 0, [0.0, 0.0, 0.0, 0.0]);
                    Destroy(getComponent(rvT, BoxCollider))
                    addComponent(rvT, GorillaVelocityTracker);
                },
                method: () => {
                    let predCount = 0.02;

                    getTransform(lvT).method("set_position").invoke(Vector3.method("op_Subtraction", 2).invoke(getTransform(headCollider).method("get_position").invoke(), leftHandTransform.method("get_position").invoke()));
                    getTransform(rvT).method("set_position").invoke(Vector3.method("op_Subtraction", 2).invoke(getTransform(headCollider).method("get_position").invoke(), rightHandTransform.method("get_position").invoke()));

                    let leftHandPosition = leftHandTransform.method("get_position").invoke();
                    let rightHandPosition = rightHandTransform.method("get_position").invoke();

                    let leftHandVelocity = getComponent(lvT, GorillaVelocityTracker).method("GetAverageVelocity").invoke(true, 0.0, false);
                    let rightHandVelocity = getComponent(rvT, GorillaVelocityTracker).method("GetAverageVelocity").invoke(true, 0.0, false);

                    leftHandVelocity = Vector3.method("op_Multiply", 2).invoke(leftHandVelocity, predCount);
                    rightHandVelocity = Vector3.method("op_Multiply", 2).invoke(rightHandVelocity, predCount);

                    leftHandPosition = Vector3.method("op_Subtraction", 2).invoke(leftHandPosition, leftHandVelocity);
                    rightHandPosition = Vector3.method("op_Subtraction", 2).invoke(rightHandPosition, rightHandVelocity);

                    leftHandTransform.method("set_position").invoke(leftHandPosition);
                    rightHandTransform.method("set_position").invoke(rightHandPosition);
                },
                disableMethod: () => {
                    Destroy(lvT);
                    Destroy(rvT);
                },
                toolTip: "Gives your controllers higher predictions."
            }),
        ],

        [ // Fun Mods [4]
            new ButtonInfo({
                buttonText: "Exit Fun Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({ buttonText: "Emote Mods", method: () => { currentCategory = 20; currentPage = 0 }, isTogglable: false, toolTip: "Opens the emotes category." }),
            new ButtonInfo({
                buttonText: "Spawn Hoverboard",
                method: () => dropHoverboard(bgColor),
                isTogglable: false,
                toolTip: "Spawns you in a hoverboard."
            }),
            new ButtonInfo({
                buttonText: "Spawn Rainbow Hoverboard",
                method: () => {
                    dropHoverboard(rainbowColor());
                    rainbowBoards = true;
                },
                isTogglable: false,
                toolTip: "Drops a hoverboard that cycles colors on your screen."
            }),
            new ButtonInfo({
                buttonText: "RGB Monkey [SS]",
                method: () => {
                    const myRig = GorillaTagger.method("get_myVRRig").invoke();
                    if (myRig.isNull() || time < rgbDelay) return;
                    rgbDelay = time + 0.1;

                    const hue = (time * 0.25) % 1;
                    const channel = (n: number) => {
                        const k = (n + hue * 6) % 6;
                        return 1 - Math.max(0, Math.min(k, 4 - k, 1));
                    };
                    sendPlayerColor([channel(5), channel(3), channel(1)]);
                },
                disableMethod: () => {
                    const saved = ["redValue", "greenValue", "blueValue"].map(key =>
                        PlayerPrefs.method("GetFloat", 1).invoke(Il2Cpp.string(key)) as number);
                    sendPlayerColor(saved);
                },
                toolTip: "Cycles your monkey color. Others can see it."
            }),
            new ButtonInfo({
                buttonText: "Become Goldentrophy",
                method: () => {
                    setPlayerName("goldentrophy");
                    setPlayerColor([1.0, 0.5, 0.0]);
                },
                isTogglable: false,
                toolTip: "Turns you into goldentrophy."
            }),
            new ButtonInfo({
                buttonText: "Water Splash Hands",
                method: () => {
                    if ((leftGrab || rightGrab) && time > splashDelay) {
                        splashDelay = time + 0.1;
                        if (leftGrab) sendSplash(leftHandTransform);
                        if (rightGrab) sendSplash(rightHandTransform);
                    }
                },
                toolTip: "Splashes water on your hands when pressing your grips."
            }),
            new ButtonInfo({
                buttonText: "Player Info Gun",
                method: () => {
                    const triggerPressed = rightGrab && rightTrigger && !playerInfoGunPreviousTrigger;
                    playerInfoGunPreviousTrigger = rightGrab && rightTrigger;
                    if (!rightGrab) return;
                    const gunData = renderGun(); // beam shows the whole time grip is held
                    if (!triggerPressed || time <= playerInfoGunDelay) return;
                    const ray = gunData.ray;
                    if (!ray) return;
                    const collider = ray.method("get_collider").invoke();
                    if (!collider || collider.isNull()) return;
                    const targetRig = getComponentInParent(collider, VRRig);
                    if (!targetRig || targetRig.handle.isNull() || playerIsLocal(targetRig)) return;

                    try {
                        const creator = targetRig.method("get_Creator").invoke();
                        if (!creator || creator.isNull()) return;
                        const nickValue = creator.method("get_NickName").invoke();
                        const nick = nickValue.isNull() ? "Unknown player" : nickValue.content;
                        const actor = creator.method("get_ActorNumber").invoke();
                        const room = PhotonNetwork.method("get_CurrentRoom").invoke() as any;
                        let roomName = "room";
                        if (room && !room.isNull()) {
                            const roomNameValue = room.method("get_Name").invoke();
                            if (!roomNameValue.isNull()) roomName = roomNameValue.content;
                        }
                        const key = roomName + ":" + actor;
                        if (playerFirstSeen[key] === undefined) playerFirstSeen[key] = Date.now();
                        const observed = new Date(playerFirstSeen[key]).toLocaleString();
                        const offset = -new Date().getTimezoneOffset();
                        const sign = offset >= 0 ? "+" : "-";
                        const absOffset = Math.abs(offset);
                        const zone = "UTC" + sign + String(Math.floor(absOffset / 60)).padStart(2, "0") + ":" + String(absOffset % 60).padStart(2, "0");
                        const message = nick + " | Room actor #" + actor + " | Account creation date unavailable | First seen " + observed + " | Headset time zone " + zone;
                        playerInfoGunDelay = time + 1.0;
                        sendNotification(message, true, 15);
                        playerInfoMessage = message;
                        speakPlayerInfo("Player information. Name: " + nick + ". Room player number: " + actor + ". Account creation date is unavailable. First seen in this room: " + observed + ". Your headset time zone is " + zone + ".");
                    } catch (e) {
                        console.log("[player info] " + e);
                        sendNotification("Info Gun error: " + e, true, 15);
                    }
                },
                isTogglable: true,
                toolTip: "Hold grip, aim at a player, and pull the trigger to display the player's information and transmit an audible spoken readout through Photon Voice, like the Soundboard. Other players in voice chat can hear it."
            }),
            idGunButton = new ButtonInfo({
                buttonText: "ID Gun",
                method: () => {
                    const triggerPressed = rightGrab && rightTrigger && !idCopyGunPreviousTrigger;
                    idCopyGunPreviousTrigger = rightGrab && rightTrigger;
                    if (!rightGrab) return;
                    const gunData = renderGun(); // beam shows the whole time grip is held
                    if (!triggerPressed || time <= idCopyGunDelay) return;
                    const ray = gunData.ray;
                    if (!ray) return;
                    const collider = ray.method("get_collider").invoke();
                    if (!collider || collider.isNull()) return;
                    const targetRig = getComponentInParent(collider, VRRig);
                    if (!targetRig || targetRig.handle.isNull() || playerIsLocal(targetRig)) return;

                    try {
                        const creator = targetRig.method("get_Creator").invoke();
                        if (!creator || creator.isNull()) return;
                        const idValue = creator.method("get_UserId").invoke();
                        if (!idValue || idValue.isNull() || !idValue.content) {
                            sendNotification("Player ID unavailable");
                            return;
                        }
                        const playerId = String(idValue.content);
                        idCopyGunDelay = time + 1.0;
                        if (!copyPlayerIdToClipboard(playerId)) {
                            sendNotification("Could not copy player ID to the Quest clipboard");
                            return;
                        }
                        if (idGunButton) idGunButton.toolTip = "Last copied player ID: " + playerId + " (copied to the Quest clipboard). Hold grip and trigger a player to copy another ID.";
                        sendNotification("Copied player ID to Quest clipboard: " + playerId, true, 15);
                    } catch (e) {
                        console.log("[id-gun] " + e);
                        sendNotification("Could not read or copy player ID");
                    }
                },
                isTogglable: true,
                toolTip: "Hold grip, aim at a player, and pull the trigger to copy their Photon User ID to the Quest clipboard. The copied ID is shown in this tooltip and notification."
            }),
            idGunButton,
            new ButtonInfo({
                buttonText: "Get Platform Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger) {
                            const gunTarget = ray ? getComponentInParent(ray.method("get_collider").invoke(), VRRig) : null;
                            if (gunTarget && !gunTarget.handle.isNull() && time > idGunDelay) {
                                if (!playerIsLocal(gunTarget)) {
                                    idGunDelay = time + 0.5;
                                    const player = gunTarget.method("get_Creator").invoke();
                                    const concat = String(gunTarget.field("concatStringOfCosmeticsAllowed").value);
                                    const isSteam = (concat.includes("S. FIRST LOGIN") || concat.includes("FIRST LOGIN")) && !concat.includes("LMAKT.");
                                    sendNotification(isSteam ? "PLATFORM: Steam" : "PLATFORM: Meta");
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Logs the platform of whoever your hand desires."
            }),
            new ButtonInfo({
                buttonText: "Punch Mod",
                method: () => {
                    // This is MORE optimized (BY A LOT) than the one in the steam menu.
                    const vrrigs = GorillaParent.field("vrrigs").value;
                    const vrrigtotal = vrrigs.method("get_Count").invoke();
                    let index = 0;
                    for (let i = 0; i < vrrigtotal; i++) {
                        const vrrig = vrrigs.method("get_Item").invoke(i);
                        index++;
                        let they = vrrig.field("rightHandTransform").value.method("get_position").invoke();
                        const notthem = getTransform(headCollider).method("get_position").invoke();
                        let distance = Vector3.method("Distance").invoke(they, notthem);
                        if (distance < 0.25) {
                            const vel = Vector3.method("op_Addition", 2).invoke(Vector3.method("op_Multiply").invoke(Vector3.method("Normalize").invoke(Vector3.method("op_Subtraction", 2).invoke(they, punchLastRight[index])), highPunchPower ? 10 : 5), rigidbody.method("get_velocity").invoke());
                            rigidbody.method("set_velocity").invoke(vel);
                        }
                        punchLastRight[index] = they;
                        they = vrrig.field("leftHandTransform").value.method("get_position").invoke();
                        distance = Vector3.method("Distance").invoke(they, notthem);
                        if (distance < 0.25) {
                            const vel = Vector3.method("op_Addition", 2).invoke(Vector3.method("op_Multiply").invoke(Vector3.method("Normalize").invoke(Vector3.method("op_Subtraction", 2).invoke(they, punchLastLeft[index])), highPunchPower ? 10 : 5), rigidbody.method("get_velocity").invoke());
                            rigidbody.method("set_velocity").invoke(vel);
                        }
                        punchLastLeft[index] = they;
                    }
                },
                toolTip: "Lets people punch you across the map."
            }),
            new ButtonInfo({
                buttonText: "Max Quest Score",
                method: () => {
                    LocalRig.method("SetQuestScore")?.invoke(999999)
                },
                isTogglable: false,
                toolTip: "Sets Your Quest Score To Max"
            }),
            new ButtonInfo({
                buttonText: "Max Ranked Level",
                method: () => {
                    LocalRig.method("SetRankedInfo", 4)?.invoke(4000.0, 7, 7, true);
                },
                isTogglable: false,
                toolTip: "Sets Your Ranked Level To Max"
            }),
        ],

        [ // Advantage Mods [5]
            new ButtonInfo({
                buttonText: "Exit Advantage Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),

            new ButtonInfo({
                buttonText: "Hand Noclip",
                method: () => {
                    GTPlayer.field("leftHandHolding").value = true;
                    GTPlayer.field("rightHandHolding").value = true;
                },
                disableMethod: () => {
                    GTPlayer.field("leftHandHolding").value = false;
                    GTPlayer.field("rightHandHolding").value = false;
                },
                toolTip: "Disables hand collisions."
            }),

            new ButtonInfo({
                buttonText: "Tag Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger) {
                            const gunTarget = ray ? getComponentInParent(ray.method("get_collider").invoke(), VRRig) : null;
                            if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                                if (!playerIsLocal(gunTarget)) {
                                    tagGunDelay = time + 0.5;
                                    LocalRig.method("set_enabled").invoke(false);
                                    getTransform(LocalRig).method("set_position").invoke(getTransform(gunTarget).method("get_position").invoke());
                                    serialize();
                                    GameMode.method("ReportTag").invoke(gunTarget.method("get_Creator").invoke());
                                    LocalRig.method("set_enabled").invoke(true);
                                    sendAllOutgoing();
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Tags whoever your hand desires."
            }),

            new ButtonInfo({
                buttonText: "Tag All",
                isTogglable: false,
                method: () => {
                    const vrrigs = GorillaParent.field("vrrigs").value;
                    const vrrigtotal = vrrigs.method("get_Count").invoke();
                    for (let i = 0; i < vrrigtotal; i++) {
                        const playerRig = vrrigs.method("get_Item").invoke(i);
                        if (!playerIsLocal(playerRig)) {
                            LocalRig.method("set_enabled").invoke(false);
                            getTransform(LocalRig).method("set_position").invoke(getTransform(playerRig).method("get_position").invoke());
                            serialize();
                            GameMode.method("ReportTag").invoke(playerRig.method("get_Creator").invoke());
                            LocalRig.method("set_enabled").invoke(true);
                            sendAllOutgoing();
                        }
                    }
                },
                toolTip: "Tags everyone"
            }),

            new ButtonInfo({
                buttonText: "72 FPS",
                method: () => {
                    const targetDelta = 1 / 72;
                    const elapsed = Time.method("get_realtimeSinceStartup").invoke() - lastTime;
                    if (elapsed < targetDelta) {
                        const sleepMs = Math.floor((targetDelta - elapsed) * 1000);
                        if (sleepMs > 0)
                            Thread.method("Sleep").invoke(sleepMs);
                    }
                    lastTime = Time.method("get_realtimeSinceStartup").invoke();
                },
                isTogglable: true,
                toolTip: "Caps your FPS at 72 frames per second."
            }),

            new ButtonInfo({
                buttonText: "60 FPS",
                method: () => {
                    const targetDelta = 1 / 60;
                    const elapsed = Time.method("get_realtimeSinceStartup").invoke() - lastTime;
                    if (elapsed < targetDelta) {
                        const sleepMs = Math.floor((targetDelta - elapsed) * 1000);
                        if (sleepMs > 0)
                            Thread.method("Sleep").invoke(sleepMs);
                    }
                    lastTime = Time.method("get_realtimeSinceStartup").invoke();
                },
                isTogglable: true,
                toolTip: "Caps your FPS at 60 frames per second."
            }),

            new ButtonInfo({
                buttonText: "45 FPS",
                method: () => {
                    const targetDelta = 1 / 45;
                    const elapsed = Time.method("get_realtimeSinceStartup").invoke() - lastTime;
                    if (elapsed < targetDelta) {
                        const sleepMs = Math.floor((targetDelta - elapsed) * 1000);
                        if (sleepMs > 0)
                            Thread.method("Sleep").invoke(sleepMs);
                    }
                    lastTime = Time.method("get_realtimeSinceStartup").invoke();
                },
                isTogglable: true,
                toolTip: "Caps your FPS at 45 frames per second."
            }),
        ],
        [ // Rig Mods [6]
            new ButtonInfo({
                buttonText: "Exit Rig Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            
            new ButtonInfo({
                buttonText: "Disable Wind",
                enableMethod: () => { // yes, this is the placement of the mod in the steam menu. correct category and all.
                    getObject("Environment Objects/LocalObjects_Prefab/Forest/Environment/Forest_ForceVolumes/").method("SetActive").invoke(false);
                },
                disableMethod: () => {
                    getObject("Environment Objects/LocalObjects_Prefab/Forest/Environment/Forest_ForceVolumes/").method("SetActive").invoke(true);
                },
                toolTip: "Freezes your rig when pressing A."
            }),

            new ButtonInfo({
                buttonText: "Ghost",
                method: () => {
                    if (rightPrimary && !previousGhostKey) {
                        LocalRig.method("set_enabled").invoke(!LocalRig.method("get_enabled").invoke());
                        sendNotification("Ghost: A pressed, rig on = " + LocalRig.method("get_enabled").invoke());
                    }
                    previousGhostKey = rightPrimary;
                },
                toolTip: "Freezes your rig when pressing A."
            }),

            new ButtonInfo({
                buttonText: "Invisible",
                method: () => {
                    if (rightSecondary && !previousInvisKey) {
                        LocalRig.method("set_enabled").invoke(!LocalRig.method("get_enabled").invoke());
                    }
                    if (!LocalRig.method("get_enabled").invoke()) {
                        getTransform(LocalRig).method("set_position").invoke([0, -99999, 0]);
                    }
                    previousInvisKey = rightSecondary;

                },
                toolTip: "Turns you invisible when pressing B."
            }),
            new ButtonInfo({
                buttonText: "Rig Gun",
                disableMethod: () => {
                    LocalRig.method("set_enabled").invoke(true);
                },
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const gunPointer = gunData.gunPointer;

                        if (rightTrigger) {
                            LocalRig.method("set_enabled").invoke(false);
                            const position = Vector3.method("op_Addition", 2).invoke([0, 1, 0], getTransform(gunPointer).method("get_position").invoke());
                            getTransform(LocalRig).method("set_position").invoke(position);
                        } else {
                            LocalRig.method("set_enabled").invoke(true);
                        }
                    }
                },
                toolTip: "Moves your rig to wherever your hand desires."
            }),
            new ButtonInfo({
                buttonText: "Grab Rig",
                disableMethod: () => { LocalRig.method("set_enabled").invoke(true); },
                method: () => {
                    if (rightGrab) {
                        LocalRig.method("set_enabled").invoke(false);
                        getTransform(LocalRig).method("set_position").invoke(rightHandTransform.method("get_position").invoke());
                        getTransform(LocalRig).method("set_rotation").invoke(rightHandTransform.method("get_rotation").invoke());
                    }
                    else {
                        LocalRig.method("set_enabled").invoke(true);
                    }
                    if (leftGrab) {
                        LocalRig.method("set_enabled").invoke(false);
                        getTransform(LocalRig).method("set_position").invoke(leftHandTransform.method("get_position").invoke());
                        getTransform(LocalRig).method("set_rotation").invoke(leftHandTransform.method("get_rotation").invoke());
                    }
                    else {
                        LocalRig.method("set_enabled").invoke(true);
                    }
                },
                isTogglable: true,
                toolTip: "Lets you grab your rig"
            }),
            new ButtonInfo({
                buttonText: "Spaz Rig",
                method: () => {
                    for (const part of ["head", "leftHand", "rightHand"]) {
                        const offset = LocalRig.field(part).value.field("trackingRotationOffset").value;
                        offset.field("x").value = Math.random() * 360.0;
                        offset.field("y").value = Math.random() * 360.0;
                        offset.field("z").value = Math.random() * 360.0;
                    }
                },
                disableMethod: () => {
                    for (const part of ["head", "leftHand", "rightHand"]) {
                        const offset = LocalRig.field(part).value.field("trackingRotationOffset").value;
                        offset.field("x").value = 0.0;
                        offset.field("y").value = 0.0;
                        offset.field("z").value = 0.0;
                    }
                },
                toolTip: "Spazzes your rig out."
            }),
            new ButtonInfo({
                buttonText: "Head Spaz",
                method: () => spazParts(["head"], true),
                disableMethod: () => spazParts(["head"], false),
                toolTip: "Spazzes your head out."
            }),
            new ButtonInfo({
                buttonText: "Hand Spaz",
                method: () => spazParts(["leftHand", "rightHand"], true),
                disableMethod: () => spazParts(["leftHand", "rightHand"], false),
                toolTip: "Spazzes your hands out."
            }),
            new ButtonInfo({
                buttonText: "Spin Head X",
                method: () => {
                    const trackingRotationOffset = LocalRig.field("head").value.field("trackingRotationOffset").value;
                    trackingRotationOffset.field("x").value += 15.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("x").value = 0.0;
                },
                toolTip: "Rotate head around the X axis."
            }),

            new ButtonInfo({
                buttonText: "Spin Head Y",
                method: () => {
                    const trackingRotationOffset = LocalRig.field("head").value.field("trackingRotationOffset").value;
                    trackingRotationOffset.field("y").value += 15.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 0.0;
                },
                toolTip: "Rotate head around the Y axis."
            }),

            new ButtonInfo({
                buttonText: "Spin Head Z",
                method: () => {
                    const trackingRotationOffset = LocalRig.field("head").value.field("trackingRotationOffset").value;
                    trackingRotationOffset.field("z").value += 15.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 0.0;
                },
                toolTip: "Rotate head around the Z axis."
            }),
            new ButtonInfo({
                buttonText: "Upside Down Head",
                method: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 180.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 0.0;
                },
                toolTip: "Flip your head upside down."
            }),

            new ButtonInfo({
                buttonText: "Broken Neck",
                method: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 90.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 0.0;
                },
                toolTip: "Tilt your head sideways."
            }),

            new ButtonInfo({
                buttonText: "Backwards Head",
                method: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 180.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 0.0;
                },
                toolTip: "Turn your head backwards."
            }),

            new ButtonInfo({
                buttonText: "Sideways Head",
                method: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 90.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 0.0;
                },
                toolTip: "Rotate your head sideways."
            }),
            new ButtonInfo({ buttonText: "Ragdoll SS", method: () => updateRagdoll(), disableMethod: () => stopRagdoll(), toolTip: "Press B to ragdoll in any room type and game mode." }),
        ],
        [ // Misc Mods [7]
            new ButtonInfo({
                buttonText: "Exit Misc Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Connect to US",
                method: () => {
                    PhotonNetwork.method("ConnectToRegion").invoke(Il2Cpp.string("us"));
                },
                isTogglable: false,
                toolTip: "Connects you to the US region."
            }),

            new ButtonInfo({
                buttonText: "Connect to US West",
                method: () => {
                    PhotonNetwork.method("ConnectToRegion").invoke(Il2Cpp.string("usw"));
                },
                isTogglable: false,
                toolTip: "Connects you to the USW rwgion."
            }),

            new ButtonInfo({
                buttonText: "Connect to EU",
                method: () => {
                    PhotonNetwork.method("ConnectToRegion").invoke(Il2Cpp.string("eu"));
                },
                isTogglable: false,
                toolTip: "Connects you to the EU region."
            }),
        ],
        [ // Visual Mods [8]
            new ButtonInfo({
                buttonText: "Exit Visual Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Cosmetic Tracers",
                disableMethod: () => hideTrackerLines(cosmeticLinePool),
                method: () => {
                    hideTrackerLines(cosmeticLinePool);
                    const rigs = GorillaParent.field("vrrigs").value;
                    const total = rigs.method("get_Count").invoke();
                    const from = rightHandTransform.method("get_position").invoke();
                    const rareCosmetics = ["LBAAD.", "LBAAK.", "LMAPY.", "LBAGS.", "LBADE.", "LBANI."];
                    for (let i = 0; i < total; i++) {
                        const rig = rigs.method("get_Item").invoke(i);
                        if (rig == null || rig.isNull() || playerIsLocal(rig)) continue;
                        const cosmetics = String(rig.field("concatStringOfCosmeticsAllowed").value);
                        if (rareCosmetics.some(id => cosmetics.includes(id))) drawPlayerTracer(cosmeticLinePool, from, rig);
                    }
                },
                isTogglable: true,
                toolTip: "Puts tracers on your right hand. Only shows players with rare cosmetics."
            }),
            new ButtonInfo({
                buttonText: "Casual Tracers",
                disableMethod: () => hideTrackerLines(casualLinePool),
                method: () => {
                    hideTrackerLines(casualLinePool);
                    const rigs = GorillaParent.field("vrrigs").value;
                    const total = rigs.method("get_Count").invoke();
                    const from = rightHandTransform.method("get_position").invoke();
                    for (let i = 0; i < total; i++) {
                        const rig = rigs.method("get_Item").invoke(i);
                        if (rig == null || rig.isNull() || playerIsLocal(rig)) continue;
                        drawPlayerTracer(casualLinePool, from, rig);
                    }
                },
                isTogglable: true,
                toolTip: "Puts tracers on your right hand. Shows everyone."
            }),
            new ButtonInfo({
                buttonText: "Nearest Tracer",
                disableMethod: () => hideTrackerLines(nearestLinePool),
                method: () => {
                    hideTrackerLines(nearestLinePool);
                    const rigs = GorillaParent.field("vrrigs").value;
                    const total = rigs.method("get_Count").invoke();
                    const origin = getTransform(headCollider).method("get_position").invoke();
                    let nearestRig = null;
                    let nearestDistance = Infinity;
                    for (let i = 0; i < total; i++) {
                        const rig = rigs.method("get_Item").invoke(i);
                        if (rig == null || rig.isNull() || playerIsLocal(rig)) continue;
                        const distance = Vector3.method("Distance").invoke(origin, getTransform(rig).method("get_position").invoke());
                        if (distance < nearestDistance) {
                            nearestDistance = distance;
                            nearestRig = rig;
                        }
                    }
                    if (nearestRig != null) drawPlayerTracer(nearestLinePool, rightHandTransform.method("get_position").invoke(), nearestRig);
                },
                isTogglable: true,
                toolTip: "Puts tracers on your right hand. Shows only the nearest player to reduce lag."
            }),
            new ButtonInfo({
                buttonText: "Casual Cube ESP",
                disableMethod: () => destroyTrackerShapes(cubePool),
                method: () => updatePlayerShapeESP(cubePool, 3, [0.2, 0.2, 0.2], BoxCollider),
                isTogglable: true,
                toolTip: "Puts cubes on everyone."
            }),
            new ButtonInfo({
                buttonText: "Casual Cuboid ESP",
                disableMethod: () => destroyTrackerShapes(cuboidPool),
                method: () => updatePlayerShapeESP(cuboidPool, 3, [0.2, 0.4, 0.2], BoxCollider),
                isTogglable: true,
                toolTip: "Puts cuboids on everyone."
            }),
            new ButtonInfo({
                buttonText: "Casual Sphere ESP",
                disableMethod: () => destroyTrackerShapes(spherePool),
                method: () => updatePlayerShapeESP(spherePool, 0, [0.2, 0.2, 0.2], SphereCollider),
                isTogglable: true,
                toolTip: "Puts spheres on everyone."
            }),
            new ButtonInfo({
                buttonText: "Casual Capsule ESP",
                disableMethod: () => destroyTrackerShapes(capsulePool),
                method: () => updatePlayerShapeESP(capsulePool, 1, [0.27, 0.4, 0.27], CapsuleCollider),
                isTogglable: true,
                toolTip: "Puts capsules on everyone."
            }),
            new ButtonInfo({ buttonText: "Name Tags", enabled: true, enableMethod: () => { nameTags = true }, disableMethod: () => { nameTags = false } }),
            new ButtonInfo({ buttonText: "Mod Checker", enabled: true, enableMethod: () => { modChecker = true }, disableMethod: () => { modChecker = false; clearModLabels(); }, toolTip: "Shows a rainbow MODDED CLIENT tag for players broadcasting a recognized mod marker. Not every mod is remotely detectable." }),
        ],
        [ // Overpowered Mods [9]
            new ButtonInfo({
                buttonText: "Exit Overpowered Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),

            new ButtonInfo({
                buttonText: "Lag Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger) {
                            const gunTarget = ray ? getComponentInParent(ray.method("get_collider").invoke(), VRRig) : null;
                            if (gunTarget && !gunTarget.handle.isNull() && time > lagGunDelay) {
                                if (!playerIsLocal(gunTarget)) {
                                    lagGunDelay = time + 2;

                                    const plRef = gunTarget.method("get_Creator").invoke().method("get_ActorNumber"/*GetPlayerRef"*/).invoke();
                                    const arr = Il2Cpp.array(SystemObject, 0);
                                    const rpc = (AssemblyCSharp.class("GorillaTagScripts.FriendshipGroupDetection").method("get_Instance").invoke() as any).field("photonView").value.method("RPC");
                                    for (let i = 0; i < 425; i++) {
                                        rpc.invoke(Il2Cpp.string("NotifyPartyMerging"), plRef, arr);
                                    }
                                    sendAllOutgoing();
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Lags whoever your hand desires. May be broken."
            }),

            new ButtonInfo({
                buttonText: "Gun",
                method: () => {
                    if (!rightGrab) return;
                    const ray = renderGun().ray;
                    if (!rightTrigger || !ray || time <= idGunDelay) return;
                    const collider = ray.method("get_collider").invoke();
                    if (collider.isNull()) return;

                    // PhotonView.GetComponentInParent<PhotonView>(), target == null || target.IsMine
                    const target = getComponentInParent(collider, PhotonView) as any;
                    if (!target || target.handle.isNull() || target.method("get_IsMine").invoke()) return;

                    idGunDelay = time + 1;
                    onHit(target.method("get_Owner").invoke());
                },
                toolTip: "Hold grip to aim, pull trigger to fire at a player."
            }),
        ],
        [ // Safety Mods [10]
            new ButtonInfo({
                buttonText: "Exit Safety Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),

            new ButtonInfo({
                buttonText: "Anti Moderator",
                isTogglable: true,
                method: () => {
                    if (frameCount % 5 != 0) {
                        const vrrigs = GorillaParent.field("vrrigs").value;
                        const vrrigtotal = vrrigs.method("get_Count").invoke();
                        let shouldLeave = false;
                        for (let i = 0; i < vrrigtotal; i++) {
                            const playerRig = vrrigs.method("get_Item").invoke(i);
                            if (playerIsLocal(playerRig)) continue;
                            const concat = String(playerRig.field("concatStringOfCosmeticsAllowed").value);
                            if (concat.includes("LBAAD.")) { shouldLeave = true; break; }; // Admin
                            if (concat.includes("LBAAK.")) { shouldLeave = true; break; }; // Stick
                            if (concat.includes("LMAPY.")) { shouldLeave = true; break; }; // Forest Guide
                        }
                        if (shouldLeave == true) {
                            let room = "";
                            try {
                                room = String(PhotonNetwork.method("get_CurrentRoom").invoke().method("get_Name").invoke());
                            } finally {
                                NetworkSystem.method("ReturnToSinglePlayer").invoke();
                            }
                            for (let i = 0; i < 10; i++) {
                                console.log("Moderator in code " + room);
                            }
                            sendNotification("Moderator in code " + room, true, 20);
                        }
                    }
                },
                toolTip: "When someone with the stick joins, you get disconnected.",
            }),
        ],

        [ // Favorite Mods [11]
            new ButtonInfo({
                buttonText: "Exit Favorite Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
        ],
        
        [ // Enabled Mods [12]
            new ButtonInfo({
                buttonText: "Exit Enabled Mods",
                method: () => {                    
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
        ],

        [ // Credits [13]
            new ButtonInfo({
                buttonText: "BoxyMenu",
                method: () => sendNotification("BoxyMenu"),
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "Claude",
                method: () => sendNotification("BoxyMenu adaptation"),
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "Original Author",
                method: () => sendNotification("Original project authors are credited in the README."),
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "Exit Credits",
                method: () => { currentCategory = 0; currentPage = 0 },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
        ],

        [ // Funny Mods [14]
            new ButtonInfo({
                buttonText: "Exit Funny Mods",
                method: () => { currentCategory = 0; currentPage = 0 },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Super Duper Speed Boost",
                method: () => {
                    GTPlayer.field("maxJumpSpeed").value = 100.0;
                    GTPlayer.method("set_jumpMultiplier").invoke(10.0);
                },
                disableMethod: () => {
                    GTPlayer.field("maxJumpSpeed").value = 6.5;
                    GTPlayer.method("set_jumpMultiplier").invoke(1.1);
                },
                toolTip: "Speed boost turned way up."
            }),
            new ButtonInfo({
                buttonText: "Super Duper Long Arms",
                method: () => {
                    // about 30 ft of reach; this scales your whole player
                    getTransform(GorillaTagger).method("set_localScale").invoke([13.0, 13.0, 13.0]);
                },
                disableMethod: () => {
                    getTransform(GorillaTagger).method("set_localScale").invoke(oneVector);
                },
                toolTip: "Gives you giant arms."
            }),
        ],

        [ // Soundboard [15]
            new ButtonInfo({
                buttonText: "Exit Soundboard",
                method: () => { currentCategory = 0; currentPage = 0 },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Stop Sound",
                method: () => stopSound(),
                isTogglable: false,
                toolTip: "Stops the sound and gives you your mic back."
            }),
            new ButtonInfo({
                buttonText: "Restore Microphone",
                method: () => restoreMicrophoneNow(),
                isTogglable: false,
                toolTip: "Stops soundboard playback and restarts the Photon Voice microphone recorder."
            }),
            new ButtonInfo({
                buttonText: "Refresh Sounds",
                method: () => refreshSounds(),
                isTogglable: false,
                toolTip: "Reloads the Sounds folder."
            }),
            new ButtonInfo({
                buttonText: "Go To Folder",
                method: () => openSoundsFolder(),
                isTogglable: false,
                toolTip: "Tries to open the Sounds folder."
            }),
            new ButtonInfo({
                buttonText: "Loop Sound",
                enableMethod: () => setLoop(true),
                disableMethod: () => setLoop(false),
                toolTip: "Repeats the sound until you press Stop Sound."
            }),
            new ButtonInfo({
                buttonText: "Can Hear",
                enabled: true,
                enableMethod: () => setCanHear(true),
                disableMethod: () => setCanHear(false),
                toolTip: "Lets you hear your own sounds. Others hear them either way."
            }),
        ],

        [ // Cosmetics [16]
            new ButtonInfo({ buttonText: "Exit Cosmetics", method: () => { currentCategory = 0; currentPage = 0 }, isTogglable: false, }),
            new ButtonInfo({ buttonText: "Import Model As Cosmetic", method: () => importCosmetic(), isTogglable: false, }),
            new ButtonInfo({ buttonText: "Refresh Cosmetics", method: () => refreshCosmetics(), isTogglable: false, }),
            new ButtonInfo({ buttonText: "Preview Cosmetic", enableMethod: () => { preview = true }, disableMethod: () => { preview = false }, }),
            new ButtonInfo({ buttonText: "Bigger Cosmetic", method: () => adjustCosmetic(1.2, 0), isTogglable: false, }),
            new ButtonInfo({ buttonText: "Smaller Cosmetic", method: () => adjustCosmetic(1 / 1.2, 0), isTogglable: false, }),
            new ButtonInfo({ buttonText: "Raise Cosmetic", method: () => adjustCosmetic(1, 0.05), isTogglable: false, }),
            new ButtonInfo({ buttonText: "Lower Cosmetic", method: () => adjustCosmetic(1, -0.05), isTogglable: false, }),
            new ButtonInfo({ buttonText: "Remove Cosmetic", method: () => equipCosmetic(""), isTogglable: false, }),
        ],

        [ // Objects [17]
            new ButtonInfo({ buttonText: "Exit Objects", method: () => { currentCategory = 0; currentPage = 0 }, isTogglable: false }),
            new ButtonInfo({ buttonText: "Change Object", method: () => changeObject(1), isTogglable: false }),
            new ButtonInfo({ buttonText: "- Object", method: () => changeObject(-1), isTogglable: false }),
            new ButtonInfo({ buttonText: "Spawn Object", method: () => spawnObject(false), isTogglable: false }),
            new ButtonInfo({ buttonText: "Rain Objects", enableMethod: () => { rainOn = true }, disableMethod: () => { rainOn = false } }),
            new ButtonInfo({ buttonText: "Clear Objects", method: () => clearObjects(), isTogglable: false }),
        ],

        [ // Players [18]
        ],

        [ // Selected player [19]
        ],

        [ // Emotes [20]
        ]
    ];

    let buttonMap: Map<string, ButtonInfo> = new Map();
    buttons.flat().forEach(button => {
        buttonMap.set(button.buttonText, button);
    });

    function getIndex(buttonText: string): ButtonInfo {
        return buttonMap.get(buttonText);
    }
    function getCategoryIndex(button: ButtonInfo): number {
        let ret = null;
        buttons.forEach((category, categoryIndex) => {
            category.forEach(categoryButton => {
                if (button == categoryButton) {
                    ret = categoryIndex;
                }
            });
        });
        return ret;
    }

    // Soundboard: plays .wav and .mp3 files from the Sounds folder through your voice chat
    let soundEndTime = 0;
    let soundRecorder: any = null;
    let soundPlaybackLoop = false;

    function soundsPath(): string {
        const path = UnityEngineCore.class("UnityEngine.Application").method("get_persistentDataPath").invoke() as any;
        return path.content + "/Sounds";
    }

    // Built-in sound: saved into the Sounds folder so it works like any other
    const defaultSound = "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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGEBwQHBAcEBgQEhAeAAAAHhAcEBwQHhAWEBgABAAL//X//e/v/+H/+//4AAAAHgAMAAQQEhAeAAYQEhAWAAIADgACEBwADBAaEBwQFBAYEBgQGBAeEBAQLBAUICwQFBAWEBYQEhAUEBgQGBAUICAQLAAGAAAAAAAAAA3/8AACAAIQEAAcEB4gKiAiICwgJAAD//IADf/9n4kfC19L7+QwNEBGMDIAAAAaICYAAd/f79YAADBKYGxgZlBYUF5AQBAiAAoADCAqMDwwPDA0QEZATDAwMEQgLgAAABggIjBAUGpQVFBQMEYgJBASEBIQEhAYAAAAHBAQIDAQLAACAAAAC+/r7+wADhAcEBIQHgAIAAQQHBAX7+N/e6+f/+owOhAUICgADgAEMDgACd/fz7AAAiA8QEIwRCAuICQwMiAr//gAAhAUICYwPjA2MDAgPCAmEBwACf/wAAwADCAoICIQGgAIEBwQEAASAAP////iAAYABAAN//AACAAOAA3/9f/9//QQEiAmEBIQFBAYEBYQEAAcEBIgKiAoMD4gIiA2ICIgIiA0MDwQEhAeEBowOjAyICYgIiAqEBAQLhAeEBggIiAkEBv/+//wAAAAEAAeAAIQEAAYAAYAAAAAAA3/9//9//QADhAeAAYQGhAeEB4QGhAQABAQIiAyICAgODA+IC4gKCAoMDhAQjBMIC4QEBAkMDAgPBAWEBgQEhAeEBAgPhAQAB4AAAAF//v/8AAKAAQQFhAQECYACgAEAAAAD//r7+IAAhAQEC4ABgAIAAoAAAAaAAAADe/oAAYgJBAQAAv/8hAcEBgQEgAJ//wQEiAsEBIAAgAEICYgIiAyICYAAhAcICYgIhAUAA3/8AACEBAAGAAEEB4QGhAd////5//8AAwQGhAeAAwAChAQABv/+//2EBoQHhAWEBoACBAWICAQJhAWAAf//gAEICggLBAWEBoQFCAkEBgQFBAYAAIgKhAcAAIADgAIEBIgIhAb//AADAAKEBYQFBAeAAQQFhAeAA4QEhAYEBQgIBAmICwQEhAQABIgJCAqICggIiAmICQgJhAQAAoAABAkMDIgIgAKAAYgICA2AAH/8gAOAAYgJBAWAAQQHhAaEBAAEAAAAAwQHCAuAAgADCAoMDwgLBAYAA4QHiAgECAQICA0QEIwRiAoAAAADgAKICIwRjA6ICwQGAAAAAAADAAMAAYQHBAWEB4QFBASEBYADf/8AAYQHCAmMDogKAACEB4gKCAsAAAAGBAUICwgKBAQABwQHBAUEBQAAAAN//wAAiAkICAAGgAIAAf/9gAAAAAADAACEBQQEAAYAAYAChAWEBYAAgAAAAYQHiAuICAQIiAsEBYQGhASICgQFBAQABYADAAGEB4QEBAmEBgABhAeAA//6+/qAA4ABgACEBgQGBAWEBAAB//wECwgKhAaEBYgIDBGQEQwMiAuEBwwNEBKICgADhAUQEpATiAuEBQgJjA6QEYgLgAMEB4gLCAiICgAAAAMICAgMBAuAAIQFiAmICwQGgAMAAgQGBAYAAoACiAmICoQEAAd//P//f/0EB4QEhAQABwQFhAWAAv/8gAMEBQgLiAgIDggICA8EBgABgAAAB4QGDA0QEggIBAoEBYABAAIAAIACAAGEBoQEBAmEBAAD//t//oABgACEBgAAAAOAAwQEgAP/+AADAAKEBIQEAAIAA4QEhAUEBYQEhAUIC4gIiA+EBYQHBAWIC4gIBAqEBogJjA6ICAAHAAIEBAQLgAOAAAAEhAcEBwQGAAB//AAAgAAAAAAC//yAAIAA//z7+nv4AAEEBQAB////+//5//0AAAAAAAOAAQQFCAgIDIgKgAKAA4ACAAGAA4ACCAsICogKCAsEBoADf/+AAIgLBAUEBYQEiAuEBQAAAAIAAgACBASICgQFBAYAAAAAhAcEB4ACAAGAAwAAAAUEBAQIiAmEBYQHBAcEBAAEhAYEBoQHBAeAAoAABAqICQgIiAsEBgQEiAiIC4QFgAN//QQGjA8MDogKBASAAQAAAAL//oAAiAkICoQFgAAAA4AAhAUAAn/8f/wAAwAAhASAAIAAAAQABQACgAOAAAAC//9//IAChAYICYgIiAgEC4QHAAKAA4QEBAuEBQgIiAiICQgLBAYAAn/9//9//oAChAUEBIACAAOAAgACf/x//n//f/wAAYABBAYEBYQFBAcAA4QGCAiIC4QFiAuICogKCAuICAQKBAQIDowPCAuEBIQHBAQECIAC+/t//YQHhASIC4ADf/5//X/+//9//YACgAMEBggLBAQABgQFCAiEBoADAAKEBogKiAiICIgKCAuIC4QEhAWEBIgLBAeEBgQFhAeEBogKiAqEBoAAAAaAAAAGgAEAAgABhAaAA4ABBAYAAoABBAYEBIQGBAUEBQQGBAaEBQQFBAeEBYQHBAQECAQKhASEBQADAAGICQgKhAWEB4QHhAYEBoAAAAcEBIgKCAqICQgIhAeAAAQLBAeAAYQFiAkICYgIiAkICwQFhAeAAgADAAIEBwQGhAeAAIQHhAcEBYAC//wAAgADAAMAAwABBAaEBIQHf/wAAQQGhASEBAAFgAIAAwQHBAQAB4AAhAeAAoABgAMAAQACgAAABAAFgAIAAwACAAOAAwACAAGAA4ADAAAAAYACBAYICQgIAAcAAgQEBAoEB4ADAAAABoQFhAYEBwQFiAoIC4QEhAeAAAAGgACEB4AAAAEAAIQEAAaAAAAHAAKAAAAHAAEAA4AAiAkICIgLhAWEBoQGBAUEBIQFhAYICQwPiAiICgQGhASICwQEAASEBoQEiAuEBoQEAAYEBIgLhAaEBIQGgAOAAgQGBAaEBwQGhAeAAQADgAKEBIgIiAmEBIQEhAWEBQQEAAeAAgACgAOAAAQJCAmEBIQFhASICYgKBAaAA4ABhAQECIgKBAaEBQgIiAqEBoACgAIEBAQLBAUEBIQFhAYEBAAGAAIAAYQGhASEBYACgAAABYAAgAGAAoAAAASEB4ADAAKAAwABhAWEBwADgAGEBoQHhAaEBQQFBAUEBQQEAAUEBoQEiAkICIgLhAaEBYQGBAQABgAAAAWEBIQEAASEBgQFBAYAAwADAAOAAQQGBAVYDgAIcAdUAuP8BBZAF/vryAecIHAHT+xwB5QOOAAAAOweOAJn5RwC6BPQGVgO2+uP+dQnlA/D84/5kAa0GVgPVALb6m/4DCo4AmfkAAK0GnQO2+jf91wWAAvIB1QAN/roEnQOb/oACgALIAg8D0/tWAy4JKPrh+S4JOwfh+Sr/ZgarAXH/jgAPA6sBqwFzBJ0DDf5WAx4GAAA5AoACDf5HAA8DHAG4/1YDDwOOALj/ZAHnCA8DqfxzBBEIHAGp/A8DZgap/AAAAwrVAH/9RwCb/tUAIAtzBDX4AADKB3MEm/6b/p0DHgaAAgAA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7P/u//H/9v/9/wIABwAJAAUA/f/1//H/9P/7/wUADQANAAoAAgD9//f/8f/v/+z/7//y//b/9f/y/+v/4//b/9n/2v/b/9n/1v/T/9D/0f/S/9P/0f/L/8b/xP/H/9D/1//b/9v/1//U/9X/2f/i/+n/8P/y//T/9//8/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==";

    function addDefaultSound(folder: string) {
        try {
            const bytes = Il2Cpp.corlib.class("System.Convert").method("FromBase64String").invoke(Il2Cpp.string(defaultSound)) as any;
            (File as any).writeAllBytes(folder + "/GameModdedByBoxy.wav", bytes.elements.handle.readByteArray(bytes.length));
        } catch (e) { console.log("[sound] default sound failed: " + e); }
    }

    function refreshSounds(quiet: boolean = false) {
        try {
            const io = (name: string) => Il2Cpp.corlib.class(name);
            const folder = soundsPath();
            io("System.IO.Directory").method("CreateDirectory", 1).invoke(Il2Cpp.string(folder));
            addDefaultSound(folder);
            const files = io("System.IO.Directory").method("GetFiles", 1).invoke(Il2Cpp.string(folder)) as any;

            buttons[15].splice(6).forEach(b => buttonMap.delete(b.buttonText));
            for (let i = 0; i < files.length; i++) {
                const file: string = files.get(i).content;
                if (!/\.(wav|mp3)$/i.test(file)) continue;
                let name = file.substring(file.lastIndexOf("/") + 1, file.length - 4);
                if (buttonMap.has(name)) name += " (sound)";
                const button = new ButtonInfo({ buttonText: name, method: () => playSound(file), isTogglable: false });
                buttons[15].push(button);
                buttonMap.set(name, button);
            }
            console.log("[sound] " + (buttons[15].length - 6) + " sounds in " + folder);
            if (buttons[15].length == 6 && !quiet) sendNotification("Put .mp3 or .wav files in: " + folder);
        } catch (e) {
            console.log("[sound] refresh failed: " + e);
            sendNotification("Sounds failed: " + e);
        }
    }

    function spazParts(parts: string[], on: boolean) {
        for (const part of parts) {
            const offset = (LocalRig.field(part).value as any).field("trackingRotationOffset").value;
            for (const axis of ["x", "y", "z"]) offset.field(axis).value = on ? Math.random() * 360 : 0;
        }
    }

    function openSoundsFolder() {
        const folder = soundsPath();
        try {
            Il2Cpp.corlib.class("System.IO.Directory").method("CreateDirectory", 1).invoke(Il2Cpp.string(folder));
        } catch (e) { console.log("[sound] couldn't create folder: " + e); }
        try {
            Il2Cpp.domain.assembly("UnityEngine.IMGUIModule").image.class("UnityEngine.GUIUtility")
                .method("set_systemCopyBuffer").invoke(Il2Cpp.string(folder));
        } catch (e) { console.log("[sound] couldn't copy path: " + e); }
        let opened = false;
        try { opened = openFileApp(); } catch (e) { console.log("[sound] couldn't open file app: " + e); }
        console.log("[sound] folder: " + folder);
        sendNotification((opened ? "Path copied, go to: " : "Open CX File Explorer and go to: ") + folder, true, 15);
    }

    // Songs load a few milliseconds per frame, so the game keeps running meanwhile
    let loading: Generator<void, void, void> = null;
    let sliceEnd = 0;

    function updateSoundLoading() {
        if (!loading && playerInfoSpeechPending) {
            const text = playerInfoSpeechPending;
            playerInfoSpeechPending = "";
            loading = (function* () {
                yield; // let the on-screen notification draw before synthesis
                try {
                    const wav: ArrayBuffer = (globalThis as any).boxySynth(text);
                    if (!wav) throw new Error("speech engine returned no audio");
                    yield;
                    const sound = yield* loadWav(wav);
                    if (!findRecorder()) {
                        sendNotification(playerInfoMessage + " | No voice chat", true, 15);
                        return;
                    }
                    console.log("[player-info] speech ready: " + sound.seconds.toFixed(1) + "s");
                    startClip(sound.clip, sound.seconds, false);
                    console.log("[player-info] speech sent: recorder " + (soundRecorder ? "switched to clip" : "NOT switched"));
                    if (!soundRecorder) sendNotification(playerInfoMessage + " | Voice not sent (recorder busy)", true, 15);
                } catch (e) {
                    console.log("[player-info] speech failed: " + e);
                    sendNotification(playerInfoMessage + " | Voice failed: " + e, true, 15);
                }
            })();
        }
        if (!loading) return;
        sliceEnd = Date.now() + 4;
        const job = loading;
        // Clear the slot while advancing the generator. startClip() calls
        // stopSound(), which must not try to .return() the generator currently
        // executing. Re-queue it only when it yielded and no replacement job exists.
        loading = null;
        try {
            const result = job.next();
            if (!result.done && loading === null) loading = job;
        } catch (e) {
            if (loading === null || loading === job) loading = null;
            console.log("[sound] play failed: " + e);
            sendNotification("Sound failed: " + e);
        }
    }

    function* loadWav(source: string | ArrayBuffer): Generator<void, { clip: any, seconds: number }, void> {
        const buffer: ArrayBuffer = typeof source === "string" ? (File as any).readAllBytes(source) : source;
        const view = new DataView(buffer);
        const tag = (o: number) => String.fromCharCode(view.getUint8(o), view.getUint8(o + 1), view.getUint8(o + 2), view.getUint8(o + 3));
        if (tag(0) != "RIFF" || tag(8) != "WAVE") throw new Error("not a real .wav file");

        let format = 0, channels = 0, rate = 0, bits = 0, start = 0, size = 0;
        for (let o = 12; o + 8 <= view.byteLength;) {
            const length = view.getUint32(o + 4, true);
            if (tag(o) == "fmt ") {
                format = view.getUint16(o + 8, true);
                channels = view.getUint16(o + 10, true);
                rate = view.getUint32(o + 12, true);
                bits = view.getUint16(o + 22, true);
            } else if (tag(o) == "data") {
                start = o + 8;
                size = Math.min(length, view.byteLength - start);
            }
            o += 8 + length + (length % 2);
        }
        if ((format != 1 && format != 65534) || bits != 16 || !channels || !size) throw new Error("save it as 16-bit PCM .wav");

        const count = Math.floor(size / 2 / channels) * channels;
        const samples = new Float32Array(count);
        for (let i = 0; i < count; i++) {
            samples[i] = view.getInt16(start + i * 2, true) / 32768;
            if ((i & 4095) == 0 && Date.now() >= sliceEnd) yield;
        }

        // The voice recorder works at 44100 Hz like the other sounds, so speech from the
        // 22050 Hz engine is stretched to match rather than relying on the game to convert it.
        let final = samples, finalRate = rate;
        if (rate != 44100 && rate > 0) {
            const outFrames = Math.floor((count / channels) * 44100 / rate);
            final = new Float32Array(outFrames * channels);
            for (let f = 0; f < outFrames; f++) {
                const at = f * rate / 44100;
                const i0 = Math.floor(at), i1 = Math.min(i0 + 1, count / channels - 1), mix = at - i0;
                for (let ch = 0; ch < channels; ch++)
                    final[f * channels + ch] = samples[i0 * channels + ch] * (1 - mix) + samples[i1 * channels + ch] * mix;
                if ((f & 4095) == 0 && Date.now() >= sliceEnd) yield;
            }
            finalRate = 44100;
        }

        if (softSounds) yield* limitLoudness(final);
        return makeClip(final, channels, finalRate);
    }

    function makeClip(samples: Float32Array, channels: number, rate: number): { clip: any, seconds: number } {
        const data = Il2Cpp.array(Il2Cpp.corlib.class("System.Single"), samples.length) as any;
        data.elements.handle.writeByteArray(samples.buffer);

        const AudioClip = Il2Cpp.domain.assembly("UnityEngine.AudioModule").image.class("UnityEngine.AudioClip");
        const clip = AudioClip.method("Create", 5).invoke(Il2Cpp.string("soundboard"), samples.length / channels, channels, rate, false) as any;
        clip.method("SetData").overload("System.Single[]", "System.Int32").invoke(data, 0);
        return { clip, seconds: samples.length / channels / rate };
    }

    // MP3: decoded by Android itself, because the game doesn't include Unity's mp3 loader
    function* loadMp3(file: string): Generator<void, { clip: any, seconds: number }, void> {
        const G = globalThis as any;
        const media = G.Module.load("libmediandk.so");
        const fn = (name: string, ret: string, args: string[]) => new G.NativeFunction(media.getExportByName(name), ret, args);
        const libc = (name: string, ret: any, args: any[]) => new G.NativeFunction(G.Module.getGlobalExportByName(name), ret, args);
        const text = (t: string) => G.Memory.allocUtf8String(t);

        const open = libc("open", "int", ["pointer", "int"]);
        const close = libc("close", "int", ["int"]);
        const lseek = libc("lseek", "int64", ["int", "int64", "int"]);

        const newExtractor = fn("AMediaExtractor_new", "pointer", []);
        const deleteExtractor = fn("AMediaExtractor_delete", "int", ["pointer"]);
        const setSource = fn("AMediaExtractor_setDataSourceFd", "int", ["pointer", "int", "int64", "int64"]);
        const trackCount = fn("AMediaExtractor_getTrackCount", "size_t", ["pointer"]);
        const trackFormat = fn("AMediaExtractor_getTrackFormat", "pointer", ["pointer", "size_t"]);
        const selectTrack = fn("AMediaExtractor_selectTrack", "int", ["pointer", "size_t"]);
        const readSample = fn("AMediaExtractor_readSampleData", "ssize_t", ["pointer", "pointer", "size_t"]);
        const sampleTime = fn("AMediaExtractor_getSampleTime", "int64", ["pointer"]);
        const advance = fn("AMediaExtractor_advance", "bool", ["pointer"]);

        const getString = fn("AMediaFormat_getString", "bool", ["pointer", "pointer", "pointer"]);
        const getInt = fn("AMediaFormat_getInt32", "bool", ["pointer", "pointer", "pointer"]);
        const deleteFormat = fn("AMediaFormat_delete", "int", ["pointer"]);

        const createDecoder = fn("AMediaCodec_createDecoderByType", "pointer", ["pointer"]);
        const configure = fn("AMediaCodec_configure", "int", ["pointer", "pointer", "pointer", "pointer", "uint32"]);
        const start = fn("AMediaCodec_start", "int", ["pointer"]);
        const stop = fn("AMediaCodec_stop", "int", ["pointer"]);
        const deleteCodec = fn("AMediaCodec_delete", "int", ["pointer"]);
        const dequeueIn = fn("AMediaCodec_dequeueInputBuffer", "ssize_t", ["pointer", "int64"]);
        const inputBuffer = fn("AMediaCodec_getInputBuffer", "pointer", ["pointer", "size_t", "pointer"]);
        const queueIn = fn("AMediaCodec_queueInputBuffer", "int", ["pointer", "size_t", "long", "size_t", "uint64", "uint32"]);
        const dequeueOut = fn("AMediaCodec_dequeueOutputBuffer", "ssize_t", ["pointer", "pointer", "int64"]);
        const outputBuffer = fn("AMediaCodec_getOutputBuffer", "pointer", ["pointer", "size_t", "pointer"]);
        const releaseOut = fn("AMediaCodec_releaseOutputBuffer", "int", ["pointer", "size_t", "bool"]);
        const outputFormat = fn("AMediaCodec_getOutputFormat", "pointer", ["pointer"]);

        const number = G.Memory.alloc(8);
        const intValue = (format: any, key: string) => getInt(format, text(key), number) ? number.readS32() : 0;

        const fd = open(text(file), 0);
        if (fd < 0) throw new Error("couldn't open the file");
        let extractor: any = null, format: any = null, codec: any = null;
        try {
            const length = Number(lseek(fd, 0, 2).toString());
            extractor = newExtractor();
            if (setSource(extractor, fd, 0, length) != 0) throw new Error("Android couldn't read this file");

            let mime = "";
            const tracks = Number(trackCount(extractor).toString());
            for (let i = 0; i < tracks && !mime; i++) {
                const candidate = trackFormat(extractor, i);
                if (getString(candidate, text("mime"), number)) {
                    const type = number.readPointer().readUtf8String();
                    if (type.startsWith("audio/")) { mime = type; format = candidate; selectTrack(extractor, i); }
                }
                if (format != candidate) deleteFormat(candidate);
            }
            if (!mime) throw new Error("no audio found in this file");

            let rate = intValue(format, "sample-rate");
            let channels = intValue(format, "channel-count");
            codec = createDecoder(text(mime));
            if (codec.isNull()) throw new Error("no decoder for " + mime);
            if (configure(codec, format, G.ptr(0), G.ptr(0), 0) != 0 || start(codec) != 0) throw new Error("decoder wouldn't start");

            const info = G.Memory.alloc(32);
            const size = G.Memory.alloc(8);
            const chunks: Int16Array[] = [];
            let total = 0, inputDone = false, outputDone = false;
            while (!outputDone) {
                if (Date.now() >= sliceEnd) yield;
                let fed = false;
                if (!inputDone) {
                    const index = Number(dequeueIn(codec, 0).toString());
                    if (index >= 0) {
                        fed = true;
                        const buffer = inputBuffer(codec, index, size);
                        const read = Number(readSample(extractor, buffer, size.readU64().toNumber()).toString());
                        if (read < 0) {
                            queueIn(codec, index, 0, 0, 0, 4);
                            inputDone = true;
                        } else {
                            queueIn(codec, index, 0, read, G.uint64(sampleTime(extractor).toString()), 0);
                            advance(extractor);
                        }
                    }
                }
                const out = Number(dequeueOut(codec, info, 0).toString());
                if (out == -1 && !fed) yield; // decoder is busy, try next frame
                if (out >= 0) {
                    const offset = info.readS32();
                    const bytes = info.add(4).readS32();
                    if (bytes > 0) {
                        const chunk = new Int16Array(outputBuffer(codec, out, size).add(offset).readByteArray(bytes));
                        chunks.push(chunk);
                        total += chunk.length;
                    }
                    outputDone = (info.add(16).readU32() & 4) != 0;
                    releaseOut(codec, out, 0);
                } else if (out == -2) {
                    const changed = outputFormat(codec);
                    rate = intValue(changed, "sample-rate") || rate;
                    channels = intValue(changed, "channel-count") || channels;
                    deleteFormat(changed);
                }
            }
            if (!total || !channels || !rate) throw new Error("couldn't decode this mp3");

            const samples = new Float32Array(total - (total % channels));
            let at = 0;
            for (const chunk of chunks)
                for (let i = 0; i < chunk.length && at < samples.length; i++) {
                    samples[at++] = chunk[i] / 32768;
                    if ((at & 4095) == 0 && Date.now() >= sliceEnd) yield;
                }
            if (softSounds) yield* limitLoudness(samples);
        return makeClip(samples, channels, rate);
        } finally {
            if (codec && !codec.isNull()) { stop(codec); deleteCodec(codec); }
            if (format) deleteFormat(format);
            if (extractor) deleteExtractor(extractor);
            close(fd);
        }
    }

    function findRecorder(): any {
        try {
            const own = GorillaTagger.field("myRecorder").value as any;
            if (!own.isNull()) return own;
        } catch (e) { }
        const Recorder = Il2Cpp.domain.assembly("PhotonVoice").image.class("Photon.Voice.Unity.Recorder");
        const found = UnityEngineCore.class("UnityEngine.Object").method("FindObjectOfType", 0).inflate(Recorder).invoke() as any;
        return found.isNull() ? null : found;
    }

    function playSound(file: string) {
        stopSound();
        sendNotification("Loading sound...");
        loading = (function* () {
            const sound = yield* (/\.mp3$/i.test(file) ? loadMp3(file) : loadWav(file));
            startClip(sound.clip, sound.seconds);
        })();
    }

    let soundLoop = false;
    let soundCanHear = true;
    let soundSeconds = 0;
    let localPlayer: any = null;
    let localSource: any = null;

    // The voice recorder only sends to other players, so your own copy plays through an AudioSource
    function startLocal(clip: any, loop: boolean = soundPlaybackLoop) {
        try {
            const GameObject = UnityEngineCore.class("UnityEngine.GameObject");
            const AudioSource = Il2Cpp.domain.assembly("UnityEngine.AudioModule").image.class("UnityEngine.AudioSource");
            localPlayer = GameObject.alloc();
            localPlayer.method(".ctor", 0).invoke();
            localSource = addComponent(localPlayer, AudioSource);
            localSource.method("set_spatialBlend").invoke(0.0);
            localSource.method("set_clip").invoke(clip);
            localSource.method("set_loop").invoke(loop);
            localSource.method("set_mute").invoke(!soundCanHear);
            localSource.method("Play", 0).invoke();
        } catch (e) { console.log("[sound] local playback failed: " + e); }
    }

    function stopLocal() {
        if (!localPlayer) return;
        try { Destroy(localPlayer); } catch (e) { console.log("[sound] local stop failed: " + e); }
        localPlayer = null;
        localSource = null;
    }

    function setCanHear(on: boolean) {
        soundCanHear = on;
        try { localSource?.method("set_mute").invoke(!on); }
        catch (e) { console.log("[sound] can hear failed: " + e); }
    }

    function setLoop(on: boolean) {
        soundLoop = on;
        if (!soundRecorder) return;
        soundPlaybackLoop = on;
        try {
            soundRecorder.method("set_LoopAudioClip").invoke(on);
            localSource?.method("set_loop").invoke(on);
            // Restart so both copies stay in step and the end time is right
            soundRecorder.method("RestartRecording").invoke(...soundRecorder.method("RestartRecording").parameters.map(() => true));
            localSource?.method("Stop", 0).invoke();
            localSource?.method("Play", 0).invoke();
            soundEndTime = time + soundSeconds + 0.25;
        } catch (e) { console.log("[sound] loop failed: " + e); }
    }

    function dropHoverboard(color: any) {
                    try {
                        // the old SetHoverAllowed is gone in newer versions: log hover/grab members and try a renamed one
                        try {
                            for (const name of ["GorillaLocomotion.GTPlayer", "FreeHoverboardInstance", "FreeHoverboardManager"]) {
                                try {
                                    const klass = AssemblyCSharp.class(name) as any;
                                    for (const m of klass.methods) if (/hover|grab/i.test(m.name)) console.log("[hover] " + name + " method " + m.name + "(" + m.parameters.map((p: any) => p.type.name).join(", ") + ")");
                                    for (const f of klass.fields) if (/hover|grab/i.test(f.name)) console.log("[hover] " + name + " field " + f.type.name + " " + f.name);
                                } catch (e) { console.log("[hover] " + name + ": " + e); }
                            }
                            const player = GTPlayer as any;
                            const klass = AssemblyCSharp.class("GorillaLocomotion.GTPlayer") as any;
                            for (const m of klass.methods) {
                                if (/^set.*hover.*(allow|enable)/i.test(m.name) && m.parameters.length > 0 && m.parameters.every((p: any) => p.type.name === "System.Boolean")) {
                                    player.method(m.name).invoke(...m.parameters.map(() => true));
                                    console.log("[hover] called " + m.name);
                                }
                            }
                        } catch (e) { console.log("[hover] allow failed: " + e); }
                        // look the manager up on each press: the one cached at injection can be missing or stale
                        const manager = AssemblyCSharp.class("FreeHoverboardManager").method("get_instance").invoke() as any;
                        if (manager.isNull()) {
                            sendNotification("Hoverboard: manager not loaded here");
                            return;
                        }
                        const drop = manager.method("SendDropBoardRPC") as any;
                        const signature = drop.parameters.map((p: any) => p.type.name + " " + p.name).join(", ");
                        console.log("SendDropBoardRPC(" + signature + ")");
                        let vectors = 0;
                        const args = drop.parameters.map((p: any) => {
                            switch (p.type.name) {
                                case "UnityEngine.Vector3": return vectors++ === 0 ? rightHandTransform.method("get_position").invoke() : zeroVector;
                                case "UnityEngine.Quaternion": return identityQuaternion;
                                case "UnityEngine.Color": return color;
                                case "System.Boolean": return false;
                                case "System.Int32": return 0;
                                case "System.Single": return 0;
                                default: throw new Error("new input needed: " + signature);
                            }
                        });
                        drop.invoke(...args);
                    } catch (error) {
                        console.log("Spawn Hoverboard failed: " + error);
                        sendNotification("Hoverboard failed: " + error);
                    }
    }

    let rainbowBoards = false;

    function rainbowColor(): [number, number, number, number] {
        const hue = (Date.now() % 4000) / 4000 * 6;
        const channel = (n: number) => {
            const k = (n + hue) % 6;
            return 1 - Math.max(0, Math.min(k, 4 - k, 1));
        };
        return [channel(5), channel(3), channel(1), 1];
    }

    // Local effect: recolors the dropped boards you can see
    let boardMaterials: any[] = [];
    let nextBoardSearch = 0;
    function updateRainbowBoards() {
        try {
            if (time > nextBoardSearch) {
                nextBoardSearch = time + 3;
                boardMaterials = [];
                const boards = Object.method("FindObjectsOfType").inflate(AssemblyCSharp.class("FreeHoverboardInstance")).invoke() as any;
                for (let i = 0; i < boards.length; i++) {
                    const renderers = boards.get(i).method("GetComponentsInChildren", 0).inflate(Renderer).invoke() as any;
                    for (let j = 0; j < renderers.length; j++) boardMaterials.push(renderers.get(j).method("get_material").invoke());
                }
            }
            const color = rainbowColor();
            boardMaterials.forEach(m => m.method("set_color").invoke(color));
        } catch (e) {
            nextBoardSearch = 0;
            console.log("[hover] rainbow failed: " + e);
        }
    }

    // Soundboard recording override. Save the recorder's original source before
    // changing it, so any partial failure can always return voice chat to its
    // previous input mode.
    let soundRecorderState: { recorder: any, sourceType: any, audioClip: any, hasAudioClip: boolean, loop: boolean } = null;

    function restartVoiceRecorder(recorder: any) {
        const restart = recorder.method("RestartRecording");
        restart.invoke(...restart.parameters.map(() => true));
    }

    // Quest can fail to reopen the mic when it is restarted in the same frame the
    // source changes, so it gets one more restart half a second later.
    let micRetryAt = 0;
    let micRetryRecorder: any = null;

    function logMic(when: string, recorder: any) {
        const read = (name: string) => {
            try { const m = recorder.tryMethod(name); return m ? String(m.invoke()) : "n/a"; }
            catch (_) { return "error"; }
        };
        let source = "error";
        try { source = String((recorder.method("get_SourceType").invoke() as any).field("value__").value); } catch (_) { }
        console.log("[mic] " + when + ": source=" + source + " recording=" + read("get_IsRecording") + " recordingEnabled=" + read("get_RecordingEnabled") + " transmit=" + read("get_TransmitEnabled"));
    }

    function updateMicRetry() {
        if (!micRetryAt || Date.now() < micRetryAt) return;
        micRetryAt = 0;
        const recorder = micRetryRecorder;
        micRetryRecorder = null;
        try {
            if (!recorder || recorder.isNull() || soundRecorder) return;
            restartVoiceRecorder(recorder);
            logMic("after delayed restart", recorder);
        } catch (e) { console.log("[mic] delayed restart failed: " + e); }
    }

    function restoreVoiceRecorder(recorder: any, state: any) {
        if (!recorder || recorder.isNull()) return;
        // Restore each setting independently so one unsupported getter/setter
        // cannot prevent the microphone source from being re-enabled.
        try { if (state) recorder.method("set_LoopAudioClip").invoke(!!state.loop); } catch (e) { console.log("[sound] loop restore failed: " + e); }
        try { if (state && state.hasAudioClip && state.audioClip && !state.audioClip.isNull()) recorder.method("set_AudioClip").invoke(state.audioClip); } catch (e) { console.log("[sound] clip restore failed: " + e); }
        try {
            // Never restore to AudioClip: that would leave the real mic switched off.
            if (state && state.sourceType && state.sourceType.field("value__").value !==
                recorder.method("get_SourceType").returnType.class.field("AudioClip").value.field("value__").value) {
                recorder.method("set_SourceType").invoke(state.sourceType);
            } else {
                const enumType = recorder.method("get_SourceType").returnType.class;
                recorder.method("set_SourceType").invoke(enumType.field("Microphone").value);
            }
        } catch (e) { console.log("[sound] source restore failed: " + e); }
        // One restart only, a moment later: each restart makes a new voice stream, and
        // several in a row can leave others deaf to you while your mic still looks active.
        logMic("after stop", recorder);
        micRetryRecorder = recorder;
        micRetryAt = Date.now() + 300;
    }

    function startClip(clip: any, seconds: number, loopOverride?: boolean) {
        stopSound();
        soundPlaybackLoop = loopOverride === undefined ? soundLoop : loopOverride;
        const recorder = findRecorder();
        if (!recorder) { sendNotification("Join a room with voice chat first"); return; }

        let sourceType: any = null;
        let originalClip: any = null;
        let hasAudioClip = false;
        let originalLoop = false;
        try {
            const sourceGetter = recorder.method("get_SourceType");
            const enumType = sourceGetter.returnType.class;
            sourceType = sourceGetter.invoke();
            const clipGetter = recorder.tryMethod("get_AudioClip");
            if (clipGetter) { originalClip = clipGetter.invoke(); hasAudioClip = true; }
            const loopGetter = recorder.tryMethod("get_LoopAudioClip");
            if (loopGetter) originalLoop = !!loopGetter.invoke();

            micRetryAt = 0;
            logMic("before sound", recorder);

            // Set the recovery handle BEFORE the first recorder mutation.
            soundRecorder = recorder;
            soundRecorderState = { recorder, sourceType, audioClip: originalClip, hasAudioClip, loop: originalLoop };

            recorder.method("set_AudioClip").invoke(clip);
            recorder.method("set_LoopAudioClip").invoke(soundPlaybackLoop);
            recorder.method("set_SourceType").invoke(enumType.field("AudioClip").value);
            restartVoiceRecorder(recorder);
            soundEndTime = time + seconds + 0.25;
            soundSeconds = seconds;
            startLocal(clip, soundPlaybackLoop);
        } catch (e) {
            console.log("[sound] playback setup failed: " + e);
            stopSound();
            sendNotification("Soundboard failed; microphone restore attempted");
        }
    }

    function stopSound() {
        loading?.return();
        loading = null;
        stopLocal();
        const recorder = soundRecorder || (soundRecorderState ? soundRecorderState.recorder : null);
        const state = soundRecorderState;
        soundRecorder = null;
        soundRecorderState = null;
        soundPlaybackLoop = false;
        if (!recorder) return;
        restoreVoiceRecorder(recorder, state);
    }

    function restoreMicrophoneNow() {
        stopSound();
        const recorder = findRecorder();
        if (!recorder) { sendNotification("No Photon Voice recorder found"); return; }
        try {
            const enumType = recorder.method("get_SourceType").returnType.class;
            recorder.method("set_LoopAudioClip").invoke(false);
            recorder.method("set_SourceType").invoke(enumType.field("Microphone").value);
            restartVoiceRecorder(recorder);
            micRetryRecorder = recorder;
            micRetryAt = Date.now() + 500;
            const isRecording = recorder.tryMethod("get_IsRecording");
            if (isRecording && !isRecording.invoke()) {
                sendNotification("Mic restart requested; Quest permission/input may still be blocked");
            } else {
                sendNotification("Microphone recorder restarted");
            }
        } catch (e) {
            console.log("[sound] manual microphone restore failed: " + e);
            sendNotification("Mic restore failed: check Quest microphone permission");
        }
    }

    // Auto-saved preferences: settings, favorites and switched-on mods
    let prefsReady = false;
    let lastPrefs = "";
    let nextSave = 0;

    function prefsPath(): string {
        const path = UnityEngineCore.class("UnityEngine.Application").method("get_persistentDataPath").invoke() as any;
        return path.content + "/menu-prefs.json";
    }

    function currentPrefs(): string {
        const toggles: { [name: string]: boolean } = {};
        buttons.flat().forEach(b => { if (b.isTogglable) toggles[b.buttonText] = b.enabled; });
        const favorites = buttons[11].map(b => b.buttonText).filter(n => n != "Exit Favorite Mods");
        return JSON.stringify({ colorChoice, themeIndex, buttonIndex, favoriteColor, menuscale, flySpeed, favorites, toggles });
    }

    function loadPrefs() {
        let saved: any;
        try { saved = JSON.parse((File as any).readAllText(prefsPath())); }
        catch (e) { console.log("[menu] no saved preferences yet"); return; }

        const cycle = (name: string) => { try { getIndex(name).method(); } catch (e) { console.log(name + ": " + e); } };
        if (typeof saved.themeIndex == "number") { themeIndex = (saved.themeIndex + 10) % 11; cycle("Change Menu Theme"); }
        if (typeof saved.buttonIndex == "number") { buttonIndex = (saved.buttonIndex + 4) % 5; cycle("Change Button Sound"); }
        favoriteColor = saved.favoriteColor ?? favoriteColor;
        if (saved.colorChoice?.length == 3) colorChoice = saved.colorChoice;
        applyColors();
        menuscale = saved.menuscale ?? menuscale;
        flySpeed = saved.flySpeed ?? flySpeed;

        (saved.favorites ?? []).forEach((name: string) => {
            const b = getIndex(name);
            if (b && !buttons[11].includes(b)) buttons[11].push(b);
        });

        buttons.flat().forEach(b => {
            const on = saved.toggles?.[b.buttonText];
            if (!b.isTogglable || typeof on != "boolean" || on == b.enabled) return;
            b.enabled = on;
            try { on ? b.enableMethod?.() : b.disableMethod?.(); }
            catch (e) { console.log(b.buttonText + ": " + e); }
        });
        console.log("[menu] preferences loaded");
    }

    function updatePrefs() {
        if (frameCount < 300) return;
        if (!prefsReady) {
            prefsReady = true;
            refreshSounds(true);
            loadPrefs();
            lastPrefs = currentPrefs();
            return;
        }
        if (time < nextSave) return;
        nextSave = time + 2;
        const now = currentPrefs();
        if (now != lastPrefs) {
            (File as any).writeAllText(prefsPath(), now);
            lastPrefs = now;
        }
    }

    const ButtonActivation = GorillaReportButton.method("OnTriggerEnter");
    ButtonActivation.implementation = function (collider) {
        const rawName = this.method("get_name").invoke().toString();

        if (rawName.length > 1 && rawName[1] == "@") {
            if (collider.handle.equals(referenceCollider.handle)) {
                const goName = rawName.substring(2, rawName.length - 1);
                const _time = Time.method("get_time").invoke();

                if (_time > buttonClickDelay) {
                    buttonClickDelay = _time + 0.2;

                    const button = getIndex(goName)
                    playButtonSound();
                    if (button) {
                        if (leftGrab) {
                            toggleFavorite(button);
                            reloadMenu();
                        } else {
                            if (button.isTogglable) {
                                button.enabled = !button.enabled;

                                reloadMenu();
                                if (button?.enabled) {
                                    if (button.toolTip && buttonNotifications)
                                        sendNotification("<color=grey>[</color><color=green>ENABLE</color><color=grey>]</color> " + button.toolTip, false);
                                    button.enableMethod?.();
                                } else {
                                    if (button.toolTip && buttonNotifications)
                                        sendNotification("<color=grey>[</color><color=red>DISABLE</color><color=grey>]</color> " + button.toolTip, false);
                                    button?.disableMethod?.();
                                }

                            } else {
                                reloadMenu();
                                if (button.toolTip && buttonNotifications)
                                    sendNotification("<color=grey>[</color><color=green>ENABLE</color><color=grey>]</color> " + button.toolTip, false);
                                button?.method?.();
                            }
                            if (getCategoryIndex(button) == 12 && !enabledRecent)
                                loadEnabled();
                        }
                    }
                }
            }

            return;
        }

        return this.method("OnTriggerEnter").invoke(collider);
    };

    const VRRigOnDisable = VRRig.method("OnDisable");
    VRRigOnDisable.implementation = function () {
        if (this.handle.equals(LocalRig.handle)) {
            return;
        }

        return this.method("OnDisable").invoke();
    };

    // Ghost: stop the local rig from following the body while it is switched off
    const rigPostTick = VRRig.tryMethod("PostTick");
    if (rigPostTick) {
        rigPostTick.implementation = function () {
            if (this.handle.equals(LocalRig.handle) && !LocalRig.method("get_enabled").invoke()) {
                return;
            }

            return this.method("PostTick").invoke();
        };
        console.log("[menu] ghost hook ready");
    } else {
        console.log("[menu] ghost hook missing: VRRig has no PostTick");
    }

    const SendReport = MonkeAgent.method("SendReport");
    SendReport.implementation = function () {
        return;
    }

    // Custom boards
    {
        let boardIndex = 0;
        const forest = getTransform(getObject("Environment Objects/LocalObjects_Prefab/TreeRoom"));
        const childCount = forest.method("get_childCount").invoke();

        for (let i = 0; i < childCount; i++) {
            const child = forest.method("GetChild").invoke(i);
            const gameObject = child.method("get_gameObject").invoke();
            if (gameObject.method("get_name").invoke().toString().includes("UnityTempFile")) {
                boardIndex++;
                if (boardIndex == 6) {
                    boardMaterial = Material.new();
                    Material.method("CreateWithShader").invoke(boardMaterial, UberShader);

                    getComponent(gameObject, Renderer).method("set_material").invoke(boardMaterial);
                    boardMaterial.method("set_color").invoke(bgColor);
                    break;
                }
            }
        }

        let modCount = 0;
        buttons.forEach((category, categoryIndex) => {
            if (categoryIndex == 12) {
                modCount += 1;
            } else {
                modCount += category.length;
            }
        }); 

        const motdTitle = getComponent(getObject("Environment Objects/LocalObjects_Prefab/TreeRoom/motdHeadingText"), TextMeshPro);
        motdTitle.method("set_text").invoke(Il2Cpp.string("Thanks for using BoxyMenu!"));

        const motdText = getComponent(getObject("Environment Objects/LocalObjects_Prefab/TreeRoom/motdBodyText"), TextMeshPro);
        motdText.method("set_fontSize").invoke(100);
        motdText.method("set_text").invoke(Il2Cpp.string(
`You are currently using BoxyMenu build ${version}. This is an adaptation of an open-source Quest menu by @goldentrophy and @crimsoncauldron. There are a total of <b>${modCount}</b> mods on this menu. This menu runs standalone. <color=red>Use at your own risk; you are responsible for any account or gameplay consequences.</color>`
));
    }

    // Mod-sided crown: only drawn on headsets running this menu
    const crownId = "9A54CAD06157A715";
    let crown: any = null;
    const crownPng = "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";

    function crownHead(): any {
        const me = PhotonNetwork.method("get_LocalPlayer").invoke() as any;
        const myId = me.isNull() ? null : me.method("get_UserId").invoke();
        if (myId && !myId.isNull() && myId.content === crownId) return getTransform(headCollider).method("get_position").invoke();
        for (const { id, rig } of visibleRigs()) {
            if (id === crownId) return getTransform(rig).method("get_position").invoke();
        }
        return null;
    }

    function createCrown(): any {
        const bytes = Il2Cpp.corlib.class("System.Convert").method("FromBase64String").invoke(Il2Cpp.string(crownPng));
        const Texture2D = UnityEngineCore.class("UnityEngine.Texture2D");
        const texture = Texture2D.alloc();
        texture.method(".ctor", 2).invoke(2, 2);
        Il2Cpp.domain.assembly("UnityEngine.ImageConversionModule").image.class("UnityEngine.ImageConversion").method("LoadImage", 2).overload("UnityEngine.Texture2D", "System.Byte[]").invoke(texture, bytes);

        const GameObject2 = GameObject.alloc();
        GameObject2.method(".ctor", 1).invoke(Il2Cpp.string("MSCrown"));
        addComponent(GameObject2, Canvas).method("set_renderMode").invoke(2);
        const image = addComponent(GameObject2, Il2Cpp.domain.assembly("UnityEngine.UI").image.class("UnityEngine.UI.RawImage"));
        image.method("set_texture").invoke(texture);
        getTransform(GameObject2).method("set_localScale").invoke([0.0035, 0.0035, 0.0035]);
        Object.method("DontDestroyOnLoad").invoke(GameObject2);
        return GameObject2;
    }

    function updateCrown() {
        const head = crownHead();
        if (head == null) {
            if (crown != null) Destroy(crown);
            crown = null;
            return;
        }
        if (crown == null) crown = createCrown();

        faceViewer(crown, [head.field("x").value, head.field("y").value + (nameTags ? 0.85 : 0.6), head.field("z").value]);
    }

    // Model readers: each returns xyz points, triangle indices and one colour
    function fan(out: number[], face: number[]) {
        for (let i = 2; i < face.length; i++) out.push(face[0], face[i - 1], face[i]);
    }

    function parseObj(text: string) {
        const points: number[] = [], triangles: number[] = [];
        for (const line of text.split("\n")) {
            const part = line.trim().split(/\s+/);
            if (part[0] == "v") points.push(+part[1], +part[2], +part[3]);
            else if (part[0] == "f") fan(triangles, part.slice(1).map(p => {
                const n = parseInt(p, 10);
                return n < 0 ? points.length / 3 + n : n - 1;
            }));
        }
        return { points, triangles, color: [1, 1, 1, 1] };
    }

    function utf8(bytes: Uint8Array): string {
        let text = "";
        for (let i = 0; i < bytes.length; i++) text += String.fromCharCode(bytes[i]);
        return text;
    }

    function parseGlb(buffer: ArrayBuffer) {
        const view = new DataView(buffer);
        if (view.getUint32(0, true) != 0x46546C67) throw new Error("not a .glb file");
        const jsonLength = view.getUint32(12, true);
        const gltf = JSON.parse(utf8(new Uint8Array(buffer, 20, jsonLength)));
        if ((gltf.extensionsRequired ?? []).some((e: string) => /draco|meshopt/i.test(e))) throw new Error("export without compression");
        const bin = 28 + jsonLength;
        const points: number[] = [], triangles: number[] = [];
        let color = [1, 1, 1, 1];

        const read = (index: number): number[] => {
            const a = gltf.accessors[index], b = gltf.bufferViews[a.bufferView];
            const width = a.type == "VEC3" ? 3 : 1;
            const size = a.componentType == 5121 ? 1 : a.componentType == 5123 ? 2 : 4;
            const out: number[] = [];
            for (let i = 0; i < a.count; i++) for (let c = 0; c < width; c++) {
                const o = bin + (b.byteOffset ?? 0) + (a.byteOffset ?? 0) + i * (b.byteStride ?? width * size) + c * size;
                out.push(a.componentType == 5126 ? view.getFloat32(o, true) : size == 1 ? view.getUint8(o)
                    : size == 2 ? view.getUint16(o, true) : view.getUint32(o, true));
            }
            return out;
        };

        const visit = (index: number, parents: any[]) => {
            const node = gltf.nodes[index], chain = [node, ...parents];
            for (const prim of node.mesh == null ? [] : gltf.meshes[node.mesh].primitives) {
                if ((prim.mode ?? 4) != 4) continue;
                const base = points.length / 3, p = read(prim.attributes.POSITION);
                for (let i = 0; i < p.length; i += 3) {
                    let v = [p[i], p[i + 1], p[i + 2]];
                    for (const n of chain) {
                        if (n.matrix) {
                            const m = n.matrix;
                            v = [0, 1, 2].map(r => m[r] * v[0] + m[r + 4] * v[1] + m[r + 8] * v[2] + m[r + 12]);
                        } else {
                            const s = n.scale ?? [1, 1, 1], [x, y, z, w] = n.rotation ?? [0, 0, 0, 1], t = n.translation ?? [0, 0, 0];
                            const a = v[0] * s[0], b = v[1] * s[1], c = v[2] * s[2];
                            const i1 = 2 * (y * c - z * b), j1 = 2 * (z * a - x * c), k1 = 2 * (x * b - y * a);
                            v = [a + w * i1 + y * k1 - z * j1 + t[0], b + w * j1 + z * i1 - x * k1 + t[1], c + w * k1 + x * j1 - y * i1 + t[2]];
                        }
                    }
                    points.push(v[0], v[1], v[2]);
                }
                const indices = prim.indices == null ? p.map((_, i) => i).slice(0, p.length / 3) : read(prim.indices);
                for (const i of indices) triangles.push(base + i);
                const factor = gltf.materials?.[prim.material]?.pbrMetallicRoughness?.baseColorFactor;
                if (factor) color = factor;
            }
            (node.children ?? []).forEach((child: number) => visit(child, chain));
        };
        gltf.scenes[gltf.scene ?? 0].nodes.forEach((n: number) => visit(n, []));
        return { points, triangles, color };
    }

    // Small zlib decompressor for the packed arrays inside binary FBX files
    function inflate(data: Uint8Array, size: number): Uint8Array {
        const out = new Uint8Array(size);
        let pos = 2, bit = 0, n = 0;
        const bits = (count: number) => {
            let value = 0;
            for (let i = 0; i < count; i++) {
                value |= ((data[pos] >> bit) & 1) << i;
                if (++bit == 8) { bit = 0; pos++; }
            }
            return value;
        };
        const tree = (lengths: number[]) => {
            const counts = new Array(16).fill(0), symbols: number[] = [];
            for (let len = 1; len < 16; len++) lengths.forEach((l, s) => { if (l == len) { counts[len]++; symbols.push(s); } });
            return { counts, symbols };
        };
        const decode = (t: { counts: number[], symbols: number[] }) => {
            let code = 0, first = 0, index = 0;
            for (let len = 1; len < 16; len++) {
                code |= bits(1);
                if (code - first < t.counts[len]) return t.symbols[index + code - first];
                index += t.counts[len];
                first = (first + t.counts[len]) << 1;
                code <<= 1;
            }
            throw new Error("damaged file");
        };
        const lengthBase = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
        const distBase = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
        let last = 0;
        while (!last) {
            last = bits(1);
            const type = bits(2);
            if (type == 0) {
                if (bit) { bit = 0; pos++; }
                const length = data[pos] | (data[pos + 1] << 8);
                out.set(data.subarray(pos + 4, pos + 4 + length), n);
                n += length;
                pos += 4 + length;
                continue;
            }
            let lit: number[] = [], dist: number[] = [];
            if (type == 1) {
                for (let i = 0; i < 288; i++) lit.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8);
                dist = new Array(30).fill(5);
            } else {
                const hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4;
                const codes = new Array(19).fill(0);
                [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15].slice(0, hc).forEach(i => codes[i] = bits(3));
                const codeTree = tree(codes), all: number[] = [];
                while (all.length < hl + hd) {
                    const s = decode(codeTree);
                    if (s < 16) { all.push(s); continue; }
                    const value = s == 16 ? all[all.length - 1] : 0;
                    for (let r = s == 16 ? 3 + bits(2) : s == 17 ? 3 + bits(3) : 11 + bits(7); r > 0; r--) all.push(value);
                }
                lit = all.slice(0, hl);
                dist = all.slice(hl);
            }
            const litTree = tree(lit), distTree = tree(dist);
            for (let s = decode(litTree); s != 256; s = decode(litTree)) {
                if (s < 256) { out[n++] = s; continue; }
                const i = s - 257;
                const length = lengthBase[i] + bits(i < 8 || i == 28 ? 0 : (i >> 2) - 1);
                const d = decode(distTree);
                const back = distBase[d] + bits(d < 4 ? 0 : (d >> 1) - 1);
                for (let k = 0; k < length; k++, n++) out[n] = out[n - back];
            }
        }
        return out;
    }

    function parseFbx(buffer: ArrayBuffer) {
        const view = new DataView(buffer), bytes = new Uint8Array(buffer);
        if (utf8(bytes.subarray(0, 18)) != "Kaydara FBX Binary") throw new Error("export as BINARY fbx");
        const wide = view.getUint32(23, true) >= 7500;
        const word = (o: number) => wide ? Number(view.getBigUint64(o, true)) : view.getUint32(o, true);
        const step = wide ? 8 : 4;

        const readNode = (at: number): any => {
            const end = word(at), count = word(at + step);
            if (!end) return null;
            let o = at + step * 3;
            const nameLength = bytes[o];
            const node: any = { name: utf8(bytes.subarray(o + 1, o + 1 + nameLength)), props: [], children: [], end };
            o += 1 + nameLength;
            for (let i = 0; i < count; i++) {
                const type = String.fromCharCode(bytes[o++]);
                if (type == "S" || type == "R") {
                    const length = view.getUint32(o, true);
                    node.props.push(utf8(bytes.subarray(o + 4, o + 4 + Math.min(length, 200))));
                    o += 4 + length;
                } else if ("fdlib".includes(type)) {
                    const length = view.getUint32(o, true), packed = view.getUint32(o + 4, true), stored = view.getUint32(o + 8, true);
                    const size = type == "d" || type == "l" ? 8 : type == "b" ? 1 : 4;
                    if (type == "d" || type == "i" || type == "f") {
                        let raw: Uint8Array = bytes.slice(o + 12, o + 12 + stored);
                        if (packed) raw = inflate(raw, length * size);
                        const data = new DataView(raw.buffer), values: number[] = [];
                        for (let k = 0; k < length; k++) values.push(type == "d" ? data.getFloat64(k * 8, true)
                            : type == "f" ? data.getFloat32(k * 4, true) : data.getInt32(k * 4, true));
                        node.props.push(values);
                    } else node.props.push(null);
                    o += 12 + stored;
                } else {
                    node.props.push(type == "D" ? view.getFloat64(o, true) : type == "F" ? view.getFloat32(o, true)
                        : type == "I" ? view.getInt32(o, true) : type == "L" ? Number(view.getBigInt64(o, true)) : null);
                    o += type == "D" || type == "L" ? 8 : type == "Y" ? 2 : type == "C" || type == "B" ? 1 : 4;
                }
            }
            while (o < end) {
                const child = readNode(o);
                if (!child) break;
                node.children.push(child);
                o = child.end;
            }
            return node;
        };

        const roots: any[] = [];
        for (let o = 27; o < buffer.byteLength;) {
            const node = readNode(o);
            if (!node) break;
            roots.push(node);
            o = node.end;
        }
        const section = (name: string): any[] => roots.find(n => n.name == name)?.children ?? [];
        const objects = section("Objects"), links = section("Connections").filter(c => c.props[0] == "OO");
        const parentModel = (id: number) => {
            for (const link of links) if (link.props[1] == id) {
                const model = objects.find(n => n.name == "Model" && n.props[0] == link.props[2]);
                if (model) return model;
            }
            return null;
        };

        const points: number[] = [], triangles: number[] = [];
        for (const geometry of objects.filter(n => n.name == "Geometry")) {
            const v: number[] = geometry.children.find((c: any) => c.name == "Vertices")?.props[0];
            const faces: number[] = geometry.children.find((c: any) => c.name == "PolygonVertexIndex")?.props[0];
            if (!v || !faces) continue;
            const chain: any[] = [];
            for (let m = parentModel(geometry.props[0]); m && chain.length < 32; m = parentModel(m.props[0])) chain.push(m);
            const base = points.length / 3;
            for (let i = 0; i < v.length; i += 3) {
                let p = [v[i], v[i + 1], v[i + 2]];
                for (const model of chain) {
                    const list = model.children.find((c: any) => c.name == "Properties70")?.children ?? [];
                    const get = (name: string, fallback: number) => {
                        const found = list.find((c: any) => c.props[0] == name);
                        return found ? found.props.slice(4, 7) : [fallback, fallback, fallback];
                    };
                    const s = get("Lcl Scaling", 1), t = get("Lcl Translation", 0);
                    p = p.map((c, k) => c * s[k]);
                    for (const degrees of [get("Lcl Rotation", 0), get("PreRotation", 0)]) {
                        for (let axis = 0; axis < 3; axis++) {
                            const r = degrees[axis] * Math.PI / 180, a = (axis + 1) % 3, b = (axis + 2) % 3;
                            const pa = p[a], pb = p[b];
                            p[a] = pa * Math.cos(r) - pb * Math.sin(r);
                            p[b] = pa * Math.sin(r) + pb * Math.cos(r);
                        }
                    }
                    p = p.map((c, k) => c + t[k]);
                }
                points.push(p[0], p[1], p[2]);
            }
            let face: number[] = [];
            for (const index of faces) {
                face.push(base + (index < 0 ? ~index : index));
                if (index < 0) { fan(triangles, face); face = []; }
            }
        }
        return { points, triangles, color: [1, 1, 1, 1] };
    }

    // Cosmetics: imported models. Menu users see them if they have the same file in their Cosmetics folder.
    let equipped = { name: "", size: 1, height: 0 };
    let preview = false;
    const shown: { [who: string]: { key: string, object: any } } = {};
    let remote: { [id: string]: { name: string, size: number, height: number } } = {};
    let nextRemoteRead = 0;
    const meshCache: { [name: string]: { mesh: any, color: any } } = {};

    function cosmeticsPath(): string {
        const path = UnityEngineCore.class("UnityEngine.Application").method("get_persistentDataPath").invoke() as any;
        const folder = path.content + "/Cosmetics";
        Il2Cpp.corlib.class("System.IO.Directory").method("CreateDirectory", 1).invoke(Il2Cpp.string(folder));
        return folder;
    }

    function refreshCosmetics(quiet: boolean = false) {
        try {
            const files = Il2Cpp.corlib.class("System.IO.Directory").method("GetFiles", 1).invoke(Il2Cpp.string(cosmeticsPath())) as any;
            buttons[16].splice(9).forEach(b => buttonMap.delete(b.buttonText));
            for (let i = 0; i < files.length; i++) {
                const file: string = files.get(i).content;
                if (!/\.(obj|glb|fbx)$/i.test(file)) continue;
                const name = file.substring(file.lastIndexOf("/") + 1);
                const button = new ButtonInfo({ buttonText: name, method: () => equipCosmetic(name), isTogglable: false });
                buttons[16].push(button);
                buttonMap.set(name, button);
            }
            globalThis.Object.keys(meshCache).forEach(k => delete meshCache[k]);
            globalThis.Object.keys(shown).forEach(hideCosmetic);
            if (!quiet) sendNotification((buttons[16].length - 9) + " models found");
        } catch (e) { sendNotification("Cosmetics failed: " + e); }
    }

    // Looks up a generic Android method, e.g. Call<T>(string, object[])
    function androidMethod(target: any, name: string, type: any): any {
        for (let klass = target.class; klass != null; klass = klass.parent) {
            const found = klass.methods.find((m: any) => m.name == name && m.isGeneric && m.parameterCount == 2
                && m.parameters[1].type.name == "System.Object[]");
            if (found) return found.inflate(type).bind(target);
        }
        throw new Error("no Android method " + name);
    }

    function copyPlayerIdToClipboard(playerId: string): boolean {
        try {
            Il2Cpp.domain.assembly("UnityEngine.IMGUIModule").image.class("UnityEngine.GUIUtility")
                .method("set_systemCopyBuffer").invoke(Il2Cpp.string(playerId));
            return true;
        } catch (e) {
            console.log("[id-gun] clipboard copy failed: " + e);
            return false;
        }
    }

    function openFileApp(): boolean {
        const jni = Il2Cpp.domain.assembly("UnityEngine.AndroidJNIModule").image;
        const JavaObject = jni.class("UnityEngine.AndroidJavaObject");
        const unity = jni.class("UnityEngine.AndroidJavaClass").alloc();
        unity.method(".ctor", 1).invoke(Il2Cpp.string("com.unity3d.player.UnityPlayer"));
        const none = () => Il2Cpp.array(SystemObject, 0);
        const current = unity.class.parent.methods.find((m: any) => m.name == "GetStatic" && m.isGeneric && m.parameterCount == 1)
            .inflate(JavaObject).bind(unity).invoke(Il2Cpp.string("currentActivity"));
        const manager = androidMethod(current, "Call", JavaObject).invoke(Il2Cpp.string("getPackageManager"), none());
        // CX File Explorer first, then Android's Files app
        for (const pkg of ["com.cxinventor.file.explorer", "com.google.android.documentsui", "com.android.documentsui"]) {
            try {
                const intent = androidMethod(manager, "Call", JavaObject).invoke(Il2Cpp.string("getLaunchIntentForPackage"),
                    Il2Cpp.array(SystemObject, [Il2Cpp.string(pkg).object]));
                if (intent.isNull()) continue;
                current.method("Call", 2).overload("System.String", "System.Object[]")
                    .invoke(Il2Cpp.string("startActivity"), Il2Cpp.array(SystemObject, [intent]));
                return true;
            } catch (e) { console.log("[cosmetic] " + pkg + ": " + e); }
        }
        return false;
    }

    function importCosmetic() {
        const folder = cosmeticsPath();
        try {
            Il2Cpp.domain.assembly("UnityEngine.IMGUIModule").image.class("UnityEngine.GUIUtility")
                .method("set_systemCopyBuffer").invoke(Il2Cpp.string(folder));
        } catch (e) { console.log("[cosmetic] couldn't copy path: " + e); }
        let opened = false;
        try { opened = openFileApp(); } catch (e) { console.log("[cosmetic] open failed: " + e); }
        console.log("[cosmetic] folder: " + folder);
        sendNotification((opened ? "Copy models to: " : "Open CX or Files, copy models to: ") + folder, true, 15);
    }

    function equipCosmetic(name: string) {
        try {
            if (name) loadModel(name);
            equipped.name = name;
            publishCosmetic();
            sendNotification(name ? "Wearing " + name : "Cosmetic removed");
        } catch (e) { console.log("[cosmetic] " + e); sendNotification("Model failed: " + e); }
    }

    function adjustCosmetic(size: number, height: number) {
        equipped.size = Math.max(0.2, Math.min(5, equipped.size * size));
        equipped.height = Math.max(-1, Math.min(2, equipped.height + height));
        publishCosmetic();
    }

    // Saves the choice and shares it with other menu users through a Photon player property
    function publishCosmetic() {
        const json = JSON.stringify(equipped);
        (File as any).writeAllText(cosmeticsPath() + "/equipped.json", json);
        setProperty("msCos", json);
    }

    const logged: { [message: string]: boolean } = {};
    function logOnce(message: string) {
        if (!logged[message]) { logged[message] = true; console.log(message); }
    }

    // get_CustomProperties is stripped from this game build, so fall back to the field behind it
    function readProperty(player: any, key: string): any {
        const getter = player.tryMethod("get_CustomProperties");
        let table: any = getter ? getter.invoke() : null;
        if (!table) {
            const field = player.class.fields.find((f: any) => !f.isStatic && f.type.name == "ExitGames.Client.Photon.Hashtable");
            if (!field) { logOnce("[share] no player property table in this build"); return null; }
            table = player.field(field.name).value;
        }
        if (table.isNull()) return null;
        return table.method("get_Item").overload("System.Object").invoke(Il2Cpp.string(key).object);
    }

    function setProperty(key: string, json: string) {
        const Hashtable = Il2Cpp.domain.assembly("Photon3Unity3D").image.class("ExitGames.Client.Photon.Hashtable");
        const table = Hashtable.alloc();
        table.method(".ctor", 0).invoke();
        table.method("set_Item").overload("System.Object", "System.Object").invoke(Il2Cpp.string(key).object, Il2Cpp.string(json).object);
        const me = PhotonNetwork.method("get_LocalPlayer").invoke() as any;
        me.method("SetCustomProperties", 3).invoke(table, NULL, NULL);
    }

    function readRemoteCosmetics() {
        remote = {};
        const players = PhotonNetwork.method("get_PlayerListOthers").invoke() as any;
        for (let i = 0; i < players.length; i++) {
            try {
                const player = players.get(i);
                const value = readProperty(player, "msCos");
                if (!value || value.isNull()) continue;
                const data = JSON.parse(new Il2Cpp.String(value.handle).content);
                // Only accept plain file names from other players
                if (typeof data.name != "string" || /[\/\\]/.test(data.name)) continue;
                remote[player.method("get_UserId").invoke().content] = {
                    name: data.name,
                    size: Math.max(0.2, Math.min(5, Number(data.size) || 1)),
                    height: Math.max(-1, Math.min(2, Number(data.height) || 0))
                };
            } catch (e) { logOnce("[cosmetic] bad player data: " + e); }
        }
    }

    function loadModel(name: string) {
        if (meshCache[name]) return meshCache[name];
        const path = cosmeticsPath() + "/" + name;
        const lower = name.toLowerCase();
        const model = lower.endsWith(".obj") ? parseObj((File as any).readAllText(path))
            : lower.endsWith(".glb") ? parseGlb((File as any).readAllBytes(path))
                : parseFbx((File as any).readAllBytes(path));
        return meshCache[name] = { mesh: buildMesh(model.points, model.triangles), color: model.color };
    }

    // Centers the model, makes it 0.35m big and builds a Unity mesh
    function buildMesh(points: number[], triangles: number[]): any {
        const count = points.length / 3;
        if (!count || !triangles.length) throw new Error("no mesh in file");
        if (count > 65000) throw new Error("too many vertices (max 65000)");
        const low = [Infinity, Infinity, Infinity], high = [-Infinity, -Infinity, -Infinity];
        points.forEach((v, i) => { low[i % 3] = Math.min(low[i % 3], v); high[i % 3] = Math.max(high[i % 3], v); });
        const scale = 0.35 / (Math.max(high[0] - low[0], high[1] - low[1], high[2] - low[2]) || 1);

        const vertices = new Float32Array(points.length);
        for (let i = 0; i < points.length; i++) {
            const axis = i % 3;
            const origin = axis == 1 ? low[1] : (low[axis] + high[axis]) / 2;
            vertices[i] = (points[i] - origin) * scale * (axis == 0 ? -1 : 1); // Unity is left handed
        }
        const indices = new Int32Array(triangles.length);
        for (let i = 0; i < triangles.length; i += 3) {
            indices[i] = triangles[i];
            indices[i + 1] = triangles[i + 2];
            indices[i + 2] = triangles[i + 1];
        }

        const vertexArray = Il2Cpp.array(Vector3, count) as any;
        vertexArray.elements.handle.writeByteArray(vertices.buffer);
        const indexArray = Il2Cpp.array(Il2Cpp.corlib.class("System.Int32"), indices.length) as any;
        indexArray.elements.handle.writeByteArray(indices.buffer);

        const mesh = UnityEngineCore.class("UnityEngine.Mesh").alloc();
        mesh.method(".ctor", 0).invoke();
        mesh.method("set_vertices").invoke(vertexArray);
        mesh.method("set_triangles", 1).invoke(indexArray);
        mesh.method("RecalculateNormals", 0).invoke();
        keep(mesh);
        return mesh;
    }

    function meshObject(model: { mesh: any, color: any }): any {
        const object = createObject(zeroVector, identityQuaternion, oneVector, 3, model.color);
        Destroy(getComponent(object, BoxCollider));
        getComponent(object, UnityEngineCore.class("UnityEngine.MeshFilter")).method("set_mesh").invoke(model.mesh);
        Object.method("DontDestroyOnLoad").invoke(object);
        return object;
    }

    function hideCosmetic(who: string) {
        if (shown[who]) Destroy(shown[who].object);
        delete shown[who];
    }

    function showCosmetic(who: string, data: { name: string, size: number, height: number }, position: number[]) {
        if (!shown[who] || shown[who].key != data.name) {
            hideCosmetic(who);
            if (!buttonMap.has(data.name)) return; // this headset doesn't have that file
            try { shown[who] = { key: data.name, object: meshObject(loadModel(data.name)) }; }
            catch (e) { shown[who] = { key: data.name, object: null }; console.log("[cosmetic] " + e); }
        }
        const object = shown[who].object;
        if (object == null) return;
        const transform = getTransform(object);
        transform.method("set_position").invoke([position[0], position[1] + 0.25 + data.height, position[2]]);
        transform.method("set_localScale").invoke([data.size, data.size, data.size]);
    }

    let cosmeticsReady = false;
    let joinedRoom = false;
    function updateCosmetics() {
        if (frameCount < 300) return;
        if (!cosmeticsReady) {
            cosmeticsReady = true;
            refreshCosmetics(true);
            try { equipped = { ...equipped, ...JSON.parse((File as any).readAllText(cosmeticsPath() + "/equipped.json")) }; }
            catch (e) { console.log("[cosmetic] nothing equipped yet"); }
        }
        const present: { [who: string]: boolean } = {};
        const inRoom = PhotonNetwork.method("get_InRoom").invoke() as any;
        if (inRoom && !joinedRoom && equipped.name) publishCosmetic();
        joinedRoom = inRoom;
        if (inRoom) {
            if (time > nextRemoteRead) { nextRemoteRead = time + 1; readRemoteCosmetics(); }
            for (const rig of getRigs()) {
                const owner = rig.method("get_Creator").invoke();
                if (owner.isNull()) continue;
                const id = owner.method("get_UserId").invoke();
                if (id.isNull() || !remote[id.content]) continue;
                const p = getTransform(rig).method("get_position").invoke() as any;
                present[id.content] = true;
                showCosmetic(id.content, remote[id.content], [p.field("x").value, p.field("y").value, p.field("z").value]);
            }
        }
        // You can't see the top of your own head, so preview puts it in front of you
        if (preview && equipped.name) {
            const head = getTransform(headCollider);
            const p = head.method("get_position").invoke() as any;
            const f = head.method("get_forward").invoke() as any;
            present.me = true;
            showCosmetic("me", equipped, [p.field("x").value + f.field("x").value, p.field("y").value - 0.45, p.field("z").value + f.field("z").value]);
        }
        globalThis.Object.keys(shown).filter(who => !present[who]).forEach(hideCosmetic);
    }

    // Colour editor: shows 0-9 like the game, or 0-255
    let color255 = false;
    let fastSteps = false;
    function changeColor(channel: number, direction: number) {
        const keys = ["redValue", "greenValue", "blueValue"];
        const color = keys.map(k => PlayerPrefs.method("GetFloat", 1).invoke(Il2Cpp.string(k)) as number);
        const max = color255 ? 255 : 9;
        const step = color255 && fastSteps ? 25 : 1;
        const level = Math.max(0, Math.min(max, Math.round(color[channel] * max) + direction * step));
        color[channel] = level / max;
        setPlayerColor(color);
        sendNotification("Color " + color.map(c => Math.round(c * max)).join(" "));
    }

    // Name tags: depth tested, so walls hide them
    let nameTags = true;
    const tags: { [id: string]: any } = {};

    function faceViewer(object: any, position: number[]) {
        const eye = getTransform(headCollider).method("get_position").invoke() as any;
        const away = [position[0] - eye.field("x").value, position[1] - eye.field("y").value, position[2] - eye.field("z").value];
        getTransform(object).method("set_position").invoke(position);
        getTransform(object).method("set_rotation").invoke(Quaternion.method("LookRotation", 1).invoke(away));
    }

    let rigCache: any[] = [];
    let nextRigSearch = 0;
    function getRigs(): any[] {
        if (time > nextRigSearch) {
            nextRigSearch = time + 1;
            const found = Object.method("FindObjectsOfType").inflate(VRRig).invoke() as any;
            rigCache = [];
            for (let i = 0; i < found.length; i++) rigCache.push(found.get(i));
        }
        return rigCache;
    }

    // Same kind of text as the menu, which is known to draw in game
    function createTag(): any {
        const object = GameObject.alloc();
        object.method(".ctor", 1).invoke(Il2Cpp.string("MSNameTag"));
        addComponent(object, Canvas).method("set_renderMode").invoke(2);
        addComponent(object, CanvasScaler).method("set_dynamicPixelsPerUnit").invoke(2.0);
        const label = addComponent(object, Text);
        label.method("set_font").invoke(arial);
        label.method("set_fontSize").invoke(32);
        label.method("set_alignment").invoke(4);
        label.method("set_supportRichText").invoke(false);
        label.method("set_horizontalOverflow").invoke(1);
        label.method("set_verticalOverflow").invoke(1);
        getTransform(object).method("set_localScale").invoke([0.003, 0.003, 0.003]);
        Object.method("DontDestroyOnLoad").invoke(object);
        return object;
    }

    let roomNames: { [id: string]: string } = {};
    let rigList: { id: string, rig: any }[] = [];
    let nextPlayerList = 0;
    function visibleRigs(): { id: string, rig: any }[] {
        if (time < nextPlayerList) return rigList;
        nextPlayerList = time + 0.5;
        roomNames = {};
        rigList = [];
        const players = PhotonNetwork.method("get_PlayerListOthers").invoke() as any;
        for (let i = 0; i < players.length; i++) {
            const id = players.get(i).method("get_UserId").invoke();
            const nick = players.get(i).method("get_NickName").invoke();
            if (!id.isNull() && !nick.isNull()) roomNames[id.content] = nick.content;
        }
        const used: { [id: string]: boolean } = {};
        for (const rig of getRigs()) {
            try {
                if (rig.handle.equals(LocalRig.handle)) continue;
                const skin = rig.field("mainSkin").value as any;
                if (!skin.method("get_enabled").invoke() || !skin.method("get_gameObject").invoke().method("get_activeInHierarchy").invoke()) continue;
                const owner = rig.method("get_Creator").invoke();
                if (owner.isNull()) continue;
                const userId = owner.method("get_UserId").invoke();
                if (userId.isNull() || roomNames[userId.content] === undefined || used[userId.content]) continue;
                used[userId.content] = true;
                rigList.push({ id: userId.content, rig });
            } catch (e) {
                if (!tagError) { tagError = true; sendNotification("Name tags: " + e); console.log("Name tags: " + e); }
            }
        }
        return rigList;
    }

    const tagText: { [id: string]: string } = {};
    let tagError = false;

    let modChecker = true;
    const modLabels: { [id: string]: any } = {};
    const reportedModded: { [id: string]: boolean } = {};
    let nextModScan = 0;
    let modScanRoom = "";
    const modPropertyKeys = [
        "MODDED", "modded", "isModded", "IsModded", "is_modded", "MODDED_CLIENT",
        "moddedClient", "ModdedClient", "modded_client", "clientModded",
        "ClientModded", "mods", "Mods", "modList", "ModList", "mod_list",
        "clientMods", "ClientMods", "modMenu", "ModMenu", "modName", "ModName",
        "modId", "ModId", "modVersion", "ModVersion", "isUsingMods", "IsUsingMods",
        "HasMods", "hasMods", "Seralyth", "Juul", "Saturn", "ForeverCosmetx",
        "Astre", "XENON", "CanvasGUI", "Euph", "Chqser", "NXO", "Nylox",
        "GKong", "Obsidian", "Genesis", "Elux", "Violet", "Cronos"
    ];
    const knownModNames = /\b(seralyth|juul|saturn|forevercosmetx|astre|xenon|canvasgui|euph|chqser|nxo|nylox|gkong|obsidian|genesis|elux|violet|cronos|bepinex|harmony|boxymenu)\b/i;

    function photonValueText(value: any): string {
        try {
            const text = value.method("ToString").invoke();
            return text.isNull() ? "" : text.content;
        } catch (_) {
            try { return new Il2Cpp.String(value.handle).content; } catch (_) { return ""; }
        }
    }

    function hasRecognizedModMarker(player: any): boolean {
        for (const key of modPropertyKeys) {
            try {
                const value = readProperty(player, key);
                if (!value || value.isNull()) continue;
                const text = photonValueText(value).trim();
                if (!text || /^(false|0|null|none|\[\]|\{\})$/i.test(text)) continue;
                const normalizedKey = key.toLowerCase();
                if (normalizedKey.includes("modded") && /^(true|1|yes|enabled)$/i.test(text)) return true;
                if ((normalizedKey.includes("mods") || normalizedKey.includes("modlist") || normalizedKey.includes("modmenu")) && text.length > 1) return true;
                if (knownModNames.test(key) || knownModNames.test(text)) return true;
            } catch (_) { }
        }
        return false;
    }

    function clearModLabels() {
        for (const id of globalThis.Object.keys(modLabels)) {
            try { Destroy(modLabels[id]); } catch (_) { }
            delete modLabels[id];
        }
        for (const id of globalThis.Object.keys(reportedModded)) delete reportedModded[id];
    }

    function scanModMarkers() {
        if (time < nextModScan) return;
        nextModScan = time + 1.0;
        const fresh: { [id: string]: boolean } = {};
        try {
            const room = PhotonNetwork.method("get_CurrentRoom").invoke() as any;
            const roomNameValue = room.method("get_Name").invoke();
            const roomName = roomNameValue.isNull() ? "room" : roomNameValue.content;
            if (roomName !== modScanRoom) {
                modScanRoom = roomName;
                for (const id of globalThis.Object.keys(reportedModded)) delete reportedModded[id];
                for (const id of globalThis.Object.keys(modLabels)) {
                    try { Destroy(modLabels[id]); } catch (_) { }
                    delete modLabels[id];
                }
            }
            const players = PhotonNetwork.method("get_PlayerListOthers").invoke() as any;
            for (let i = 0; i < players.length; i++) {
                const player = players.get(i);
                const idValue = player.method("get_UserId").invoke();
                if (idValue.isNull()) continue;
                if (hasRecognizedModMarker(player)) fresh[idValue.content] = true;
            }
        } catch (e) { logOnce("[mod-checker] Photon marker scan failed: " + e); }
        for (const id of globalThis.Object.keys(reportedModded)) delete reportedModded[id];
        for (const id of globalThis.Object.keys(fresh)) reportedModded[id] = true;
    }

    function updateModChecker() {
        if (!modChecker || !PhotonNetwork.method("get_InRoom").invoke()) {
            if (globalThis.Object.keys(modLabels).length) clearModLabels();
            return;
        }
        scanModMarkers();
        const visibleNow: { [id: string]: boolean } = {};
        for (const rig of getRigs()) {
            try {
                if (rig.handle.equals(LocalRig.handle)) continue;
                const owner = rig.method("get_Creator").invoke();
                if (owner.isNull()) continue;
                const idValue = owner.method("get_UserId").invoke();
                if (idValue.isNull() || !reportedModded[idValue.content]) continue;
                const id = idValue.content;
                const gameObject = rig.method("get_gameObject").invoke();
                if (gameObject.isNull() || !gameObject.method("get_activeInHierarchy").invoke()) continue;
                let label = modLabels[id];
                if (label == null) {
                    label = createTag();
                    modLabels[id] = label;
                    const text = getComponent(label, Text);
                    text.method("set_fontSize").invoke(28);
                    text.method("set_text").invoke(Il2Cpp.string("MODDED CLIENT"));
                }
                const p = xyz(getTransform(rig).method("get_position").invoke());
                faceViewer(label, [p[0], p[1] + (nameTags ? 1.02 : 0.82), p[2]]);
                getComponent(label, Text).method("set_color").invoke(rainbowColor());
                visibleNow[id] = true;
            } catch (_) { }
        }
        for (const id of globalThis.Object.keys(modLabels)) {
            if (!visibleNow[id]) {
                try { Destroy(modLabels[id]); } catch (_) { }
                delete modLabels[id];
            }
        }
    }
    function updateNameTags() {
        const present: { [id: string]: boolean } = {};
        if (nameTags && PhotonNetwork.method("get_InRoom").invoke()) {
            for (const { id, rig } of visibleRigs()) {
                try {
                    if (tags[id] == null) { tags[id] = createTag(); delete tagText[id]; }
                    if (tagText[id] != roomNames[id]) {
                        tagText[id] = roomNames[id];
                        getComponent(tags[id], Text).method("set_text").invoke(Il2Cpp.string(roomNames[id]));
                    }
                    const p = getTransform(rig).method("get_position").invoke() as any;
                    faceViewer(tags[id], [p.field("x").value, p.field("y").value + 0.6, p.field("z").value]);
                    present[id] = true;
                } catch (e) { nextPlayerList = 0; }
            }
        }
        globalThis.Object.keys(tags).filter(id => !present[id]).forEach(id => { Destroy(tags[id]); delete tags[id]; });
    }

    // Objects: drawn for everyone who has this menu
    const shapes: [string, number][] = [["Cube", 3], ["Sphere", 0], ["Capsule", 1], ["Cylinder", 2]];
    let objectIndex = 0;
    let spawned: { object: any, body: any, expires: number }[] = [];
    let rainOn = false;
    let nextRain = 0;
    let previousRagdollKey = false;
    let spawnSequence = 0;
    const lastSeen: { [id: string]: number } = {};
    let nextObjectRead = 0;

    function objectNames(): string[] {
        return ["Hoverboard", ...globalThis.Object.keys(gameSources), ...shapes.map(s => s[0]), ...buttons[16].slice(9).map(b => b.buttonText)];
    }

    function changeObject(direction: number) {
        const names = objectNames();
        objectIndex = (objectIndex + direction + names.length) % names.length;
        sendNotification("Object: " + names[objectIndex]);
    }

    // Looks up the game's own throwables and critters so we can copy how they look
    let gameSources: { [name: string]: any } = {};
    function findGameObjects() {
        for (const [className, prefix] of [["SnowballThrowable", ""], ["CrittersPawn", "Critter "]]) {
            try {
                const klass = AssemblyCSharp.tryClass(className);
                if (!klass) continue;
                const found = Resources.method("FindObjectsOfTypeAll", 0).inflate(klass).invoke() as any;
                for (let i = 0; i < found.length; i++) {
                    const object = found.get(i).method("get_gameObject").invoke();
                    const raw: string = object.method("get_name").invoke().content;
                    const name = prefix + raw.replace(/\(Clone\)|\(.*?\)|LeftAnchor|RightAnchor|Anchor|Left|Right/g, "").replace(/[_.]+/g, " ").trim();
                    gameSources[name] = object;
                }
            } catch (e) { console.log("[objects] " + className + ": " + e); }
        }
    }

    function copyLook(source: any, position: number[]): any {
        const MeshFilter = UnityEngineCore.class("UnityEngine.MeshFilter");
        const MeshRenderer = UnityEngineCore.class("UnityEngine.MeshRenderer");
        const Skinned = UnityEngineCore.class("UnityEngine.SkinnedMeshRenderer");
        const root = GameObject.alloc();
        root.method(".ctor", 1).invoke(Il2Cpp.string("MSObject"));
        const from = getTransform(source);
        const inverse = Quaternion.method("Inverse", 1).invoke(from.method("get_rotation").invoke());
        const renderers = source.method("GetComponentsInChildren", 1).inflate(Renderer).invoke(true) as any;
        let copied = 0;
        for (let i = 0; i < renderers.length && copied < 12; i++) {
            const renderer = renderers.get(i);
            const filter = getComponent(renderer, MeshFilter) as any;
            const skin = getComponent(renderer, Skinned) as any;
            const holder = !filter.isNull() ? filter : !skin.isNull() ? skin : null;
            if (!holder) continue;
            const mesh = holder.method("get_sharedMesh").invoke();
            if (mesh.isNull()) continue;
            const part = GameObject.alloc();
            part.method(".ctor", 1).invoke(Il2Cpp.string("MSPart"));
            addComponent(part, MeshFilter).method("set_sharedMesh").invoke(mesh);
            addComponent(part, MeshRenderer).method("set_sharedMaterials").invoke(renderer.method("get_sharedMaterials").invoke());
            addComponent(part, BoxCollider); // sizes itself to the mesh
            const to = getTransform(renderer);
            const offset = Vector3.method("op_Subtraction", 2).invoke(to.method("get_position").invoke(), from.method("get_position").invoke());
            const transform = getTransform(part);
            transform.method("SetParent", 2).invoke(getTransform(root), false);
            transform.method("set_localPosition").invoke(from.method("InverseTransformDirection", 1).invoke(offset));
            transform.method("set_localRotation").invoke(Quaternion.method("op_Multiply").overload("UnityEngine.Quaternion", "UnityEngine.Quaternion")
                .invoke(inverse, to.method("get_rotation").invoke()));
            transform.method("set_localScale").invoke(to.method("get_lossyScale").invoke());
            copied++;
        }
        if (!copied) { Destroy(root); return null; }
        getTransform(root).method("set_position").invoke(position);
        return root;
    }

    function makeObject(name: string, position: number[]) {
        const shape = shapes.find(s => s[0] == name);
        let object: any;
        if (shape) {
            object = createObject(position as any, identityQuaternion, [0.12, 0.12, 0.12], shape[1], bgColor);
        } else if (buttonMap.has(name)) {
            object = meshObject(loadModel(name));
            getTransform(object).method("set_position").invoke(position);
            addComponent(object, BoxCollider);
        } else {
            if (!gameSources[name]) findGameObjects();
            if (!gameSources[name]) return;
            object = copyLook(gameSources[name], position);
            if (!object) { sendNotification(name + " can't be copied"); return; }
        }
        object.method("set_layer").invoke(0);
        const colliders = object.method("GetComponentsInChildren", 0).inflate(Collider).invoke() as any;
        for (let i = 0; i < colliders.length; i++)
            for (const mine of [bodyCollider, headCollider])
                Physics.method("IgnoreCollision", 2).invoke(colliders.get(i), mine);
        const body = addComponent(object, Rigidbody);
        body.method("set_collisionDetectionMode").invoke(2);
        spawned.push({ object, body, expires: time + 60 });
        while (spawned.length > 60) removeSpawned(spawned.shift());
    }

    function removeSpawned(entry: any) {
        for (const hand of hands) if (hand.held == entry) hand.held = null;
        Destroy(entry.object);
    }

    const hands = [
        { transform: leftHandTransform, held: null as any, gripped: false, last: null as number[] },
        { transform: rightHandTransform, held: null as any, gripped: false, last: null as number[] }
    ];

    function xyz(v: any): number[] {
        return [v.field("x").value, v.field("y").value, v.field("z").value];
    }

    function updateGrabbing() {
        if (!spawned.length) return;
        hands.forEach((hand, index) => {
            const grip = index == 0 ? leftGrab : rightGrab;
            if (!grip && !hand.held) { hand.gripped = false; return; }
            const position = xyz(hand.transform.method("get_position").invoke());
            if (grip && !hand.gripped && !(index == 1 && rainOn)) {
                const near = spawned.find(s => {
                    const p = xyz(getTransform(s.object).method("get_position").invoke());
                    return Math.hypot(p[0] - position[0], p[1] - position[1], p[2] - position[2]) < 0.25;
                });
                if (near) {
                    hands.forEach(h => { if (h.held == near) h.held = null; });
                    hand.held = near;
                    near.body.method("set_isKinematic").invoke(true);
                }
            }
            if (hand.held) {
                if (grip) {
                    getTransform(hand.held.object).method("set_position").invoke(position);
                    hand.held.expires = time + 60;
                } else {
                    hand.held.body.method("set_isKinematic").invoke(false);
                    if (hand.last && deltaTime > 0) {
                        const velocity = position.map((v, i) => (v - hand.last[i]) / deltaTime);
                        const set = hand.held.body.tryMethod("set_linearVelocity") ?? hand.held.body.method("set_velocity");
                        set.invoke(velocity);
                    }
                    hand.held = null;
                }
            }
            hand.gripped = grip;
            hand.last = position;
        });
    }

    function makeObjects(name: string, p: number[], rain: boolean) {
        if (!rain) { makeObject(name, p); return; }
        for (let i = 0; i < 9; i++) {
            const angle = i * Math.PI * 2 / 9;
            makeObject(name, [p[0] + Math.cos(angle) * 0.3, p[1], p[2] + Math.sin(angle) * 0.3]);
        }
    }

    function spawnObject(rain: boolean) {
        const hand = rightHandTransform.method("get_position").invoke() as any;
        const p = [hand.field("x").value, hand.field("y").value + (rain ? 0.35 : 0.15), hand.field("z").value];
        const name = objectNames()[objectIndex] ?? "Cube";
        if (name == "Hoverboard") {
            if (!rain) dropHoverboard(bgColor);
            else sendNotification("Hoverboard can't rain");
            return;
        }
        makeObjects(name, p, rain);
        if (PhotonNetwork.method("get_InRoom").invoke())
            setProperty("msObj", JSON.stringify({ n: ++spawnSequence, o: name, p, r: rain }));
    }

    function clearObjects() {
        spawned.slice().forEach(removeSpawned);
        spawned = [];
    }

    function updateObjects() {
        if (rainOn && rightGrab && time > nextRain) { nextRain = time + 0.5; spawnObject(true); }
        updateGrabbing();
        spawned = spawned.filter(s => { if (time < s.expires) return true; removeSpawned(s); return false; });
        if (time < nextObjectRead || !PhotonNetwork.method("get_InRoom").invoke()) return;
        nextObjectRead = time + 0.25;
        const players = PhotonNetwork.method("get_PlayerListOthers").invoke() as any;
        for (let i = 0; i < players.length; i++) {
            try {
                const player = players.get(i);
                const value = readProperty(player, "msObj");
                if (!value || value.isNull()) continue;
                const data = JSON.parse(new Il2Cpp.String(value.handle).content);
                const id: string = player.method("get_UserId").invoke().content;
                const fresh = lastSeen[id] !== undefined && lastSeen[id] != data.n;
                lastSeen[id] = data.n;
                if (fresh && typeof data.o == "string" && data.p?.length == 3 && data.p.every((v: any) => Number.isFinite(v)))
                    makeObjects(data.o, data.p, !!data.r);
            } catch (e) { logOnce("[objects] " + e); }
        }
    }

    // Ragdoll: a small jointed body (shoulders, hips, head, hands) with its own colliders.
    // Momentum and gravity decide how it falls and which side it lands on.
    type Point = { p: number[], v: number[], safe: number[], radius: number };
    let ragdoll: { [name: string]: Point } = null;
    let ragdollLast: number[] = null;
    let ragdollMotion = [0, 0, 0];

    function sweepWorld(from: number[], to: number[], radius: number): any {
        const delta = to.map((v, i) => v - from[i]);
        const distance = Math.hypot(delta[0], delta[1], delta[2]);
        if (distance < 0.0001) return null;
        const direction = delta.map(v => v / distance);
        let hits = null;

        // SphereCastAll gives the body/hands volume; RaycastAll is a compatibility fallback.
        if (radius > 0) {
            try {
                hits = Physics.method("SphereCastAll", 6).invoke(from, radius, direction, distance + 0.04, -3180559, 1);
            } catch (_) { hits = null; }
        }
        if (hits == null) {
            try { hits = Physics.method("RaycastAll", 5).invoke(from, direction, distance + 0.04, -3180559, 1); }
            catch (_) { hits = Physics.method("RaycastAll", 4).invoke(from, direction, distance + 0.04, -3180559); }
        }

        let nearest = null;
        let nearestDistance = Infinity;
        for (const hit of hits) {
            try {
                const collider = hit.method("get_collider").invoke();
                if (collider == null || collider.isNull()) continue;
                if (collider.method("get_isTrigger").invoke()) continue;
            } catch (_) { }
            const hitDistance = hit.method("get_distance").invoke();
            // Unity reports colliders already overlapping the sphere as distance 0 with
            // point (0,0,0); using those would fling the body to the map origin.
            if (hitDistance > 0 && hitDistance < nearestDistance) {
                nearest = hit;
                nearestDistance = hitDistance;
            }
        }
        return nearest;
    }

    const vAdd = (a: number[], b: number[], k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
    const vSub = (a: number[], b: number[]) => vAdd(a, b, -1);
    const vDot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const vLen = (a: number[]) => Math.hypot(a[0], a[1], a[2]);
    const vUnit = (a: number[]) => { const l = vLen(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
    const vCross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

    function stopRagdoll() {
        if (!ragdoll) return;
        // Hand the rig back to the game.
        try { LocalRig.method("set_enabled").invoke(true); } catch (_) { }
        ragdoll = null;
        holds.clear();
    }

    // Input/state only. The actual pose is applied after the game's own LateUpdate.
    function updateRagdoll() {
        // Remember how fast the rig is moving so the ragdoll can carry on with it.
        if (!ragdoll && deltaTime > 0) {
            const here = xyz(getTransform(LocalRig).method("get_position").invoke());
            if (ragdollLast) {
                let velocity = vSub(here, ragdollLast).map(n => n / deltaTime);
                if (vLen(velocity) > 40) velocity = [0, 0, 0]; // teleport, not movement
                ragdollMotion = ragdollMotion.map((n, i) => n * 0.6 + velocity[i] * 0.4);
            }
            ragdollLast = here;
        }
        if (rightSecondary && !previousRagdollKey) {
            if (ragdoll) { stopRagdoll(); ragdollLast = null; }
            else startRagdoll();
        }
        previousRagdollKey = rightSecondary;
    }

    function startRagdoll() {
        stopChase();
        stopEmote();
        const transform = getTransform(LocalRig);
        const root = xyz(transform.method("get_position").invoke());
        const angles = transform.method("get_eulerAngles").invoke() as any;
        const yaw = angles.field("y").value;
        // Disabled, so the game stops snapping the rig back onto you.
        LocalRig.method("set_enabled").invoke(false);

        const motion = ragdollMotion;
        const tip = Math.random() * Math.PI * 2; // which way it topples when standing still
        const point = (x: number, y: number, z: number, radius: number, lead: number, loose: number): Point => {
            let p = around(root, yaw, x, y, z);
            const hit = sweepWorld(root, p, radius);
            if (hit) p = vAdd(xyz(hit.method("get_point").invoke()), xyz(hit.method("get_normal").invoke()), radius + 0.01);
            // The top moves faster than the hips, so a moving ragdoll trips and tumbles.
            const v = [motion[0] * lead + Math.cos(tip) * (lead - 0.8) * 3, motion[1], motion[2] * lead + Math.sin(tip) * (lead - 0.8) * 3]
                .map(n => n + (Math.random() - 0.5) * loose);
            return { p, v, safe: p.slice(), radius };
        };
        ragdoll = {
            left: point(-0.2, 0, 0, 0.17, 1.1, 0.4),
            right: point(0.2, 0, 0, 0.17, 1.1, 0.4),
            hips: point(0, -0.45, 0, 0.17, 0.8, 0.2),
            head: point(0, 0.28, 0.02, 0.15, 1.3, 1.2),
            leftHand: point(-0.42, -0.3, 0.08, 0.08, 1, 4),
            rightHand: point(0.42, -0.3, 0.08, 0.08, 1, 4)
        };
    }

    // Keeps two points between min and max apart, moving each by its share.
    function joint(a: Point, b: Point, min: number, max: number, shareB = 0.5) {
        const delta = vSub(b.p, a.p);
        const length = vLen(delta) || 0.0001;
        const wanted = Math.max(min, Math.min(max, length));
        if (wanted === length) return;
        const fix = (length - wanted) / length;
        a.p = vAdd(a.p, delta, fix * (1 - shareB));
        b.p = vAdd(b.p, delta, -fix * shareB);
    }

    // Body collider: pushes a point out of the capsule from a to b.
    function keepOut(point: Point, a: number[], b: number[], radius: number, fallback: number[]) {
        const line = vSub(b, a);
        const t = Math.max(0, Math.min(1, vDot(vSub(point.p, a), line) / (vDot(line, line) || 1)));
        const near = vAdd(a, line, t);
        const away = vSub(point.p, near);
        const length = vLen(away);
        if (length < radius) point.p = vAdd(near, length > 0.01 ? vUnit(away) : fallback, radius);
    }

    // Other players grab the ragdoll by gripping with a hand close to it, and throw it by letting go.
    const holds = new globalThis.Map<string, { rig: any, hand: string, grip: string, point: Point }>();

    function updateHolds() {
        for (const rig of getRigs()) {
            try {
                if (rig.handle.equals(LocalRig.handle)) continue;
                for (const [hand, grip] of [["leftHand", "leftMiddle"], ["rightHand", "rightMiddle"]]) {
                    const key = rig.handle.toString() + hand;
                    const held = holds.get(key);
                    if ((rig.field(grip).value as any).field("calcT").value < 0.5) { holds.delete(key); continue; }
                    if (held) continue;
                    const at = xyz((rig.field(hand).value as any).field("rigTarget").value.method("get_position").invoke());
                    let best: Point = null, bestDistance = 0.4;
                    for (const point of globalThis.Object.values(ragdoll) as Point[]) {
                        const d = vLen(vSub(point.p, at));
                        if (d < bestDistance) { best = point; bestDistance = d; }
                    }
                    if (best) holds.set(key, { rig, hand, grip, point: best });
                }
            } catch (e) { logOnce("[ragdoll] grab check: " + e); }
        }
    }

    // Moves every held point to the hand holding it.
    function applyHolds() {
        holds.forEach((held, key) => {
            try { held.point.p = xyz((held.rig.field(held.hand).value as any).field("rigTarget").value.method("get_position").invoke()); }
            catch (_) { holds.delete(key); }
        });
    }

    function stepRagdoll(dt: number) {
        const { left, right, hips, head, leftHand, rightHand } = ragdoll;
        const points = [left, right, hips, head, leftHand, rightHand];
        for (const point of points) {
            point.v[1] -= 9.8 * dt;
            point.p = vAdd(point.safe, point.v, dt);
        }
        for (let pass = 0; pass < 5; pass++) {
            applyHolds();
            joint(left, right, 0.4, 0.4);
            joint(left, hips, 0.494, 0.494);
            joint(right, hips, 0.494, 0.494);
            // Loose neck: the head can swing, but cannot fold down into the chest.
            joint(left, head, 0.3, 0.36, 0.8);
            joint(right, head, 0.3, 0.36, 0.8);
            joint(hips, head, 0.6, 0.74, 0.8);
            joint(left, leftHand, 0.3, 0.65, 0.92);
            joint(right, rightHand, 0.3, 0.65, 0.92);
            const chest = vAdd(left.p, vSub(right.p, left.p), 0.5);
            const side = vUnit(vSub(right.p, left.p));
            for (const [hand, sign] of [[leftHand, -1], [rightHand, 1]] as [Point, number][]) {
                const out = side.map(n => n * sign);
                keepOut(hand, chest, hips.p, 0.3, out);
                keepOut(hand, head.p, head.p, 0.24, out);
            }
            keepOut(leftHand, rightHand.p, rightHand.p, 0.14, side.map(n => -n));
        }
        applyHolds();
        const carried: Point[] = [];
        holds.forEach(held => carried.push(held.point));
        for (const point of points) {
            let velocity = vSub(point.p, point.safe).map(n => n / dt);
            if (carried.indexOf(point) >= 0) { // follows the hand; keeps its speed for the throw
                point.v = vLen(velocity) > 20 ? velocity.map(n => n * 20 / vLen(velocity)) : velocity;
                point.safe = point.p.slice();
                continue;
            }
            const hit = sweepWorld(point.safe, point.p, point.radius);
            if (hit) {
                const normal = xyz(hit.method("get_normal").invoke());
                point.p = vAdd(xyz(hit.method("get_point").invoke()), normal, point.radius + 0.01);
                const into = vDot(velocity, normal);
                if (into < 0) velocity = vAdd(velocity, normal, -into * 1.15); // small bounce
                velocity = velocity.map(n => n * (1 - 3 * dt)); // ground friction
            }
            point.v = velocity.map(n => n * (1 - 0.15 * dt));
            point.safe = point.p.slice();
        }
    }

    function simulateRagdoll() {
        if (!ragdoll) return;
        const total = Math.min(0.05, Math.max(0, deltaTime));
        if (total <= 0) return;
        updateHolds();
        stepRagdoll(total);

        const { left, right, hips, head, leftHand, rightHand } = ragdoll;
        const chest = vAdd(left.p, vSub(right.p, left.p), 0.5);
        const up = vUnit(vSub(chest, hips.p));
        const forward = vUnit(vCross(vSub(right.p, left.p), up));
        const look = (f: number[], u: number[]) => Quaternion.method("LookRotation", 2).invoke(f, u);
        const rotation = look(forward, up);

        // Re-applied each frame in case another rig mod switched it back on.
        LocalRig.method("set_enabled").invoke(false);
        const transform = getTransform(LocalRig);
        transform.method("set_position").invoke(chest);
        transform.method("set_rotation").invoke(rotation);
        for (const [name, hand] of [["leftHand", leftHand], ["rightHand", rightHand]] as [string, Point][]) {
            const target = (LocalRig.field(name).value as any).field("rigTarget").value;
            target.method("set_position").invoke(hand.p);
            target.method("set_rotation").invoke(rotation);
        }
        // The head lolls toward where its weight is, limited so it stays out of the torso.
        const neck = vUnit(vSub(head.p, chest));
        const tilt = (axis: number[]) => Math.max(-0.45, Math.min(0.45, vDot(neck, axis)));
        const headUp = vUnit(vAdd(vAdd(up, forward, tilt(forward)), vUnit(vSub(right.p, left.p)), tilt(vUnit(vSub(right.p, left.p)))));
        const headForward = vUnit(vAdd(forward, headUp, -vDot(forward, headUp)));
        (LocalRig.field("head").value as any).field("rigTarget").value.method("set_rotation")
            .invoke(look(headForward, headUp));
    }

    // Type 0-255 on the in-game computer's colour screen
    let typed = 0, typedChannel = -1, typedAt = 0;
    const digitNames = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
    try {
        const ColorScreen = AssemblyCSharp.class("GorillaNetworking.GorillaComputer").method("ProcessColorState", 1);
        ColorScreen.implementation = function (key: any) {
            const original = () => (this as any).method("ProcessColorState", 1).invoke(key);
            if (!color255) return original();
            try {
                const label = String(key?.class?.tryField("characterString") ? key.field("characterString").value.content : key).toLowerCase();
                const digit = /^\d$/.test(label) ? Number(label) : digitNames.indexOf(label);
                if (digit < 0) { typedChannel = -1; return original(); }

                const computer = this as any;
                const channel = computer.field("colorCursorLine").value as number;
                const joined = typed * 10 + digit;
                typed = channel == typedChannel && time - typedAt < 2 && typed > 0 && joined <= 255 ? joined : digit;
                typedChannel = channel;
                typedAt = time;

                const color = ["redValue", "greenValue", "blueValue"].map(k => PlayerPrefs.method("GetFloat", 1).invoke(Il2Cpp.string(k)) as number);
                color[channel] = typed / 255;
                ["redValue", "greenValue", "blueValue"].forEach((k, i) => computer.field(k).value = color[i]);
                setPlayerColor(color);
                sendNotification("Color " + color.map(c => Math.round(c * 255)).join(" "));
                computer.tryMethod("UpdateScreen", 0)?.invoke();
            } catch (e) {
                logOnce("[color] 0-255 typing failed: " + e);
                return original();
            }
        };
    } catch (e) { console.log("[color] computer hook unavailable: " + e); }

    // Evens out loud parts of a song so your mic doesn't cut it off
    let softSounds = true;
    function* limitLoudness(samples: Float32Array): Generator<void, void, void> {
        let level = 0;
        for (let i = 0; i < samples.length; i++) {
            level = Math.max(Math.abs(samples[i]), level * 0.9998);
            if (level > 0.3) samples[i] *= 0.3 / level;
            if ((i & 4095) == 0 && Date.now() >= sliceEnd) yield;
        }
    }

    // Player actions are available in every game mode and room type
    let chasing: string = null;
    let chaseRig: any = null;
    let nextChaseLookup = 0;
    let rufusPosition: number[] = null;
    let rufusVelocity = [0, 0, 0];
    let rufusYaw: number = null;
    let tpSequence = 0;
    const tpSeen: { [id: string]: number } = {};
    let nextTpRead = 0;

    function playersInRoom(): { id: string, name: string }[] {
        const out: { id: string, name: string }[] = [];
        if (!PhotonNetwork.method("get_InRoom").invoke()) return out;
        const list = PhotonNetwork.method("get_PlayerListOthers").invoke() as any;
        for (let i = 0; i < list.length; i++) {
            const id = list.get(i).method("get_UserId").invoke();
            const nick = list.get(i).method("get_NickName").invoke();
            if (!id.isNull() && !nick.isNull()) out.push({ id: id.content, name: nick.content });
        }
        return out;
    }

    // Session-only observation timestamps. These are local first-seen times, not account creation dates.
    const playerFirstSeen: { [key: string]: number } = {};
    let playerSeenRoom = "";
    let nextPlayerSeenScan = 0;

    function trackPlayersFirstSeen() {
        if (!PhotonNetwork.method("get_InRoom").invoke()) {
            playerSeenRoom = "";
            nextPlayerSeenScan = 0;
            return;
        }
        if (time < nextPlayerSeenScan) return;
        nextPlayerSeenScan = time + 0.5;
        try {
            const room = PhotonNetwork.method("get_CurrentRoom").invoke() as any;
            const roomNameValue = room.method("get_Name").invoke();
            const roomName = roomNameValue.isNull() ? "room" : roomNameValue.content;
            if (roomName != playerSeenRoom) {
                playerSeenRoom = roomName;
                for (const key of globalThis.Object.keys(playerFirstSeen)) delete playerFirstSeen[key];
            }
            const list = PhotonNetwork.method("get_PlayerListOthers").invoke() as any;
            for (let i = 0; i < list.length; i++) {
                const player = list.get(i);
                const actor = player.method("get_ActorNumber").invoke();
                const key = roomName + ":" + actor;
                if (playerFirstSeen[key] === undefined) playerFirstSeen[key] = Date.now();
            }
        } catch (_) { }
    }

    // Replaces a tab's buttons and keeps buttonMap in step
    function setTab(index: number, items: ButtonInfo[]) {
        buttons[index].splice(0).forEach(b => buttonMap.delete(b.buttonText));
        for (const item of items) {
            while (buttonMap.has(item.buttonText)) item.buttonText += " ";
            buttons[index].push(item);
            buttonMap.set(item.buttonText, item);
        }
    }

    function openPlayers() {
        setTab(18, [
            new ButtonInfo({ buttonText: "Exit Players", method: () => { currentCategory = 0; currentPage = 0; }, isTogglable: false }),
            new ButtonInfo({ buttonText: "Refresh Players", method: () => openPlayers(), isTogglable: false }),
            ...playersInRoom().map(p => new ButtonInfo({ buttonText: p.name, method: () => openPlayer(p.id, p.name), isTogglable: false }))
        ]);
        currentCategory = 18;
        currentPage = 0;
        reloadMenu();
    }

    function openPlayer(id: string, name: string) {
        const button = (text: string, method: () => void) => new ButtonInfo({ buttonText: text, method, isTogglable: false });
        setTab(19, [
            button("Back To Players", () => openPlayers()),
            button(chasing == id ? "Stop Rufus" : "Rufus", () => { if (chasing == id) stopChase(); else startChase(id); openPlayer(id, name); }),
            button("TP To " + name, () => goToPlayer(id)),
            button("Bring " + name, () => bringPlayer(id, name))
        ]);
        currentCategory = 19;
        currentPage = 0;
        reloadMenu();
    }

    // Resolve a player's VRRig directly instead of using visibleRigs(), which
    // intentionally filters disabled/hidden skins for ESP and name-tag drawing.
    // Teleporting should still work when a player has hidden their rendered skin.
    function rigOf(id: string): any {
        nextRigSearch = 0;
        let inactiveFallback: any = null;
        for (const rig of getRigs()) {
            try {
                if (rig.handle.equals(LocalRig.handle)) continue;
                const owner = rig.method("get_Creator").invoke();
                if (owner.isNull()) continue;
                const userId = owner.method("get_UserId").invoke();
                if (userId.isNull() || userId.content != id) continue;

                const gameObject = rig.method("get_gameObject").invoke();
                if (!gameObject.isNull() && gameObject.method("get_activeInHierarchy").invoke()) return rig;
                if (inactiveFallback == null) inactiveFallback = rig;
            } catch (_) {
                // Ignore stale/destroyed VRRigs and keep searching.
            }
        }
        return inactiveFallback;
    }

    function goToPlayer(id: string) {
        try {
            const rig = rigOf(id);
            if (!rig) { sendNotification("Can't find that player's rig"); return; }
            const destination = xyz(getTransform(rig).method("get_position").invoke());
            if (!destination.every((value: number) => Number.isFinite(value))) {
                sendNotification("Player position isn't available");
                return;
            }
            teleportPlayer(destination);
            sendNotification("Teleported to player");
        } catch (e) {
            console.log("[players] TP to player failed: " + e);
            sendNotification("TP failed: " + e);
        }
    }

    // Moving another player's avatar requires their client to cooperate; their
    // client reads this short-lived room property and performs the teleport.
    function bringPlayer(id: string, name: string) {
        try {
            if (!playersInRoom().some(player => player.id == id)) {
                sendNotification(name + " is no longer in this room");
                return;
            }
            const head = xyz(getTransform(headCollider).method("get_position").invoke());
            if (!head.every((value: number) => Number.isFinite(value))) {
                sendNotification("Your position isn't available");
                return;
            }
            setProperty("msTp", JSON.stringify({ n: Date.now() + ++tpSequence, to: id, p: head }));
            sendNotification("Bring request sent to " + name + " (they need this menu)");
        } catch (e) {
            console.log("[players] bring request failed: " + e);
            sendNotification("Bring request failed: " + e);
        }
    }

    function readTeleports() {
        if (time < nextTpRead || !PhotonNetwork.method("get_InRoom").invoke()) return;
        nextTpRead = time + 0.5;
        const me = (PhotonNetwork.method("get_LocalPlayer").invoke() as any).method("get_UserId").invoke().content;
        const list = PhotonNetwork.method("get_PlayerListOthers").invoke() as any;
        for (let i = 0; i < list.length; i++) {
            try {
                const value = readProperty(list.get(i), "msTp");
                if (!value || value.isNull()) continue;
                const data = JSON.parse(new Il2Cpp.String(value.handle).content);
                const sender: string = list.get(i).method("get_UserId").invoke().content;
                // only valid, fresh requests (under 10s old), each one once
                if (data.to != me || !Number.isFinite(data.n) ||
                    tpSeen[sender] == data.n || Math.abs(Date.now() - data.n) > 10000) continue;
                if (!Array.isArray(data.p) || data.p.length != 3 || !data.p.every((v: any) => Number.isFinite(v))) continue;
                tpSeen[sender] = data.n;
                teleportPlayer(data.p);
                sendNotification("Accepted a bring request");
            } catch (e) { logOnce("[players] " + e); }
        }
    }

    function startChase(id: string) {
        stopRagdoll();
        chasing = id;
        chaseRig = null;
        rufusPosition = null;
        rufusVelocity = [0, 0, 0];
        rufusYaw = null;
        stopEmote();
    }

    function stopChase() {
        if (!chasing) return;
        chasing = null;
        LocalRig.method("set_enabled").invoke(true);
    }

    // Poses your disabled rig. Hands are world positions.
    function poseRig(position: number[], pitch: number, yaw: number, roll: number, left: number[], right: number[], head: number[]) {
        LocalRig.method("set_enabled").invoke(false);
        const euler = (p: number, y: number, r: number) => Quaternion.method("Euler", 3).invoke(p, y, r);
        const rotation = euler(pitch, yaw, roll);
        const transform = getTransform(LocalRig);
        transform.method("set_position").invoke(position);
        transform.method("set_rotation").invoke(rotation);
        for (const [name, at] of [["leftHand", left], ["rightHand", right]] as [string, number[]][]) {
            const hand = (LocalRig.field(name).value as any).field("rigTarget").value;
            hand.method("set_position").invoke(at);
            hand.method("set_rotation").invoke(rotation);
        }
        (LocalRig.field("head").value as any).field("rigTarget").value.method("set_rotation").invoke(euler(head[0], head[1], head[2]));
    }

    // Offset from a point in a facing direction: x = right, y = up, z = forward
    function around(origin: number[], yaw: number, x: number, y: number, z: number): number[] {
        const a = yaw * Math.PI / 180;
        return [origin[0] + Math.cos(a) * x + Math.sin(a) * z, origin[1] + y, origin[2] - Math.sin(a) * x + Math.cos(a) * z];
    }

    // Rufus flies at the target, then circles their head, lunging and swinging
    function updateChase() {
        if (!chasing) return;
        // Searching the scene every frame is slow, so look the target up once a second.
        if (!chaseRig || time > nextChaseLookup) {
            chaseRig = rigOf(chasing);
            nextChaseLookup = time + 1;
        }
        if (!chaseRig) { stopChase(); return; }

        const dt = Math.min(0.05, Math.max(0, deltaTime));
        const head = xyz(getTransform(chaseRig).method("get_position").invoke());
        head[1] += 0.15;
        if (!rufusPosition) rufusPosition = xyz(getTransform(LocalRig).method("get_position").invoke());

        // Scratchy-style: fly straight at them at a steady speed, brake and stop right on them,
        // hover a moment, then if they move off, fly in again.
        const away = head.map((v, i) => v - rufusPosition[i]);
        const distance = Math.hypot(away[0], away[1], away[2]) || 0.001;
        const want = away.map(v => v / distance);
        const stopAt = 0.7;
        let speed = Math.hypot(rufusVelocity[0], rufusVelocity[1], rufusVelocity[2]);
        const cruise = distance > 15 ? 14 : 9;
        if (distance > stopAt + 0.15) {
            // brake so the stop lands on the target instead of past it: v^2 = 2 * a * d
            const brake = 18;
            const safe = Math.sqrt(2 * brake * Math.max(0, distance - stopAt));
            const goal = Math.min(cruise, safe);
            speed += Math.max(-brake * dt, Math.min(14 * dt, goal - speed));
        } else {
            speed = Math.max(0, speed - 30 * dt); // arrived: stay put
        }
        rufusVelocity = want.map(v => v * speed);
        rufusPosition = rufusPosition.map((v, i) => v + rufusVelocity[i] * dt);
        const arrived = distance <= stopAt + 0.15 && speed < 0.5;

        // Turn smoothly to face them
        const targetYaw = Math.atan2(away[0], away[2]) * 180 / Math.PI;
        if (rufusYaw === null) rufusYaw = targetYaw;
        const turn = ((targetYaw - rufusYaw) % 360 + 540) % 360 - 180;
        rufusYaw += Math.max(-300 * dt, Math.min(300 * dt, turn));
        const pitch = arrived ? 0 : Math.max(0, Math.min(35, speed * 3));
        // T-pose in flight; while parked, the arms swing a little like Scratchy's
        const sway = arrived ? Math.sin(time * 6) * 0.15 : 0;
        const arm = (side: number) => around(rufusPosition, rufusYaw, side * 0.85, -0.05 + sway * side, 0);
        poseRig(rufusPosition, pitch, rufusYaw, 0, arm(-1), arm(1), [0, rufusYaw, 0]);
    }

    // Emotes: hand-made versions of the dances. Hands are [right, up, forward] from the body.
    type Pose = { l: number[], r: number[], head?: number[], x?: number, y?: number, spin?: number, pitch?: number, roll?: number };
    const sin = Math.sin, abs = Math.abs;
    const swing = (t: number, speed: number) => sin(t * speed * Math.PI * 2);
    const step = (t: number, length: number, count: number) => Math.floor(t / length) % count;
    const emotes: { [name: string]: (t: number) => Pose } = {
        "Default Dance": t => [
            { l: [-0.3 + 0.25 * swing(t, 3), 0.1, 0.5], r: [0.3 - 0.25 * swing(t, 3), 0.1, 0.5], roll: 8 * swing(t, 2) },
            { l: [-0.7, 0.45 * swing(t, 2), 0.1], r: [0.7, -0.45 * swing(t, 2), 0.1], x: 0.12 * swing(t, 2) },
            { l: [-0.45, 0.6 + 0.2 * swing(t, 3), 0.2], r: [0.45, 0.6 - 0.2 * swing(t, 3), 0.2], y: 0.1 * abs(swing(t, 3)) },
            { l: [-0.55, -0.1, 0.35], r: [0.55, -0.1, 0.35], spin: t * 360, y: 0.12 * abs(swing(t, 2)) }
        ][step(t, 2, 4)],
        "Floss": t => {
            const side = 0.55 * swing(t, 1.6), front = swing(t, 0.8) > 0 ? 0.3 : -0.3;
            return { l: [side - 0.15, -0.35, front], r: [side + 0.15, -0.35, -front], x: -side * 0.25, roll: side * 15 };
        },
        "Griddy": t => {
            const up = swing(t, 0.6) > 0.4;
            return { l: up ? [-0.15, 0.3, 0.3] : [-0.35, -0.3, 0.45 * swing(t, 2)], r: up ? [0.15, 0.3, 0.3] : [0.35, -0.3, -0.45 * swing(t, 2)],
                y: 0.15 * abs(swing(t, 4)), pitch: 12 };
        },
        "Take The L": t => ({ l: [-0.55 - 0.15 * swing(t, 2), -0.2, 0.1], r: [0.05, 0.45, 0.35], x: 0.25 * swing(t, 1), y: 0.2 * abs(swing(t, 2)), roll: 12 * swing(t, 1) }),
        "Orange Justice": t => ({ l: [-0.35 - 0.35 * abs(swing(t, 1.5)), 0.1 + 0.4 * swing(t, 1.5), 0.35], r: [0.35 + 0.35 * abs(swing(t, 1.5)), 0.1 - 0.4 * swing(t, 1.5), 0.35],
            y: 0.12 * abs(swing(t, 3)), roll: 18 * swing(t, 1.5), head: [10 * swing(t, 3), 0, 0] }),
        "Electro Shuffle": t => ({ l: [-0.35, 0.3 * swing(t, 2), 0.45], r: [0.35, -0.3 * swing(t, 2), 0.45], x: 0.35 * swing(t, 0.7), y: 0.08 * abs(swing(t, 4)) }),
        "Dab": t => ({ l: [-0.75, 0.55, 0], r: [-0.15, 0.3, 0.3], head: [35, -35, 0], roll: 10, y: 0.03 * swing(t, 0.5) }),
        "Infinite Dab": t => {
            const s = swing(t, 1.2) > 0 ? 1 : -1;
            return { l: s > 0 ? [-0.75, 0.55, 0] : [0.15, 0.3, 0.3], r: s > 0 ? [-0.15, 0.3, 0.3] : [0.75, 0.55, 0], head: [35, -35 * s, 0], roll: 10 * s };
        },
        "Hype": t => ({ l: [-0.3, -0.1 + 0.35 * swing(t, 2), 0.5], r: [0.3, -0.1 + 0.35 * swing(t, 2), 0.5], x: 0.2 * swing(t, 1), y: 0.15 * abs(swing(t, 2)), pitch: 15 }),
        "Robot": t => [
            { l: [-0.6, 0.3, 0], r: [0.45, -0.1, 0.45], head: [0, 40, 0] },
            { l: [-0.45, -0.1, 0.45], r: [0.6, 0.3, 0], head: [0, -40, 0] },
            { l: [-0.45, 0.55, 0.2], r: [0.45, -0.4, 0.2], spin: 30 },
            { l: [-0.45, -0.4, 0.2], r: [0.45, 0.55, 0.2], spin: -30 }
        ][step(t, 0.5, 4)],
        "Gangnam Style": t => {
            const lasso = step(t, 3, 2) == 1;
            return { l: [-0.08, 0 + 0.1 * swing(t, 2.2), 0.55], y: 0.18 * abs(swing(t, 2.2)), x: 0.2 * swing(t, 0.5),
                r: lasso ? [0.3 + 0.25 * Math.cos(t * 12), 0.75, 0.25 * sin(t * 12)] : [0.08, 0.05 + 0.1 * swing(t, 2.2), 0.55] };
        },
        "Macarena": t => {
            const poses = [[-0.2, -0.1, 0.7], [0.2, -0.1, 0.7], [0.25, 0.05, 0.25], [-0.25, 0.05, 0.25], [-0.15, 0.45, 0], [0.15, 0.45, 0], [-0.35, -0.45, 0.05], [0.35, -0.45, 0.05]];
            const i = step(t, 0.45, 8);
            return { l: poses[i - i % 2], r: poses[i - i % 2 + 1], x: 0.1 * swing(t, 1.1) };
        },
        "Laugh It Up": t => ({ l: [-0.2, -0.3, 0.3], r: [0.6, 0.15, 0.55], pitch: 20 + 15 * swing(t, 3), y: 0.08 * abs(swing(t, 3)), head: [-20, 0, 8 * swing(t, 3)] }),
        "Wave": t => ({ l: [-0.4, -0.4, 0.05], r: [0.55 + 0.25 * swing(t, 2), 0.6, 0.1], head: [0, 0, 6 * swing(t, 2)] }),
        "Salute": () => ({ l: [-0.4, -0.45, 0], r: [0.18, 0.4, 0.22] }),
        "Clap": t => {
            const gap = 0.05 + 0.3 * abs(swing(t, 1.3));
            return { l: [-gap, 0.05, 0.55], r: [gap, 0.05, 0.55], y: 0.05 * abs(swing(t, 2.6)) };
        },
        "Helicopter": t => ({ l: [-0.8, 0.2, 0], r: [0.8, 0.2, 0], spin: t * 720, y: 0.2 * swing(t, 0.5) + 0.3 }),
    };

    let emote: string = null;
    let emoteStart = 0;
    let emoteYaw = 0;
    let emoteSpot: number[] = null;

    function startEmote(name: string) {
        stopRagdoll();
        stopChase();
        emote = name;
        emoteStart = time;
        emoteYaw = (getTransform(headCollider).method("get_eulerAngles").invoke() as any).field("y").value;
        emoteSpot = xyz(getTransform(LocalRig).method("get_position").invoke());
    }

    function stopEmote() {
        if (!emote) return;
        emote = null;
        LocalRig.method("set_enabled").invoke(true);
    }

    // The rig stays on the spot where the emote started, so you can walk off and watch
    function updateEmote() {
        if (!emote) return;
        const pose = emotes[emote](time - emoteStart);
        const yaw = emoteYaw + (pose.spin || 0);
        const body = around(emoteSpot, emoteYaw, pose.x || 0, pose.y || 0, 0);
        const head = pose.head || [0, 0, 0];
        const pitch = pose.pitch || 0;
        poseRig(body, pitch, yaw, pose.roll || 0,
            around(body, yaw, pose.l[0], pose.l[1], pose.l[2]), around(body, yaw, pose.r[0], pose.r[1], pose.r[2]),
            [pitch + head[0], yaw + head[1], head[2]]);
    }

    {
        const button = (text: string, method: () => void) => new ButtonInfo({ buttonText: text, method, isTogglable: false });
        setTab(20, [
            button("Exit Emote Mods", () => { currentCategory = 4; currentPage = 0; }),
            button("Stop Emote", () => stopEmote()),
            ...globalThis.Object.keys(emotes).map(name => button(name, () => startEmote(name)))
        ]);
    }

    const LateUpdate = GTPlayer.method("LateUpdate");

    LateUpdate.implementation = function () {
        leftPrimary = ControllerInputPoller.field("leftControllerPrimaryButton").value;
        leftSecondary = ControllerInputPoller.field("leftControllerSecondaryButton").value;

        rightPrimary = ControllerInputPoller.field("rightControllerPrimaryButton").value;
        rightSecondary = ControllerInputPoller.field("rightControllerSecondaryButton").value;

        leftGrab = ControllerInputPoller.field("leftGrab").value;
        rightGrab = ControllerInputPoller.field("rightGrab").value;

        leftTrigger = ControllerInputPoller.field("leftControllerIndexFloat").value > 0.5;
        rightTrigger = ControllerInputPoller.field("rightControllerIndexFloat").value > 0.5;

        deltaTime = Time.method("get_deltaTime").invoke();
        time = Time.method("get_time").invoke();
        frameCount++;

        if (rainbowBoards && frameCount % 6 == 0) updateRainbowBoards();
        if (soundRecorder && !soundPlaybackLoop && time > soundEndTime) stopSound();
        try { updatePrefs(); } catch (e) { if (frameCount % 500 == 0) console.log("Preferences failed: " + e); }
        try { updateCosmetics(); } catch (e) { if (frameCount % 500 == 0) console.log("Cosmetics failed: " + e); }
        try { updateNameTags(); } catch (e) { if (frameCount % 500 == 0) console.log("Name tags failed: " + e); }
        try { updateObjects(); } catch (e) { if (frameCount % 500 == 0) console.log("Objects failed: " + e); }
        try { updateRainbowMenu(); } catch (e) { logOnce("Rainbow menu failed: " + e); }
        updateSoundLoading();
        updateMicRetry();
        try { readTeleports(); trackPlayersFirstSeen(); } catch (e) { logOnce("[players] " + e); }
        try { updateCrown(); } catch (e) { if (frameCount % 500 == 0) console.log("Crown failed: " + e); }

        if ((righthand && rightSecondary) || (!righthand && leftSecondary)) {
            if (currentNotification != "" && time > notifactionResetTime)
                reloadMenu();

            if (menu == null) {
                renderMenu();
            } else {
                recenterMenu();
            }
        } else {
            if (menu != null) {
                Destroy(menu);
                menu = null;
            }
        }

        if (menu == null) {
            if (reference != null) {
                Destroy(reference);
                reference = null;
            }
        } else {
            if (reference == null) {
                renderReference();
            }
        }

        try {
            if (GunPointer != null) {
                if (!(GunPointer.method("get_activeSelf").invoke())) {
                    Destroy(GunPointer);
                    GunPointer = null;
                }
                else
                    GunPointer.method("SetActive").invoke(false);
            }

            let lineObj = GunLine.method("get_gameObject").invoke();
            if (lineObj != null) {
                if (!(lineObj.method("get_activeSelf").invoke())) {
                    Destroy(lineObj);
                    GunLine = null;
                }
                else
                    lineObj.method("SetActive").invoke(false);
            }
        } catch { }

        buttons.flat()
            .filter(button => button.enabled)
            .forEach(button => {
                if (button.method) {
                    try {
                        button.method();
                    } catch (error) {
                        console.error(`Error executing method for button '${button.buttonText || 'unnamed'}':`, error);
                        console.error('Error stack:', error.stack);
                        console.error('Button object:', button);

                        if (error.stack) {
                            const stackLines = error.stack.split('\n');
                            if (stackLines.length > 1) {
                                console.error('Error occurred at:', stackLines[1].trim());
                            }
                        }
                    }
                }
            });

        const originalResult = LateUpdate.invoke();
        // Apply custom poses after normal game movement so it cannot overwrite them this frame.
        try { updateChase(); } catch (e) { logOnce("[rufus] " + e); stopChase(); }
        try { updateEmote(); } catch (e) { logOnce("[emote] " + e); stopEmote(); }
        try { simulateRagdoll(); } catch (e) { logOnce("[ragdoll] " + e); stopRagdoll(); }
        try { updateModChecker(); } catch (e) { logOnce("[mod-checker] " + e); }
        return originalResult;
    };

    console.log(`
 .==================================================.
 |                                                  |
 |              B O X Y M E N U                    |
 |                  Q U E S T                       |
 |                                                  |
 '=================================================='
    BoxyMenu Quest ${version}
    Compiled ${new Date().toISOString()}
`);
    console.log("[BoxyMenu] LOADED OK");
});