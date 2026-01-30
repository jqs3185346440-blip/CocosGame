// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

const mouseNameToIndex = {
    harmful_mouse_0:0,
    harmful_mouse_1:1,
    kind_mouse_0:2,
    kind_mouse_1:3,
    rabbit_0:4
}

const {ccclass, property} = cc._decorator;

@ccclass
export default class NewClass extends cc.Component {

    @property(cc.SpriteFrame)
    hammerSpriteFrame: cc.SpriteFrame = null;

    @property(cc.Prefab)
    countDown: cc.Prefab = null;

    @property(cc.Node)
    mouses: cc.Node = null;

    @property(cc.SpriteAtlas)
    mouse_live: cc.SpriteAtlas = null;

    @property(cc.SpriteAtlas)
    mouse_deash:cc.SpriteAtlas = null;

    @property(cc.SpriteAtlas)
    icon_all:cc.SpriteAtlas = null;

    private _goldWorldRects: cc.Rect[] = [];

    private _mouseArray:number[] = [];

    private _mouseIsLive:boolean[] = [false,false,false,false,false,false,false,false,false];

    audio:any = null;

    score = 0;

    private _addScore = {
        0 : (mouseIndex:number) =>{
            this.score += 100;
            // this.mouses.children[mouseIndex].children[0].children[1].getComponent(cc.Label).string = "+100";
            this.mouses.children[mouseIndex].children[0].children[2].stopAllActions();
            this.mouses.children[mouseIndex].children[0].children[3].stopAllActions();
            this.mouses.children[mouseIndex].children[0].children[2].getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame("score_5");
            this.mouses.children[mouseIndex].children[0].children[3].getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame("score_1");
            this.mouses.children[mouseIndex].children[0].children[2].opacity = 255;
            this.mouses.children[mouseIndex].children[0].children[3].opacity = 255;
            setTimeout(() => {
                this.mouses.children[mouseIndex].children[0].children[2].runAction(cc.fadeOut(1))
                this.mouses.children[mouseIndex].children[0].children[3].runAction(cc.fadeOut(1))
    
                // this.mouses.children[mouseIndex].children[0].children[1].runAction(cc.fadeOut(1));
            }, 1000);
        },
        1 : (mouseIndex:number) =>{
            // console.log(mouseIxdex,"sjkladjkl");
            this.score += 500;
            this.mouses.children[mouseIndex].children[0].children[2].stopAllActions();
            this.mouses.children[mouseIndex].children[0].children[2].getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame("score_0");
            this.mouses.children[mouseIndex].children[0].children[2].opacity = 255;
            setTimeout(() => {
                this.mouses.children[mouseIndex].children[0].children[2].runAction(cc.fadeOut(1))
            }, 1000);
        },
        2 : (mouseIndex:number) =>{
            if(this.score == 0)
            {
                this.score += 200
                this.mouses.children[mouseIndex].children[0].children[2].stopAllActions();
                this.mouses.children[mouseIndex].children[0].children[3].stopAllActions();
                this.mouses.children[mouseIndex].children[0].children[2].getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame("score_9");
                this.mouses.children[mouseIndex].children[0].children[3].getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame("score_8");
                this.mouses.children[mouseIndex].children[0].children[2].opacity = 255;
                this.mouses.children[mouseIndex].children[0].children[3].opacity = 255;
            }
            else
            {
                this.score = Math.floor(this.score * 1.2);
                this.mouses.children[mouseIndex].children[0].children[2].stopAllActions();
                this.mouses.children[mouseIndex].children[0].children[3].stopAllActions();
                this.mouses.children[mouseIndex].children[0].children[1].stopAllActions();
                this.mouses.children[mouseIndex].children[0].children[2].getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame("score_9");
                this.mouses.children[mouseIndex].children[0].children[3].getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame("score_8");
                this.mouses.children[mouseIndex].children[0].children[2].opacity = 255;
                this.mouses.children[mouseIndex].children[0].children[3].opacity = 255;
            }
            setTimeout(() => {
                this.mouses.children[mouseIndex].children[0].children[2].runAction(cc.fadeOut(1))
                this.mouses.children[mouseIndex].children[0].children[3].runAction(cc.fadeOut(1))
            }, 1000);
        },
        3 : (mouseIndex:number) =>{
            if(this.score >= 100)
                this.score -= 100;
            else
                this.score = 100;
            this.mouses.children[mouseIndex].children[0].children[2].stopAllActions();
            this.mouses.children[mouseIndex].children[0].children[3].stopAllActions();
            this.mouses.children[mouseIndex].children[0].children[2].getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame("score_7");
            this.mouses.children[mouseIndex].children[0].children[3].getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame("score_3");
            this.mouses.children[mouseIndex].children[0].children[2].opacity = 255;
            this.mouses.children[mouseIndex].children[0].children[3].opacity = 255;
            setTimeout(() => {
                this.mouses.children[mouseIndex].children[0].children[2].runAction(cc.fadeOut(1))
                this.mouses.children[mouseIndex].children[0].children[3].runAction(cc.fadeOut(1))
            }, 1000);
        },
        4 : (mouseIndex:number) =>{
            this.score = Math.floor(this.score / 2);
            this.mouses.children[mouseIndex].children[0].children[2].stopAllActions();
            this.mouses.children[mouseIndex].children[0].children[3].stopAllActions();
            this.mouses.children[mouseIndex].children[0].children[2].getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame("score_6");
            this.mouses.children[mouseIndex].children[0].children[3].getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame("score_8");
            this.mouses.children[mouseIndex].children[0].children[2].opacity = 255;
            this.mouses.children[mouseIndex].children[0].children[3].opacity = 255;
            setTimeout(() => {
                this.mouses.children[mouseIndex].children[0].children[2].runAction(cc.fadeOut(1))
                this.mouses.children[mouseIndex].children[0].children[3].runAction(cc.fadeOut(1))
            }, 1000);
        }
    }

    start () {
        this.audio = cc.find("Canvas").getComponent("Audio");

        
        // cc.find("Canvas").on(cc.Node.EventType.TOUCH_START,this.onClickCanvas,this);
        cc.find("Canvas").on(cc.Node.EventType.MOUSE_MOVE,this.onMoveCanvas,this);
        // cc.find("Canvas").on(cc.Node.EventType.TOUCH_END,this.onClickEndCanvas,this);
        // cc.find("Canvas").on(cc.Node.EventType.TOUCH_MOVE,this.onMoveCanvas,this);
        // this.initMouse();

        // this.initEventListen();
    }

    startGame(){
        cc.find("Canvas").on(cc.Node.EventType.TOUCH_START,this.onClickCanvas,this);
        cc.find("Canvas").on(cc.Node.EventType.TOUCH_END,this.onClickEndCanvas,this);
        cc.find("Canvas").on(cc.Node.EventType.TOUCH_MOVE,this.onMoveCanvas,this);

        this.initMouse();
        this.initEventListen();
    }

    onPlayCilck(){
        cc.find("Canvas/Sp Hall Bg").active = false;
        cc.find("Canvas/Sp Game Bg").active = true;
        console.log("OK");
        this.audio.playStart();
        this.audio.setAudio("begin",false);
        this.audio.setAudio("click",false);

        let scoreMaxJson = cc.sys.localStorage.getItem('scoreMax');
        if (scoreMaxJson) {
            let loadedData = JSON.parse(scoreMaxJson);
            console.log('解析:', loadedData);
            cc.find("Canvas/Sp Game Bg/Lab Max Score Tittle/Lab Score Value").getComponent(cc.Label).string = loadedData;
        }

        
        let times = 3;
        this.schedule(()=> {    
            if (times !== 0) {
                if (!cc.find("Canvas/Sp CountDown")) {
                    let countDownNode_temp = cc.instantiate(this.countDown);
                    cc.find("Canvas").addChild(countDownNode_temp);
                }
                let countDownNode = cc.find("Canvas/Sp CountDown")
                countDownNode.getChildByName("Sp Num").opacity = 255;
                countDownNode.getChildByName("Nodes Start").opacity = 0;
                let spriteFrameName = "num_" + times;
                
                countDownNode.getChildByName("Sp Num").getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame(spriteFrameName);
                countDownNode.getChildByName("Sp Num").runAction(cc.fadeOut(1));
                this.audio.setAudio("second",false);
            }
            else {  //倒计时结束
                let countDownNode = cc.find("Canvas/Sp CountDown")
                countDownNode.getChildByName("Sp Num").opacity = 0;
                countDownNode.getChildByName("Nodes Start").opacity = 255;
                // this.node.getComponent("SoundManager").playEffectSound("begin", false);  //进行音效处理
                countDownNode.runAction(cc.fadeOut(1));  //播放动画
                this.schedule(this.countDownScheduleCallBack, 1);  //重跑schedule
                this.startGame();
                this.audio.setAudio("begin",false);
            }
            times--;
        }, 1, 3);
    }

    countDownScheduleCallBack(){
        let timeProgressbar = cc.find("Canvas/Sp Game Bg/Sp TimeRoller/Sp TimeRoller Bar");
        if(timeProgressbar && timeProgressbar.getComponent(cc.ProgressBar).progress > 0){
            timeProgressbar.getComponent(cc.ProgressBar).progress -= 0.011111;
        }
        else{
            this.gameEnd();
            if(this.score >= 3000){
                this.passGame();
            }
            else{
                this.loseGame();
            }
        }
    }

    stopAnimation(){
        for (let i = 0; i < this.mouses.childrenCount; i++) { 
            this.mouses.children[i].children[0].children[0].getComponent(cc.Animation).stop();
        }
    }

    passGame(){
        console.log("游戏胜利");
        this.audio.setAudio("pass",false);
        
    }
    loseGame(){
        console.log("游戏失败");
        this.audio.setAudio("lose",false);
        let gameOverNode = cc.find("Canvas/Nodes Game Over");
        if(gameOverNode){
            gameOverNode.active = true;
        }
    }

    initEventListen(){
        for (let i = 0; i < this.mouses.childrenCount; i++) {
            this.mouses.children[i].children[0].children[0].getComponent(cc.Animation).on(cc.Animation.EventType.FINISHED, this.onAnimationFinishEvent, this);
        }
    }

    unEventListener(){
        this.node.targetOff(this);
        for (let i = 0; i < this.mouses.childrenCount; i++) { 
            this.mouses.children[i].children[0].children[0].getComponent(cc.Animation).targetOff(this);
        }
    }

    onMoveCanvas(event:cc.Event.EventMouse){
        let hammerNode = cc.find("Canvas/hammerNode");
        if (cc.find("Canvas/hammerNode") == null) {
            hammerNode = new cc.Node();
            hammerNode.name = "hammerNode"
            hammerNode.zIndex = cc.macro.MAX_ZINDEX;
            hammerNode.addComponent(cc.Sprite).spriteFrame = this.hammerSpriteFrame
            cc.find("Canvas").addChild(hammerNode);
        }
        let loc = event.getLocation();
        let loc_car = hammerNode.parent.convertToNodeSpaceAR(loc);
        hammerNode.position = cc.v3(loc_car.x,loc_car.y,0);
        
        
        // hammerNode.position.x = event.getLocation().x;
        // hammerNode.position.y = event.getLocation().y;
    }

    onAnimationFinishEvent(){
        for(let i = 0;i<9;i++){
            this._mouseIsLive[i] = false
        }
        this._mouseArray.pop();
        this.initMouse();
    }

    initMouse(){
        if(this._mouseArray.length != 0)
            return;
        let mouseAmount = Math.floor(Math.random() * 10);
        mouseAmount = Math.max(mouseAmount,5);

        for(let i = 0;i<9;i++){
            this.mouses.children[i].children[0].children[0].children[0].getComponent(cc.Animation).stop();
            this.mouses.children[i].children[0].children[0].children[0].opacity = 0;
        }

        while(this._mouseArray.length < 3){
            for(let i = 0;i<mouseAmount;i++){
                let randomNodeIndex = Math.floor(Math.random() * 9);
                let randomNodeSprite = Math.floor(Math.random() * 6);
    
                if(this._mouseArray.indexOf(randomNodeIndex) === -1){
                    // console.log(randomNodeIndex);
                    let mouseNode:cc.Node = this.mouses.children[randomNodeIndex].children[0].children[0];
                    this._mouseArray.push(randomNodeIndex);
                    this._mouseIsLive[randomNodeIndex] = true;
                    // console.log(this.mouse_live.getSpriteFrames()[randomNodeSprite]);
                    mouseNode.getComponent(cc.Sprite).spriteFrame = this.mouse_live.getSpriteFrames()[randomNodeSprite];
                    mouseNode.getComponent(cc.Animation).play();
                }
            }
        }
        
    }

    onClickEndCanvas(){
        let hammerNode = cc.find("Canvas/hammerNode");
        if(hammerNode)
            hammerNode.angle = 0;
    }

    onClickCanvas(event:cc.Event.EventTouch){
        console.log(cc.find("Canvas/Game Rule").active);

        let loc = event.getLocation();

        let hammerNode = cc.find("Canvas/hammerNode");
        if(hammerNode)
            hammerNode.angle = 30;

        this.audio.setAudio("no hit",false);
        
        // console.log(event.getLocation());
        // for(let i = 0;i<9;i++){
            
        //     this._goldWorldRects[i] = this.mouses.children[i].children[i].getBoundingBoxToWorld();
        // }
        for(let i = 0;i<this._mouseArray.length;i++){
            let j = this._mouseArray[i];
            this._goldWorldRects[j] = this.mouses.children[j].children[0].children[0].getBoundingBoxToWorld();
        }
        // this._goldWorldRects[0] = this.mouse_1.getBoundingBoxToWorld();
        // console.log(this._goldWorldRects[0]);
        for(let i = 0;i<this._mouseArray.length;i++){
            let j = this._mouseArray[i];
            
            if(this._goldWorldRects[j].contains(loc)){
                if(this.mouse_deash && this._mouseIsLive[j] === true)
                {
                    
                    console.log("碰撞成功");
                    this.audio.setAudio("begin",false);

                    
                    this._mouseIsLive[j] = false;
                    let mouseDeashIxdex = mouseNameToIndex[this.mouses.children[j].children[0].children[0].getComponent(cc.Sprite).spriteFrame.name];
                    this.mouses.children[j].children[0].children[0].getComponent(cc.Sprite).spriteFrame = this.mouse_deash.getSpriteFrames()[mouseDeashIxdex]
                    this.mouses.children[j].children[0].children[0].children[0].opacity = 255;
                    this.mouses.children[j].children[0].children[0].children[0].getComponent(cc.Animation).play();

                    this._addScore[mouseDeashIxdex](j);
                    
                    this.mouses.parent.getChildByName("Lab Score Tittle").getChildByName("Lab Score Value").getComponent(cc.Label).string = this.score
                }
            }
        }
    }

    onBackHall(){
        this.audio.setAudio("click",false);
        cc.director.loadScene("Game");
    }

    onClickedPauseOrResume(){
        this.audio.setAudio("begin",false);
        if(this.audio._isAllowPlay === true)
        {
            this.audio.setAudio("click",false);
            cc.find("Canvas/Button Sound").getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame("sound_close");
            this.audio.stopAll();
            this.audio._isAllowPlay = false;
        } 
        else
        {
            this.audio.setAudio("click",false);
            cc.find("Canvas/Button Sound").getComponent(cc.Sprite).spriteFrame = this.icon_all.getSpriteFrame("sound_open");
            this.audio._isAllowPlay = true;
            this.audio.playStart();
        }
    }

    onClickedGameRule(){
        this.audio.setAudio("click",false);
        cc.find("Canvas/Game Rule").active = true;
        cc.find("Canvas/Game Rule").on(cc.Node.EventType.TOUCH_START,this.onClickGameRule,this)
    }

    onClickGameRule(){
        cc.find("Canvas/Game Rule").active = false;
        cc.find("Canvas/Game Rule").off(cc.Node.EventType.TOUCH_START,this.onClickGameRule,this);
    }

    onClickedGithub () {
        this.audio.setAudio("click",false);
        if (cc.sys.isBrowser) {
            cc.sys.openURL("https://github.com/zhefengzhang/cocos-creator-training-camp/tree/jqs_20260115");
        }
    }

    gameEnd(){
        let scoreMaxJson = cc.sys.localStorage.getItem('scoreMax');
        if (scoreMaxJson) {
            let loadedData = JSON.parse(scoreMaxJson);
            if(loadedData < this.score){
                cc.sys.localStorage.setItem('scoreMax', JSON.stringify(this.score));
            }
        }
        this.unschedule(this.countDownScheduleCallBack);
        this.unEventListener();
        this.stopAnimation();
        setTimeout(() => {
            cc.director.loadScene("Game");
        }, 2000);
    }
}
