import{D as l,B as t,a as i}from"./Banner-DD_gmd-l.js";import{I as s}from"./Icon-CIZ16O8d.js";import{F as p}from"./FeatureIcon-Doxmg6g3.js";import"./vue.esm-bundler-S9zc6Wpc.js";import"./Button-BiA962D3.js";import"./Divider-Cfx8bFqy.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./IconButton-CYgzNb16.js";import"./device-mzBmLsxe.js";import"./fontawesome-DBgG7iuq.js";const{useArgs:m}=__STORYBOOK_MODULE_PREVIEW_API__,A={title:"Components/Banner",component:l},u=r=>{const[T,d]=m();return{components:{Banner:l},setup(){return r},data(){return{ICONS:Object.freeze(s)}},methods:{onIsExpandedUpdated(c){d({isExpanded:c})}},template:`
                <banner
                        :closable="closable"
                        :icon="ICONS[icon]"
                        :color="color"
                        :icon-color="iconColor"
                        :title="title"
                        :buttonText="buttonText"
                        :is-expanded="isExpanded"
                        :is-icon-hidden-on-mobile="isIconHiddenOnMobile"
                        :size="size"
                        :is-title-weak="isTitleWeak"
                        @update:isExpanded="onIsExpandedUpdated"
                >
                <template v-if="defaultText" #defaultText><span v-html="defaultText" /></template>
                <template v-if="expandedText" #expandedText>
                    <div v-html="expandedText" />
                </template>
                <template v-if="rightSlot" #rightSlot>
                    <div v-html="rightSlot" />
                </template>
                </banner>`}},e=u.bind({}),x={size:i.MEDIUM,color:t.DEFAULT,icon:null,iconColor:null,isIconHiddenOnMobile:!1,title:"Banner Title",isTitleWeak:!1,buttonText:"",closable:!1,isExpanded:!1,defaultText:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas ultrices malesuada vehicula. Mauris egestas scelerisque enim, condimentum aliquet arcu bibendum nec.",expandedText:"",rightSlot:""},b={closable:{control:"boolean"},icon:{control:"select",options:[null,...Object.keys(s)]},iconColor:{control:"select",options:[null,...Object.values(p)],description:"Applied only when color is default",if:{arg:"color",eq:t.DEFAULT}},isIconHiddenOnMobile:{control:"boolean"},color:{control:"select",options:Object.values(t)},title:{control:"text"},isTitleWeak:{control:"boolean"},buttonText:{control:"text"},defaultText:{control:"text"},expandedText:{control:"text"},rightSlot:{control:"text"},isExpanded:{control:"boolean"},size:{control:"select",options:Object.values(i)}};e.argTypes=b;e.args=x;e.parameters={design:{type:"figma",url:"https://www.figma.com/file/izQdYyiBR1GQgFkaOIfIJI/LMS---DS---Components?node-id=3696%3A68274"}};var n,o,a;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`args => {
  const [_, updateArgs] = useArgs();
  return {
    components: {
      Banner
    },
    setup() {
      return args;
    },
    data() {
      return {
        ICONS: Object.freeze(ICONS)
      };
    },
    methods: {
      onIsExpandedUpdated(isExpanded) {
        updateArgs({
          isExpanded
        });
      }
    },
    template: \`
                <banner
                        :closable="closable"
                        :icon="ICONS[icon]"
                        :color="color"
                        :icon-color="iconColor"
                        :title="title"
                        :buttonText="buttonText"
                        :is-expanded="isExpanded"
                        :is-icon-hidden-on-mobile="isIconHiddenOnMobile"
                        :size="size"
                        :is-title-weak="isTitleWeak"
                        @update:isExpanded="onIsExpandedUpdated"
                >
                <template v-if="defaultText" #defaultText><span v-html="defaultText" /></template>
                <template v-if="expandedText" #expandedText>
                    <div v-html="expandedText" />
                </template>
                <template v-if="rightSlot" #rightSlot>
                    <div v-html="rightSlot" />
                </template>
                </banner>\`
  };
}`,...(a=(o=e.parameters)==null?void 0:o.docs)==null?void 0:a.source}}};const B=["Interactive"];export{e as Interactive,B as __namedExportsOrder,A as default};
