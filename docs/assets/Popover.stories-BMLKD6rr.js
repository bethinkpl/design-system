import{f as R,G as x,o as a,l,j as h,c as p,m as se,u as n,d as ie,h as I,a2 as le,_ as pe,$ as de,W as M,Z as ce,w as me,N as fe,k as y,a as z,L as A,K as be,r as ue}from"./vue.esm-bundler-S9zc6Wpc.js";import{P as ve,_ as he,a as ge,b as Oe,c as ye}from"./PopoverTriggerReference-B8D-PfSb.js";import{u as C,P as xe}from"./Primitive-DZpX8QWU.js";import{i as Te}from"./PopperContent-Q46ZxJO6.js";import{i as Pe}from"./device-mzBmLsxe.js";import{_ as N,e as ke,d as Se}from"./Button-C24VVysr.js";import{I as _e,c as Ee,a as Be}from"./IconButton-BP3MsFJS.js";import{I as we}from"./Icon-BCNBiMEg.js";import"./Presence-BVs8m1Yx.js";import"./index-Dm7VD4DC.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./fontawesome-CXWUXLFT.js";const Ie={key:0,d:"M0 0L6 6L12 0"},De={key:1,d:"M0 0L4.58579 4.58579C5.36683 5.36683 6.63316 5.36684 7.41421 4.58579L12 0"};var Re=R({__name:"Arrow",props:{width:{type:Number,required:!1,default:10},height:{type:Number,required:!1,default:5},rounded:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1,default:"svg"}},setup(o){const r=o;return C(),(t,g)=>(a(),x(n(xe),se(r,{width:t.width,height:t.height,viewBox:t.asChild?void 0:"0 0 12 6",preserveAspectRatio:t.asChild?void 0:"none"}),{default:l(()=>[h(t.$slots,"default",{},()=>[t.rounded?(a(),p("path",De)):(a(),p("path",Ie))])]),_:3},16,["width","height","viewBox","preserveAspectRatio"]))}}),Ne=Re;const Ae={top:"bottom",right:"left",bottom:"top",left:"right"};var Ce=R({inheritAttrs:!1,__name:"PopperArrow",props:{width:{type:Number,required:!1},height:{type:Number,required:!1},rounded:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1,default:"svg"}},setup(o){const{forwardRef:r}=C(),t=Te(),g=ie(()=>Ae[t.placedSide.value]);return(s,P)=>{var k,f,e,O;return a(),p("span",{ref:S=>{n(t).onArrowChange(S)},style:le({position:"absolute",left:(k=n(t).arrowX)!=null&&k.value?`${(f=n(t).arrowX)==null?void 0:f.value}px`:void 0,top:(e=n(t).arrowY)!=null&&e.value?`${(O=n(t).arrowY)==null?void 0:O.value}px`:void 0,[g.value]:0,transformOrigin:{top:"",right:"0 0",bottom:"center 0",left:"100% 0"}[n(t).placedSide.value],transform:{top:"translateY(100%)",right:"translateY(50%) rotate(90deg) translateX(-50%)",bottom:"rotate(180deg)",left:"translateY(50%) rotate(-90deg) translateX(50%)"}[n(t).placedSide.value],visibility:n(t).shouldHideArrow.value?"hidden":void 0})},[I(Ne,se(s.$attrs,{ref:n(r),style:{display:"block"},as:s.as,"as-child":s.asChild,rounded:s.rounded,width:s.width,height:s.height}),{default:l(()=>[h(s.$slots,"default")]),_:3},16,["as","as-child","rounded","width","height"])],4)}}}),Le=Ce,Me=R({__name:"PopoverArrow",props:{width:{type:Number,required:!1,default:10},height:{type:Number,required:!1,default:5},rounded:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1,default:"svg"}},setup(o){const r=o;return C(),(t,g)=>(a(),x(n(Le),pe(de(r)),{default:l(()=>[h(t.$slots,"default")]),_:3},16))}}),ze=Me;const c={DEFAULT:"default",NEUTRAL:"neutral"},m={TOP:"top",RIGHT:"right",BOTTOM:"bottom",LEFT:"left"},T={START:"start",CENTER:"center",END:"end"},u={SMALL:"small",MEDIUM:"medium"},D={ENABLED:"enabled",DISABLED_ON_TOUCH_DEVICES:"disabled-on-touch-devices"},Ve=["src"],Ue={class:"ds-popover__content"},qe={key:0,class:"ds-popover__title"},Fe={key:1,class:"ds-popover__subtitle"},He=24,je=16,We=4,$e=12,i=R({__name:"Popover",props:M({collisionBoundary:{default:null},isDisabled:{type:Boolean,default:!1},isManual:{type:Boolean,default:!1},side:{default:()=>m.BOTTOM},align:{default:()=>T.CENTER},color:{default:()=>c.DEFAULT},titleText:{default:null},subtitleText:{default:null},buttonText:{default:null},headerImageUrl:{default:null},appendToBody:{type:Boolean,default:!0},sideFlip:{type:Boolean,default:!0},size:{default:()=>u.SMALL},maxHeight:{default:null},isPointerVisible:{type:Boolean,default:!0},hideWhenDetached:{type:Boolean,default:!0},autofocus:{default:()=>D.ENABLED}},{open:{type:Boolean,default:!1},openModifiers:{}}),emits:M(["button-click"],["update:open"]),setup(o,{expose:r}){const t=ce(o,"open"),g=ie(()=>o.maxHeight?{maxHeight:o.maxHeight}:{});function s(e){o.isManual||(t.value=e)}function P(e){o.isManual&&e.preventDefault()}function k(e){(o.isManual||o.autofocus===D.DISABLED_ON_TOUCH_DEVICES&&Pe())&&e.preventDefault()}function f(){t.value=!1}return me(()=>o.isDisabled,e=>{e&&!o.isManual&&f()}),r({close:f}),(e,O)=>(a(),p("span",null,[e.isDisabled?h(e.$slots,"reference",{key:0}):(a(),x(n(ye),{key:1,open:t.value,"onUpdate:open":s},{default:l(()=>[I(n(ve),{as:he},{default:l(()=>[h(e.$slots,"reference")]),_:3}),I(n(ge),{disabled:!e.appendToBody},{default:l(()=>{var S;return[I(n(Oe),{class:fe(["ds-popover",{"-ds-color-neutral":e.color===n(c).NEUTRAL,"-ds-small":e.size===n(u).SMALL,"-ds-medium":e.size===n(u).MEDIUM}]),side:e.side,align:e.align,"side-offset":We,"arrow-padding":$e,"side-flip":e.sideFlip,"collision-boundary":(S=e.collisionBoundary)!=null?S:void 0,"position-strategy":"absolute","hide-when-detached":e.hideWhenDetached,onOpenAutoFocus:k,onCloseAutoFocus:P,onEscapeKeyDown:P,onInteractOutside:P},{default:l(()=>[e.headerImageUrl?(a(),p("img",{key:0,class:"ds-popover__image",src:e.headerImageUrl,alt:""},null,8,Ve)):y("",!0),z("div",Ue,[e.titleText?(a(),p("div",qe,A(e.titleText),1)):y("",!0),e.subtitleText?(a(),p("div",Fe,A(e.subtitleText),1)):y("",!0),z("div",{class:"ds-popover__contentSlot",style:le(g.value)},[h(e.$slots,"default",{close:f})],4)]),e.buttonText?(a(),x(n(N),{key:1,class:"ds-popover__button",type:n(Se).TEXT,size:n(ke).LARGE,onClick:O[0]||(O[0]=Xe=>e.$emit("button-click"))},{default:l(()=>[be(A(e.buttonText),1)]),_:1},8,["type","size"])):y("",!0),e.isPointerVisible?(a(),x(n(ze),{key:2,class:"ds-popover__arrow",width:He,height:je})):y("",!0)]),_:3},8,["class","side","align","side-flip","collision-boundary","hide-when-detached"])]}),_:3},8,["disabled"])]),_:3},8,["open"]))]))}});i.__docgenInfo={exportName:"default",displayName:"Popover",description:"",tags:{},expose:[{name:"close"}],props:[{name:"collisionBoundary",required:!1,type:{name:"union",elements:[{name:"Element"},{name:"null"}]}},{name:"isDisabled",required:!1,type:{name:"boolean"}},{name:"isManual",required:!1,type:{name:"boolean"}},{name:"side",required:!1,type:{name:"PopoverSide"}},{name:"align",required:!1,type:{name:"PopoverAlign"}},{name:"color",required:!1,type:{name:"PopoverColor"}},{name:"titleText",required:!1,type:{name:"union",elements:[{name:"string"},{name:"null"}]}},{name:"subtitleText",required:!1,type:{name:"union",elements:[{name:"string"},{name:"null"}]}},{name:"buttonText",required:!1,type:{name:"union",elements:[{name:"string"},{name:"null"}]}},{name:"headerImageUrl",required:!1,type:{name:"union",elements:[{name:"string"},{name:"null"}]}},{name:"appendToBody",required:!1,type:{name:"boolean"}},{name:"sideFlip",required:!1,type:{name:"boolean"}},{name:"size",required:!1,type:{name:"PopoverSize"}},{name:"maxHeight",required:!1,type:{name:"union",elements:[{name:"string"},{name:"null"}]}},{name:"isPointerVisible",required:!1,type:{name:"boolean"}},{name:"hideWhenDetached",required:!1,type:{name:"boolean"}},{name:"autofocus",required:!1,type:{name:"PopoverAutofocus"}}],events:[{name:"button-click"}],slots:[{name:"reference"},{name:"default",scoped:!0,bindings:[{name:"close",title:"binding"}]}],sourceFiles:["/home/runner/work/design-system/design-system/lib/js/components/Popover/Popover.vue"]};const lt={title:"Components/Popover",component:i},Ge=o=>({components:{Popover:i},setup(){return o},template:'<div style="display: flex; align-items: center; justify-content: center; height: 800px; background: var(--raw-gray-50);"><popover :side="side" :align="align" :color="color" :is-disabled="isDisabled" :is-manual="isManual" :title-text="titleText" :subtitle-text="subtitleText" :button-text="buttonText" :open="open" :header-image-url="headerImageUrl" :size="size" :max-height="maxHeight" :is-pointer-visible="isPointerVisible" :side-flip="sideFlip" :append-to-body="appendToBody" :hide-when-detached="hideWhenDetached" :autofocus="autofocus"><template #reference><span style="background: var(--theme-100); border-radius: 4px; padding: 4px 8px;">click me!</span></template><div>{{ definitionSlot }}</div></popover></div>'}),d=Ge.bind({});d.args={size:u.SMALL,side:m.BOTTOM,align:T.CENTER,color:c.DEFAULT,headerImageUrl:"https://wnl-platform-dev-kuba.s3.eu-central-1.amazonaws.com/public/illustation-StatusLekcji.png",titleText:"Lorem ipsum",subtitleText:"Dolor sit amet",buttonText:"button text",isDisabled:!1,isManual:!1,open:!1,maxHeight:"",isPointerVisible:!0,sideFlip:!0,appendToBody:!0,hideWhenDetached:!0,autofocus:D.ENABLED,definitionSlot:"Bacon ipsum dolor amet t-bone meatball ground round turducken buffalo pork."};const L={size:{control:"select",options:Object.values(u)},side:{control:"select",options:Object.values(m)},align:{control:"select",options:Object.values(T)},color:{control:"select",options:Object.values(c)},isManual:{control:"boolean",description:"Only model updates and explicit close() calls change the open state, and focus stays put."},isDisabled:{control:"boolean"},maxHeight:{control:"text"},hideWhenDetached:{control:"boolean",description:"On by default: the panel hides while its reference is out of view and shows again when it is back. Off: the panel keeps following the reference, also out of view."},autofocus:{control:"select",options:Object.values(D),description:"Whether focus moves into the panel on open. `disabled-on-touch-devices` keeps an input in the panel from opening the on-screen keyboard."}};d.argTypes=L;d.parameters={design:{type:"figma",url:"https://www.figma.com/file/izQdYyiBR1GQgFkaOIfIJI/LMS---DS---Components?node-id=3590%3A67741"}};const Ze=o=>({components:{Popover:i},setup(){return o},template:'<div style="display: flex; align-items: center; justify-content: center; height: 800px"><popover :side="side" :align="align" :color="color" :is-disabled="isDisabled" :is-manual="isManual" :title-text="titleText" :subtitle-text="subtitleText" :open="open" :size="size" :max-height="maxHeight" :is-pointer-visible="isPointerVisible"><template #reference><span>click me!</span></template><template #default><b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork. <b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.</template></popover></div>'}),b=Ze.bind({});b.args={size:u.MEDIUM,maxHeight:"250px",side:m.BOTTOM,align:T.CENTER,color:c.DEFAULT,titleText:"Lorem ipsum",subtitleText:"Dolor sit amet",isDisabled:!1,isManual:!1,open:!1,isPointerVisible:!1};b.argTypes=L;const _=()=>({components:{Popover:i,DsButton:N},setup(){return{isOpen:ue(!1)}},template:`
        <div style="display: flex; flex-direction: column; align-items: center; gap: 24px; min-height: 800px; padding: 48px; background: var(--raw-gray-50);">
            <label>
                <input v-model="isOpen" type="checkbox" />
                isOpen: {{ isOpen }}
            </label>
            <p>Use the checkbox to open or close. Escape, outside clicks, and reference clicks keep the current state.</p>
            <popover v-model:open="isOpen" is-manual title-text="Manually controlled popover">
                <template #reference><ds-button>Popover reference</ds-button></template>
                The checkbox controls this popover through v-model:open="isOpen".
                <ds-button @click="isOpen = false">Close popover</ds-button>
            </popover>
        </div>
    `}),E=()=>({components:{Popover:i,DsIconButton:_e},setup(){return{ICONS:we,ICON_BUTTON_COLORS:Be,ICON_BUTTON_SIZES:Ee,POPOVER_ALIGNS:T,POPOVER_COLORS:c,POPOVER_SIDES:m}},template:`
        <div style="display: flex; align-items: center; gap: 4px; padding: 24px 16px;">
            <span>Average score</span>
            <popover
                :side="POPOVER_SIDES.BOTTOM"
                :align="POPOVER_ALIGNS.START"
                :color="POPOVER_COLORS.NEUTRAL"
                title-text="How is it calculated?"
                subtitle-text="Updated daily"
            >
                <template #reference>
                    <ds-icon-button
                        :icon="ICONS.FA_CIRCLE_INFO"
                        :size="ICON_BUTTON_SIZES.XX_SMALL"
                        :color="ICON_BUTTON_COLORS.NEUTRAL"
                        aria-label="About average score"
                    />
                </template>
                The mean of your last 20 quiz attempts. Unfinished attempts are not counted.
            </popover>
        </div>
    `}),B=()=>({components:{Popover:i,DsButton:N},setup(){return{isOpen:ue(!0),POPOVER_SIDES:m,POPOVER_SIZES:u}},template:`
        <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 24px; padding: 24px 16px; min-height: 600px;">
            <input placeholder="Focus stays here while the popover is open" style="box-sizing: border-box; width: 100%; max-width: 320px;" autofocus />
            <popover
                v-model:open="isOpen"
                is-manual
                :side="POPOVER_SIDES.BOTTOM"
                :size="POPOVER_SIZES.MEDIUM"
                header-image-url="https://wnl-platform-dev-kuba.s3.eu-central-1.amazonaws.com/public/illustation-StatusLekcji.png"
                title-text="New: lesson status"
                subtitle-text="See where you left off"
                button-text="Got it"
                @button-click="isOpen = false"
            >
                <template #reference><ds-button>Lessons</ds-button></template>
                Every lesson now shows whether you have finished, started or not opened it yet.
            </popover>
        </div>
    `}),w=()=>({components:{Popover:i},setup(){return{variants:Object.values(c).flatMap(r=>Object.values(u).map(t=>({color:r,size:t}))),POPOVER_SIDES:m}},template:`
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 500px), 1fr)); padding: 16px;">
            <div
                v-for="variant in variants"
                :key="variant.color + variant.size"
                style="display: flex; align-items: center; justify-content: center; height: 480px;"
            >
                <popover
                    :open="true"
                    is-manual
                    :side="POPOVER_SIDES.BOTTOM"
                    :color="variant.color"
                    :size="variant.size"
                    :title-text="variant.color + ' · ' + variant.size"
                    subtitle-text="Subtitle"
                    button-text="Button"
                >
                    <template #reference><span>{{ variant.color }} / {{ variant.size }}</span></template>
                    Bacon ipsum dolor amet t-bone meatball ground round turducken buffalo pork.
                </popover>
            </div>
        </div>
    `}),v=o=>({components:{Popover:i,DsButton:N},setup(){return{args:o}},template:`
        <div style="height: 300vh; padding: 24px; background: var(--raw-gray-50);">
            <p>Open the popover, then scroll the page down and back up.</p>
            <div style="margin-top: 40vh;">
                <popover :hide-when-detached="args.hideWhenDetached" title-text="Popover title">
                    <template #reference><ds-button>Popover reference</ds-button></template>
                    Bacon ipsum dolor amet t-bone meatball ground round turducken buffalo pork.
                </popover>
            </div>
        </div>
    `});v.args={hideWhenDetached:!0};v.argTypes={hideWhenDetached:L.hideWhenDetached};var V,U,q;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`args => ({
  components: {
    Popover
  },
  setup() {
    return args;
  },
  template: '<div style="display: flex; align-items: center; justify-content: center; height: 800px; background: var(--raw-gray-50);">' + '<popover :side="side" :align="align" :color="color" :is-disabled="isDisabled" :is-manual="isManual" :title-text="titleText" :subtitle-text="subtitleText" :button-text="buttonText" :open="open" :header-image-url="headerImageUrl" :size="size" :max-height="maxHeight" :is-pointer-visible="isPointerVisible" :side-flip="sideFlip" :append-to-body="appendToBody" :hide-when-detached="hideWhenDetached" :autofocus="autofocus">' + '<template #reference><span style="background: var(--theme-100); border-radius: 4px; padding: 4px 8px;">click me!</span></template>' + '<div>{{ definitionSlot }}</div>' + '</popover>' + '</div>'
})`,...(q=(U=d.parameters)==null?void 0:U.docs)==null?void 0:q.source}}};var F,H,j;b.parameters={...b.parameters,docs:{...(F=b.parameters)==null?void 0:F.docs,source:{originalSource:`args => ({
  components: {
    Popover
  },
  setup() {
    return args;
  },
  template: '<div style="display: flex; align-items: center; justify-content: center; height: 800px">' + '<popover :side="side" :align="align" :color="color" :is-disabled="isDisabled" :is-manual="isManual" :title-text="titleText" :subtitle-text="subtitleText" :open="open" :size="size" :max-height="maxHeight" :is-pointer-visible="isPointerVisible">' + '<template #reference><span>click me!</span></template>' + '<template #default><b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork. <b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.<b>Bacon</b> ipsum dolor <u>amet</u> t-bone meatball ground round turducken buffalo pork.</template>' + '</popover>' + '</div>'
})`,...(j=(H=b.parameters)==null?void 0:H.docs)==null?void 0:j.source}}};var W,$,G;_.parameters={..._.parameters,docs:{...(W=_.parameters)==null?void 0:W.docs,source:{originalSource:`() => ({
  components: {
    Popover,
    DsButton
  },
  setup() {
    const isOpen = ref(false);
    return {
      isOpen
    };
  },
  template: \`
        <div style="display: flex; flex-direction: column; align-items: center; gap: 24px; min-height: 800px; padding: 48px; background: var(--raw-gray-50);">
            <label>
                <input v-model="isOpen" type="checkbox" />
                isOpen: {{ isOpen }}
            </label>
            <p>Use the checkbox to open or close. Escape, outside clicks, and reference clicks keep the current state.</p>
            <popover v-model:open="isOpen" is-manual title-text="Manually controlled popover">
                <template #reference><ds-button>Popover reference</ds-button></template>
                The checkbox controls this popover through v-model:open="isOpen".
                <ds-button @click="isOpen = false">Close popover</ds-button>
            </popover>
        </div>
    \`
})`,...(G=($=_.parameters)==null?void 0:$.docs)==null?void 0:G.source}}};var Z,X,Y;E.parameters={...E.parameters,docs:{...(Z=E.parameters)==null?void 0:Z.docs,source:{originalSource:`() => ({
  components: {
    Popover,
    DsIconButton
  },
  setup() {
    return {
      ICONS,
      ICON_BUTTON_COLORS,
      ICON_BUTTON_SIZES,
      POPOVER_ALIGNS,
      POPOVER_COLORS,
      POPOVER_SIDES
    };
  },
  template: \`
        <div style="display: flex; align-items: center; gap: 4px; padding: 24px 16px;">
            <span>Average score</span>
            <popover
                :side="POPOVER_SIDES.BOTTOM"
                :align="POPOVER_ALIGNS.START"
                :color="POPOVER_COLORS.NEUTRAL"
                title-text="How is it calculated?"
                subtitle-text="Updated daily"
            >
                <template #reference>
                    <ds-icon-button
                        :icon="ICONS.FA_CIRCLE_INFO"
                        :size="ICON_BUTTON_SIZES.XX_SMALL"
                        :color="ICON_BUTTON_COLORS.NEUTRAL"
                        aria-label="About average score"
                    />
                </template>
                The mean of your last 20 quiz attempts. Unfinished attempts are not counted.
            </popover>
        </div>
    \`
})`,...(Y=(X=E.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var K,Q,J;B.parameters={...B.parameters,docs:{...(K=B.parameters)==null?void 0:K.docs,source:{originalSource:`() => ({
  components: {
    Popover,
    DsButton
  },
  setup() {
    const isOpen = ref(true);
    return {
      isOpen,
      POPOVER_SIDES,
      POPOVER_SIZES
    };
  },
  template: \`
        <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 24px; padding: 24px 16px; min-height: 600px;">
            <input placeholder="Focus stays here while the popover is open" style="box-sizing: border-box; width: 100%; max-width: 320px;" autofocus />
            <popover
                v-model:open="isOpen"
                is-manual
                :side="POPOVER_SIDES.BOTTOM"
                :size="POPOVER_SIZES.MEDIUM"
                header-image-url="https://wnl-platform-dev-kuba.s3.eu-central-1.amazonaws.com/public/illustation-StatusLekcji.png"
                title-text="New: lesson status"
                subtitle-text="See where you left off"
                button-text="Got it"
                @button-click="isOpen = false"
            >
                <template #reference><ds-button>Lessons</ds-button></template>
                Every lesson now shows whether you have finished, started or not opened it yet.
            </popover>
        </div>
    \`
})`,...(J=(Q=B.parameters)==null?void 0:Q.docs)==null?void 0:J.source}}};var ee,te,oe;w.parameters={...w.parameters,docs:{...(ee=w.parameters)==null?void 0:ee.docs,source:{originalSource:`() => ({
  components: {
    Popover
  },
  setup() {
    const variants = Object.values(POPOVER_COLORS).flatMap(color => Object.values(POPOVER_SIZES).map(size => ({
      color,
      size
    })));
    return {
      variants,
      POPOVER_SIDES
    };
  },
  template: \`
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 500px), 1fr)); padding: 16px;">
            <div
                v-for="variant in variants"
                :key="variant.color + variant.size"
                style="display: flex; align-items: center; justify-content: center; height: 480px;"
            >
                <popover
                    :open="true"
                    is-manual
                    :side="POPOVER_SIDES.BOTTOM"
                    :color="variant.color"
                    :size="variant.size"
                    :title-text="variant.color + ' · ' + variant.size"
                    subtitle-text="Subtitle"
                    button-text="Button"
                >
                    <template #reference><span>{{ variant.color }} / {{ variant.size }}</span></template>
                    Bacon ipsum dolor amet t-bone meatball ground round turducken buffalo pork.
                </popover>
            </div>
        </div>
    \`
})`,...(oe=(te=w.parameters)==null?void 0:te.docs)==null?void 0:oe.source}}};var ne,ae,re;v.parameters={...v.parameters,docs:{...(ne=v.parameters)==null?void 0:ne.docs,source:{originalSource:`args => ({
  components: {
    Popover,
    DsButton
  },
  setup() {
    return {
      args
    };
  },
  template: \`
        <div style="height: 300vh; padding: 24px; background: var(--raw-gray-50);">
            <p>Open the popover, then scroll the page down and back up.</p>
            <div style="margin-top: 40vh;">
                <popover :hide-when-detached="args.hideWhenDetached" title-text="Popover title">
                    <template #reference><ds-button>Popover reference</ds-button></template>
                    Bacon ipsum dolor amet t-bone meatball ground round turducken buffalo pork.
                </popover>
            </div>
        </div>
    \`
})`,...(re=(ae=v.parameters)==null?void 0:ae.docs)==null?void 0:re.source}}};const ut=["Interactive","PopoverMMaxHeightNoPointer","Manual","InfoHint","FeatureAnnouncement","Variants","ReferenceScrolledOutOfView"];export{B as FeatureAnnouncement,E as InfoHint,d as Interactive,_ as Manual,b as PopoverMMaxHeightNoPointer,v as ReferenceScrolledOutOfView,w as Variants,ut as __namedExportsOrder,lt as default};
