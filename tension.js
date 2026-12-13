let px,py,g,pt,jp,sky;//プレイヤー関連変数
let textkazu,textspeed,textx,texty,textlong,
    texttall,textp,rand,textsyurui,fever,feverboost,feverkaisuu;//テキスト関連変数
let lock,point,score,r,scene,size;//全体変数
let rank,ranklock;//ランキング用変数
let starttime,finishtime,fstarttime,ffinishtime;//時間
let start,choushi,tension;//pngファイル

size=1.4;//全体の大きさ
textkazu=5;
feverboost=6;
finishtime=3500;
ffinishtime=5000;

function preload(){
    point=0;
    rank=[0,0,0,0,0];
    scene="home";
    fever=false;
    feverkaisuu=0;
    textkazu=textkazu*feverboost;
    
}

function setup() {
    let cnv = createCanvas(640*size, 480*size);
    // 親要素がbodyの場合、位置を固定
    cnv.style('display', 'block');
    cnv.position(120*size, 25);
  
    // HTML/Bodyの余白をクリア
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.overflow = "hidden";

    playersettings();
    tex();
    for(i=0;i<textkazu;i++){
    texttouch(textp[i],i);
    }
}

function draw() {
    background("lightblue");
    fill("green");
    stroke("green");
    rect(0,460*size,640*size,20*size);//地面
    
    /*fill("blue");//テキスト当たり判定
    stroke("blue");
    for(i=0;i<textkazu;i++){
    rect(textx[i],texty[i]-texttall[i],textlong[i],texttall[i]);
    }*/

    if(scene=="home"){
        fill("black");
        stroke("white");
        strokeWeight(3*size);
        textSize(100*size);
        text("調子",78*size,125*size);
        textSize(50*size);
        text("に乗るゲーム",270*size,130*size);
        strokeWeight(1);
        stroke("black");
        textSize(40*size);
        text("調子に乗ってスタート",130*size,220*size);
        fill("pink");
        strokeWeight(2);
        rect(150*size,250*size,130*size,50*size);
        rect(300*size,250*size,200*size,50*size);
        strokeWeight(1);
        fill("black");
        text("遊び方",155*size,290*size);
        textSize(35*size);
        text("ランキング",310*size,288*size);
    }

    if(scene=="asobikata"){
        fill("white");
        stroke("black");
        strokeWeight(2);
        rect(50*size,20*size,540*size,340*size);
        fill("gray");
        circle(530*size,65*size,50*size);
        fill("black");
        text("×",510*size,80*size);
        strokeWeight(1);
        textSize(40*size);
        text("遊び方",250*size,70*size);
        textSize(25*size);
        text("\n・左クリックでジャンプ\n　空中でも一回ジャンプできるよ\n\n・たまに出てくる調子upに乗ると\n　一定時間出てくる調子の数が増えるよ\n\n・地面に触れるとゲームオーバー\n　調子を乗りついでハイスコアを目指そう!"
             ,75*size,80*size);
    }

    if(scene=="ranking"){
        ranking();
    }

    fill("black");
    stroke("black");
    for(i=0;i<textkazu;i++){
        textSize(40*size);
        strokeWeight(1);
        text(textsyurui[i],textx[i],texty[i]-texttall[i]-4,textlong[i],texttall[i]*2);//テキスト
        textx[i]-=textspeed*size;
    }
    fill("blue");
    stroke("blue");
    //rect(px,py,20*size,pt);//プレイヤー
    playerdraw();
    py+=g; //重力
    sky=true;
    if(millis()>fstarttime+ffinishtime){
        fever=false;
    }

    for(i=0;i<textkazu;i++){
        if(textx[i]<=-100){//テキストが左壁に衝突したとき
        textx[i]=800*size;
        r=Math.floor(random(100));
        if(r<=(15)){
            textp[i]=0;
        }else{
            textp[i]=1;
        }
        if(scene!="game"||fever){
            textp[i]=1;
        }
        texttouch(textp[i],i);
        do{
            texty[i]=Math.floor(random(400*size));
        }while(texty[i]<(200*size))
        if(fever==false&&((i+1)%feverboost)!=0){
            texty[i]=-1000;
        }else if(scene!="game"){
            texty[i]=400*size;
        }
    }
    }

    if(py+pt>=460*size){//地面に着地したとき
        jp=2;
        g=0 ;
        py=460*size-pt;
        sky=false;
        if(scene=="game"){
            ranklock=false;
            starttime=millis();
            score=point;
            scene="result";
        }
    }else{
        for(i=0;i<textkazu;i++){//テキストに乗った時
        if(px-textx[i]<textlong[i]&&px-textx[i]>=-3*size&&py+pt-texty[i]>-texttall[i]&&
             py+pt-texty[i]<10&&g>=0){
        scene="game";
        jp=2;
        g=0;
        py=texty[i]-texttall[i]-pt;
        if(fever==false&&textsyurui[i]=="調子UP"){
            feverkaisuu+=1;
            fever=true;
            fstarttime=millis();
        }
        sky=false;
        if(lock==false){
            if(textspeed<8){
                textspeed+=0.05;
            }
            lock=true;
            point++;
        }
    }}
    }if(sky){//その他(空中にいるとき)
        if(jp==2&&g>=2*size){
            jp--;
        }
        if(g!=0){
            lock=false;
        }
        g+=0.3*size;
    }
    
    if(scene=="result"){
        fever=false;
        textspeed=5;
        textSize(50*size);
        if(millis()>starttime+(finishtime/2)){
        ranking();
        }else{
            text("スコア："+score,200*size,100*size);
        }
        if(millis()>starttime+finishtime){
            textspeed=5;
            feverkaisuu=0;
            scene="home";
        }
    }
}

function playersettings(){//プレイヤー設定
    g=0;
    px=100*size;
    pt=40*size;//   プレイヤーの高さ
    py=420*size;
    lock=false;
}

function playerdraw(){
    fill("black");
    stroke("black");
    circle(px+14*size,py+2*size,13*size);//頭
    push();
    translate(px+8*size,py+11*size,8*size);
    rotate(PI/15);
    rect(0,0,8*size,15*size);//胴
    pop();
    push();
    translate(px+3*size,py+31*size);
    rotate(PI/8);
    rect(0,0,2*size,8*size);//左足
    pop();
    push();
    translate(px+14*size,py+33*size);
    rotate(-PI/2.5);
    rect(0,0,2*size,6*size);//右足1
    pop();
    push();
    translate(px+18.25*size,py+33*size);
    rotate(PI/8);
    rect(0,0,2*size,7*size);//右足2
    pop();
    push();
    translate(px+18*size,py+15*size);
    rotate(-PI/7);
    rect(0,0,2*size,6*size);//右手1
    pop();
    push();
    translate(px+26.16*size,py+15*size);
    rotate(PI/3);
    rect(0,0,2*size,6*size);//右手2
    pop();
    push();
    translate(px+4*size,py+10*size);
    rotate(PI/3);
    rect(0,0,2*size,7*size);//左手1
    pop();
    push();
    translate(px-3*size,py+14*size);
    rotate(-PI/6);
    rect(0,0,2*size,7*size);//左手2
    pop();
}

function tex(){//テキスト設定
    textx=[];
    for(i=1;i<=textkazu;i++){
        textx.push(900*(i/textkazu)*size);
    }
    texty=Array(textkazu).fill(-10);
    textspeed=5;
    textlong=[];
    texttall=[];
    textp=Array(textkazu).fill(1);
    rand=Array(textkazu).fill(0);
    textsyurui=[];
}

function texttouch(t,i){
    switch(t){
            case 0:
                textlong[i]=130*size;
                texttall[i]=35*size;
                textsyurui[i]="調子UP";
                break;
            case 1:
                textlong[i]=80*size;
                texttall[i]=35*size;
                textsyurui[i]="調子";
                break;
        }
}

function ranking(){
    fill("white");
    stroke("black");
    strokeWeight(2);
    if(scene=="ranking"){
        rect(110*size,20*size,400*size,310*size);
        textSize(30*size);
        fill("gray");
        strokeWeight(2);
        textSize(40*size);
        circle(470*size,65*size,50*size);
        fill("black");
        strokeWeight(2);
        text("×",450*size,80*size);
    }
    fill("black");
    stroke("black");
    strokeWeight(1);
    if(ranklock==false){
    rank.push(point);
    rank=sort(rank,5005);
    rank.reverse();
    ranklock=true;
    }
    point=0;
    textSize(40*size);
    for(i=0;i<5;i++){
        text((i+1)+"位："+rank[i],240*size,(130+40*i)*size);
    }
    text("ランキング",205*size,80*size);
}

function mouseClicked(){
    if(jp>0&&(scene=="home"||scene=="game")){
        if(jp==2&&scene=="home"&&mouseX>150*size&&mouseX<280*size&&mouseY>250*size&&mouseY<300*size){
            scene="asobikata";
        }else if(jp==2&&scene=="home"&&mouseX>300*size&&mouseX<500*size&&mouseY>250*size&&mouseY<300*size){
            ranklock=true;
            scene="ranking";
        }else{
        g=-7.3*size;
        jp--;
        }
    }else if(scene=="ranking"&&mouseX>445*size&&mouseX<495*size&&mouseY>40*size&&mouseY<90*size){
        ranklock=false;
        scene="home";
    }
    if(scene=="asobikata"&&mouseX>505*size&&mouseX<555*size&&mouseY>40*size&&mouseY<90*size){
        scene="home";
    }
    
    
}

document.oncontextmenu = () => {
    event.preventDefault(); // 右クリックメニューの無効化
}