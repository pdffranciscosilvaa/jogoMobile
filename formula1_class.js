class Sprite {
    constructor(src){
        this.img = new Image();
        this.img.src = src;
    }
}

class Carro {
    constructor(x,y,w,h,img){
        this.x=x; this.y=y; this.w=w; this.h=h;
        this.dir=0;
        this.vida=5;
        this.pts=0;
        this.sprite = new Sprite(img);
    }

    draw(ctx){
        ctx.drawImage(this.sprite.img,this.x,this.y,this.w,this.h);
    }

    move(canvas){
        this.y += this.dir;
        if(this.y<0) this.y=0;
        if(this.y>canvas.height-this.h)
            this.y=canvas.height-this.h;
    }

    colide(o){
        return this.x < o.x+o.w &&
               this.x+this.w > o.x &&
               this.y < o.y+o.h &&
               this.y+this.h > o.y;
    }
}

class Inimigo extends Carro{
    constructor(x,y,w,h,img){
        super(x,y,w,h,img);
        this.vel=4;
    }
    update(canvas){
        this.x += this.vel;
        if(this.x > canvas.width){
            this.x = -this.w;
            this.y = Math.random()*(canvas.height-this.h);
        }
    }
}

class Fundo {
    constructor(x,img){
        this.x=x;
        this.sprite=new Sprite(img);
        this.vel=4;
    }
    draw(ctx,canvas){
        ctx.drawImage(this.sprite.img,this.x,0,canvas.width,canvas.height);
    }
    update(canvas){
        this.x += this.vel;
        if(this.x>=canvas.width) this.x=-canvas.width;
    }
}
