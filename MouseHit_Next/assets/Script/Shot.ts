// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

const {ccclass, property} = cc._decorator;

@ccclass
export default class NewClass extends cc.Component {

    texture: cc.RenderTexture = null;
    camera: cc.Camera = null;
    rTexture: cc.RenderTexture = null;
    _data: any = null;
    targetSize: cc.Size = null;

    onLoad () {
        this.camera = cc.find("Canvas/camera").getComponent(cc.Camera);
        this.rTexture = new cc.RenderTexture();
        this.rTexture.initWithSize(cc.visibleRect.width, cc.visibleRect.height, cc.RenderTexture.DepthStencilFormat.RB_FMT_D24S8);
        //传过来之后，相机捕捉到的画面纹理数据就会存储在这个 RT 中
        this.camera.targetTexture = this.rTexture;
    }

    start () {
        // cc.find("Canvas").on(cc.Node.EventType.TOUCH_START,this.draw,this);
    }

    initDrawData () {
        var screenshot = cc.find("Canvas");
        this.targetSize = screenshot.getContentSize();
        this._data = this.rTexture.readPixels(this._data, screenshot.getBoundingBoxToWorld().x, screenshot.getBoundingBoxToWorld().y, this.targetSize.width, this.targetSize.height);
    }

    onClickedShot(){
        console.log("截图成功");
        cc.find("Canvas").getComponent("Audio").setAudio("click",false);
        this.initDrawData();
        this.draw();
    }

    onClickedDistoryShot(){
        cc.find("Canvas").getComponent("Audio").setAudio("click",false);
        if(cc.find("Canvas/New Node") != null){
            
            cc.find("Canvas/New Node").destroy();
        }
    }

    draw () {
        console.log(cc.find("Canvas/New Node"));
        if(cc.find("Canvas/New Node") != null){
            cc.find("Canvas/New Node").destroy();
        }
            var textre = new cc.Texture2D();
            textre.initWithData(this._data, cc.Texture2D.PixelFormat.RGBA8888, this.targetSize.width, this.targetSize.height);
            var _node = new cc.Node();
            _node.addComponent(cc.Sprite).spriteFrame = new cc.SpriteFrame(textre);
            _node.getComponent(cc.Sprite).spriteFrame.setFlipY(true);
            let shotWidget = _node.addComponent(cc.Widget)
            shotWidget.isAlignLeft = true;
            shotWidget.isAlignTop = true;
            _node.group = "Show";

            shotWidget.top = 0;
            shotWidget.left = 0;
            cc.find("Canvas").addChild(_node);
            // _node.setPosition(pos);
            _node.scaleX = 0.3;
            _node.scaleY = 0.3;
    }

    // update (dt) {}
}
