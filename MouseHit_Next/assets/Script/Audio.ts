// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

const {ccclass, property} = cc._decorator;

const audioCommand = {
    "begin" : 0,
    "click" : 1,
    "pass" : 2,
    "no hit" : 3,
    "second" : 4,
    "lose" : 5,
}

@ccclass
export default class NewClass extends cc.Component {

    @property(cc.AudioClip)
    bgm:cc.AudioClip = null;

    @property(cc.AudioClip)
    otherAudio:cc.AudioClip[] = [];

    _isAllowPlay:boolean = true;


    start () {

    }

    playStart(){
        cc.audioEngine.playEffect(this.bgm,true);
    }

    setAudio(command:string,loop:boolean = false){
        if(this._isAllowPlay === false)
            return;
        cc.audioEngine.playEffect(this.otherAudio[audioCommand[command]],loop);
    }


    stopAll () {  //停止所有声音
        cc.audioEngine.stopAll();
    }

    // update (dt) {}
}
