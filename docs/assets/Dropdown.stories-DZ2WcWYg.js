import{_ as o,D as g,a as W,b as H}from"./Dropdown-_LT_VBeo.js";import{S as l}from"./SelectList-DDs0Y1IW.js";import{M as V}from"./Modal-3-iKun9o.js";import{_ as I,d as _}from"./Button-C24VVysr.js";import{I as Y,c as Z,a as K}from"./IconButton-BP3MsFJS.js";import{B as j}from"./BasicRichListItem-CVXGdfUB.js";import{r as h}from"./vue.esm-bundler-S9zc6Wpc.js";import{S as i}from"./SelectListItem-BSUo8-oj.js";import{S as Q}from"./SelectListItemDivider-CDg6g1xy.js";import{S as X}from"./SelectListSectionTitle-CU1c_u14.js";import{I as d}from"./Icon-BCNBiMEg.js";import{R as J,a as $}from"./RichListItem-CsjN1MP4.js";import"./PopoverTriggerReference-B8D-PfSb.js";import"./Primitive-DZpX8QWU.js";import"./index-Dm7VD4DC.js";import"./PopperContent-Q46ZxJO6.js";import"./Presence-BVs8m1Yx.js";import"./device-mzBmLsxe.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./FeatureIcon-CCm0-VHM.js";import"./TextGroup-CIbAZRxD.js";import"./Skeleton-Dph7qEcf.js";import"./index-CPvnfNuQ.js";import"./Tooltip-DGxAUyqd.js";import"./Divider-Cfx8bFqy.js";import"./fontawesome-CXWUXLFT.js";import"./Checkbox-BzlLxSA4.js";import"./Collection-VCss6lUH.js";import"./VisuallyHidden-C_eXOqFr.js";import"./VisuallyHiddenInput-r-p-ryZM.js";const ve={title:"Components/Dropdown",component:o},q=e=>({components:{Dropdown:o,SelectList:l,SelectListItem:i},setup(){return e},template:`
    <div style="position: relative">
      <dropdown :open="open"
                :append-to-body="appendToBody"
                :has-same-width="hasSameWidth"
                :radius="radius"
                :align="align"
                :max-height="maxHeight"
                :side-flip="sideFlip"
                :hide-when-detached="hideWhenDetached"
                :autofocus="autofocus">
        <template #reference="{ isOpen }"><span>Dropdown entry point {{ isOpen ? 'opened' : 'closed' }}</span>
        </template>
        <template #default="{ close }">
          <select-list>
            <select-list-item label="One" @click="close" />
            <select-list-item label="Two" @click="close" />
          </select-list>
        </template>
      </dropdown>
    </div>`}),s=q.bind({}),ee={radius:g.BOTH_EDGES,open:!1,appendToBody:!0,hasSameWidth:!1,maxHeight:"",align:W.START,sideFlip:!0,hideWhenDetached:!0,autofocus:H.ENABLED},z={radius:{control:"select",options:Object.values(g)},align:{control:"select",options:Object.values(W)},maxHeight:{control:"text"},hideWhenDetached:{control:"boolean",description:"On by default: the panel hides while its reference is out of view and shows again when it is back. Off: the panel keeps following the reference, also out of view."},autofocus:{control:"select",options:Object.values(H),description:"Whether focus moves into the panel on open. `disabled-on-touch-devices` keeps an input in the panel from opening the on-screen keyboard."}};s.argTypes=z;s.args=ee;s.parameters={design:{type:"figma",url:"https://www.figma.com/file/izQdYyiBR1GQgFkaOIfIJI/LMS---DS---Components?node-id=4010%3A69857"}};const p=e=>({components:{Dropdown:o,Modal:V,SelectList:l,SelectListItem:i},setup(){return e},template:`
    <modal header-title="Dropdown in a modal">
      <dropdown :append-to-body="appendToBody" has-same-width max-height="240px">
        <template #reference="{ isOpen }"><span>Dropdown entry point {{ isOpen ? 'opened' : 'closed' }}</span></template>
        <template #default="{ close }">
          <select-list>
            <select-list-item v-for="n in 30" :key="n" :label="'Item ' + n" @click="close" />
          </select-list>
        </template>
      </dropdown>
    </modal>`});p.args={appendToBody:!0};const m=()=>({components:{Dropdown:o,DsIconButton:Y,SelectList:l,SelectListItem:i,SelectListItemDivider:Q},setup(){const e=h("none");return{ICONS:d,ICON_BUTTON_COLORS:K,ICON_BUTTON_SIZES:Z,lastAction:e,run:(a,r)=>{e.value=a,r()}}},template:`
    <div style="display: flex; align-items: center; justify-content: flex-end; gap: 16px; padding: 24px;">
      <span>Last action: {{ lastAction }}</span>
      <dropdown align="end">
        <template #reference>
          <ds-icon-button
            :icon="ICONS.FA_ELLIPSIS_VERTICAL"
            :size="ICON_BUTTON_SIZES.MEDIUM"
            :color="ICON_BUTTON_COLORS.NEUTRAL"
            aria-label="More actions"
          />
        </template>
        <template #default="{ close }">
          <select-list>
            <select-list-item label="Edit" :icon-left="ICONS.FA_PEN_TO_SQUARE" @click="run('edit', close)" />
            <select-list-item label="Duplicate" :icon-left="ICONS.FA_COPY" @click="run('duplicate', close)" />
            <select-list-item label="Copy link" :icon-left="ICONS.FA_LINK" @click="run('copy link', close)" />
            <select-list-item-divider />
            <select-list-item label="Archive" :icon-left="ICONS.FA_BOX_ARCHIVE" @click="run('archive', close)" />
            <select-list-item label="Delete" :icon-left="ICONS.FA_TRASH_CAN" @click="run('delete', close)" />
          </select-list>
        </template>
      </dropdown>
    </div>`}),u=()=>({components:{Dropdown:o,DsButton:I,SelectList:l,SelectListItem:i},setup(){const e=["Last 7 days","Last 30 days","Last 12 months","All time"],t=h(e[1]);return{BUTTON_TYPES:_,ICONS:d,options:e,selected:t,select:(r,S)=>{t.value=r,S()}}},template:`
    <div style="padding: 24px;">
      <dropdown>
        <template #reference="{ isOpen }">
          <ds-button :type="BUTTON_TYPES.OUTLINED" :icon-right="isOpen ? ICONS.FA_ANGLE_UP : ICONS.FA_ANGLE_DOWN">
            {{ selected }}
          </ds-button>
        </template>
        <template #default="{ close }">
          <select-list>
            <select-list-item
              v-for="option in options"
              :key="option"
              :label="option"
              :is-selected="option === selected"
              @click="select(option, close)"
            />
          </select-list>
        </template>
      </dropdown>
    </div>`}),n=e=>({components:{Dropdown:o,DsButton:I,SelectList:l,SelectListItem:i,SelectListSectionTitle:X},setup(){const t=[{title:"Internal medicine",items:["Cardiology","Gastroenterology","Nephrology","Pulmonology","Endocrinology"]},{title:"Surgery",items:["General surgery","Orthopaedics","Neurosurgery","Urology"]},{title:"Other",items:["Paediatrics","Psychiatry","Dermatology","Ophthalmology","Radiology"]}],a=h("Cardiology");return{args:e,BUTTON_TYPES:_,ICONS:d,groups:t,selected:a}},template:`
    <div style="padding: 24px;">
      <dropdown :max-height="args.maxHeight">
        <template #reference="{ isOpen }">
          <ds-button :type="BUTTON_TYPES.OUTLINED" :icon-right="isOpen ? ICONS.FA_ANGLE_UP : ICONS.FA_ANGLE_DOWN">
            {{ selected }}
          </ds-button>
        </template>
        <template #default="{ close }">
          <select-list>
            <template v-for="group in groups" :key="group.title">
              <select-list-section-title :label="group.title" />
              <select-list-item
                v-for="item in group.items"
                :key="item"
                :label="item"
                :is-selected="item === selected"
                @click="selected = item; close()"
              />
            </template>
          </select-list>
        </template>
      </dropdown>
    </div>`});n.args={maxHeight:"240px"};n.argTypes={maxHeight:{control:"text"}};const O=()=>({components:{Dropdown:o,DsBasicRichListItem:j,DsIconButton:Y,SelectList:l,SelectListItem:i},setup(){const e=["Medicine course","Dentistry course","A product with a longer name that wraps inside the panel"],t=h(e[0]);return{DROPDOWN_RADIUSES:g,ICONS:d,ICON_BUTTON_COLORS:K,ICON_BUTTON_SIZES:Z,RICH_LIST_ITEM_BACKGROUND_COLOR:$,RICH_LIST_ITEM_SIZE:J,products:e,selected:t,select:(r,S)=>{t.value=r,S()}}},template:`
    <div style="padding: 24px; max-width: 400px;">
      <dropdown has-same-width :radius="DROPDOWN_RADIUSES.SINGLE_EDGE">
        <template #reference="{ isOpen, toggle }">
          <ds-basic-rich-list-item
            :size="RICH_LIST_ITEM_SIZE.MEDIUM"
            :is-draggable="false"
            :is-selectable="false"
            :has-actions-slot-divider="false"
            :background-color="RICH_LIST_ITEM_BACKGROUND_COLOR.NEUTRAL_WEAK"
            eyebrow="Study access · 12 months"
            is-eyebrow-uppercase
            :text="selected"
          >
            <template #actions>
              <ds-icon-button
                :icon="isOpen ? ICONS.FA_ANGLE_UP : ICONS.FA_ANGLE_DOWN"
                :size="ICON_BUTTON_SIZES.SMALL"
                :color="ICON_BUTTON_COLORS.NEUTRAL"
                aria-label="Change product"
                @click="toggle"
              />
            </template>
          </ds-basic-rich-list-item>
        </template>
        <template #default="{ close }">
          <select-list>
            <select-list-item
              v-for="product in products"
              :key="product"
              :label="product"
              :is-selected="product === selected"
              @click="select(product, close)"
            />
          </select-list>
        </template>
      </dropdown>
    </div>`}),c=e=>({components:{Dropdown:o,DsButton:I,SelectList:l,SelectListItem:i},setup(){return{args:e,BUTTON_TYPES:_,ICONS:d}},template:`
    <div style="height: 300vh; padding: 24px;">
      <p>Open the dropdown, then scroll the page down and back up.</p>
      <div style="margin-top: 40vh;">
        <dropdown :hide-when-detached="args.hideWhenDetached">
          <template #reference="{ isOpen }">
            <ds-button :type="BUTTON_TYPES.OUTLINED" :icon-right="isOpen ? ICONS.FA_ANGLE_UP : ICONS.FA_ANGLE_DOWN">
              Dropdown reference
            </ds-button>
          </template>
          <template #default="{ close }">
            <select-list>
              <select-list-item v-for="n in 8" :key="n" :label="'Item ' + n" @click="close" />
            </select-list>
          </template>
        </dropdown>
      </div>
    </div>`});c.args={hideWhenDetached:!0};c.argTypes={hideWhenDetached:z.hideWhenDetached};var N,T,f;s.parameters={...s.parameters,docs:{...(N=s.parameters)==null?void 0:N.docs,source:{originalSource:`args => ({
  components: {
    Dropdown,
    SelectList,
    SelectListItem
  },
  setup() {
    return args;
  },
  template: \`
    <div style="position: relative">
      <dropdown :open="open"
                :append-to-body="appendToBody"
                :has-same-width="hasSameWidth"
                :radius="radius"
                :align="align"
                :max-height="maxHeight"
                :side-flip="sideFlip"
                :hide-when-detached="hideWhenDetached"
                :autofocus="autofocus">
        <template #reference="{ isOpen }"><span>Dropdown entry point {{ isOpen ? 'opened' : 'closed' }}</span>
        </template>
        <template #default="{ close }">
          <select-list>
            <select-list-item label="One" @click="close" />
            <select-list-item label="Two" @click="close" />
          </select-list>
        </template>
      </dropdown>
    </div>\`
})`,...(f=(T=s.parameters)==null?void 0:T.docs)==null?void 0:f.source}}};var y,D,L;p.parameters={...p.parameters,docs:{...(y=p.parameters)==null?void 0:y.docs,source:{originalSource:`args => ({
  components: {
    Dropdown,
    Modal,
    SelectList,
    SelectListItem
  },
  setup() {
    return args;
  },
  template: \`
    <modal header-title="Dropdown in a modal">
      <dropdown :append-to-body="appendToBody" has-same-width max-height="240px">
        <template #reference="{ isOpen }"><span>Dropdown entry point {{ isOpen ? 'opened' : 'closed' }}</span></template>
        <template #default="{ close }">
          <select-list>
            <select-list-item v-for="n in 30" :key="n" :label="'Item ' + n" @click="close" />
          </select-list>
        </template>
      </dropdown>
    </modal>\`
})`,...(L=(D=p.parameters)==null?void 0:D.docs)==null?void 0:L.source}}};var E,A,C;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`() => ({
  components: {
    Dropdown,
    DsIconButton,
    SelectList,
    SelectListItem,
    SelectListItemDivider
  },
  setup() {
    const lastAction = ref('none');
    const run = (action: string, close: () => void) => {
      lastAction.value = action;
      close();
    };
    return {
      ICONS,
      ICON_BUTTON_COLORS,
      ICON_BUTTON_SIZES,
      lastAction,
      run
    };
  },
  template: \`
    <div style="display: flex; align-items: center; justify-content: flex-end; gap: 16px; padding: 24px;">
      <span>Last action: {{ lastAction }}</span>
      <dropdown align="end">
        <template #reference>
          <ds-icon-button
            :icon="ICONS.FA_ELLIPSIS_VERTICAL"
            :size="ICON_BUTTON_SIZES.MEDIUM"
            :color="ICON_BUTTON_COLORS.NEUTRAL"
            aria-label="More actions"
          />
        </template>
        <template #default="{ close }">
          <select-list>
            <select-list-item label="Edit" :icon-left="ICONS.FA_PEN_TO_SQUARE" @click="run('edit', close)" />
            <select-list-item label="Duplicate" :icon-left="ICONS.FA_COPY" @click="run('duplicate', close)" />
            <select-list-item label="Copy link" :icon-left="ICONS.FA_LINK" @click="run('copy link', close)" />
            <select-list-item-divider />
            <select-list-item label="Archive" :icon-left="ICONS.FA_BOX_ARCHIVE" @click="run('archive', close)" />
            <select-list-item label="Delete" :icon-left="ICONS.FA_TRASH_CAN" @click="run('delete', close)" />
          </select-list>
        </template>
      </dropdown>
    </div>\`
})`,...(C=(A=m.parameters)==null?void 0:A.docs)==null?void 0:C.source}}};var w,b,v;u.parameters={...u.parameters,docs:{...(w=u.parameters)==null?void 0:w.docs,source:{originalSource:`() => ({
  components: {
    Dropdown,
    DsButton,
    SelectList,
    SelectListItem
  },
  setup() {
    const options = ['Last 7 days', 'Last 30 days', 'Last 12 months', 'All time'];
    const selected = ref(options[1]);
    const select = (option: string, close: () => void) => {
      selected.value = option;
      close();
    };
    return {
      BUTTON_TYPES,
      ICONS,
      options,
      selected,
      select
    };
  },
  template: \`
    <div style="padding: 24px;">
      <dropdown>
        <template #reference="{ isOpen }">
          <ds-button :type="BUTTON_TYPES.OUTLINED" :icon-right="isOpen ? ICONS.FA_ANGLE_UP : ICONS.FA_ANGLE_DOWN">
            {{ selected }}
          </ds-button>
        </template>
        <template #default="{ close }">
          <select-list>
            <select-list-item
              v-for="option in options"
              :key="option"
              :label="option"
              :is-selected="option === selected"
              @click="select(option, close)"
            />
          </select-list>
        </template>
      </dropdown>
    </div>\`
})`,...(v=(b=u.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var U,R,B;n.parameters={...n.parameters,docs:{...(U=n.parameters)==null?void 0:U.docs,source:{originalSource:`args => ({
  components: {
    Dropdown,
    DsButton,
    SelectList,
    SelectListItem,
    SelectListSectionTitle
  },
  setup() {
    const groups = [{
      title: 'Internal medicine',
      items: ['Cardiology', 'Gastroenterology', 'Nephrology', 'Pulmonology', 'Endocrinology']
    }, {
      title: 'Surgery',
      items: ['General surgery', 'Orthopaedics', 'Neurosurgery', 'Urology']
    }, {
      title: 'Other',
      items: ['Paediatrics', 'Psychiatry', 'Dermatology', 'Ophthalmology', 'Radiology']
    }];
    const selected = ref('Cardiology');
    return {
      args,
      BUTTON_TYPES,
      ICONS,
      groups,
      selected
    };
  },
  template: \`
    <div style="padding: 24px;">
      <dropdown :max-height="args.maxHeight">
        <template #reference="{ isOpen }">
          <ds-button :type="BUTTON_TYPES.OUTLINED" :icon-right="isOpen ? ICONS.FA_ANGLE_UP : ICONS.FA_ANGLE_DOWN">
            {{ selected }}
          </ds-button>
        </template>
        <template #default="{ close }">
          <select-list>
            <template v-for="group in groups" :key="group.title">
              <select-list-section-title :label="group.title" />
              <select-list-item
                v-for="item in group.items"
                :key="item"
                :label="item"
                :is-selected="item === selected"
                @click="selected = item; close()"
              />
            </template>
          </select-list>
        </template>
      </dropdown>
    </div>\`
})`,...(B=(R=n.parameters)==null?void 0:R.docs)==null?void 0:B.source}}};var k,x,P;O.parameters={...O.parameters,docs:{...(k=O.parameters)==null?void 0:k.docs,source:{originalSource:`() => ({
  components: {
    Dropdown,
    DsBasicRichListItem,
    DsIconButton,
    SelectList,
    SelectListItem
  },
  setup() {
    const products = ['Medicine course', 'Dentistry course', 'A product with a longer name that wraps inside the panel'];
    const selected = ref(products[0]);
    const select = (product: string, close: () => void) => {
      selected.value = product;
      close();
    };
    return {
      DROPDOWN_RADIUSES,
      ICONS,
      ICON_BUTTON_COLORS,
      ICON_BUTTON_SIZES,
      RICH_LIST_ITEM_BACKGROUND_COLOR,
      RICH_LIST_ITEM_SIZE,
      products,
      selected,
      select
    };
  },
  template: \`
    <div style="padding: 24px; max-width: 400px;">
      <dropdown has-same-width :radius="DROPDOWN_RADIUSES.SINGLE_EDGE">
        <template #reference="{ isOpen, toggle }">
          <ds-basic-rich-list-item
            :size="RICH_LIST_ITEM_SIZE.MEDIUM"
            :is-draggable="false"
            :is-selectable="false"
            :has-actions-slot-divider="false"
            :background-color="RICH_LIST_ITEM_BACKGROUND_COLOR.NEUTRAL_WEAK"
            eyebrow="Study access · 12 months"
            is-eyebrow-uppercase
            :text="selected"
          >
            <template #actions>
              <ds-icon-button
                :icon="isOpen ? ICONS.FA_ANGLE_UP : ICONS.FA_ANGLE_DOWN"
                :size="ICON_BUTTON_SIZES.SMALL"
                :color="ICON_BUTTON_COLORS.NEUTRAL"
                aria-label="Change product"
                @click="toggle"
              />
            </template>
          </ds-basic-rich-list-item>
        </template>
        <template #default="{ close }">
          <select-list>
            <select-list-item
              v-for="product in products"
              :key="product"
              :label="product"
              :is-selected="product === selected"
              @click="select(product, close)"
            />
          </select-list>
        </template>
      </dropdown>
    </div>\`
})`,...(P=(x=O.parameters)==null?void 0:x.docs)==null?void 0:P.source}}};var F,G,M;c.parameters={...c.parameters,docs:{...(F=c.parameters)==null?void 0:F.docs,source:{originalSource:`args => ({
  components: {
    Dropdown,
    DsButton,
    SelectList,
    SelectListItem
  },
  setup() {
    return {
      args,
      BUTTON_TYPES,
      ICONS
    };
  },
  template: \`
    <div style="height: 300vh; padding: 24px;">
      <p>Open the dropdown, then scroll the page down and back up.</p>
      <div style="margin-top: 40vh;">
        <dropdown :hide-when-detached="args.hideWhenDetached">
          <template #reference="{ isOpen }">
            <ds-button :type="BUTTON_TYPES.OUTLINED" :icon-right="isOpen ? ICONS.FA_ANGLE_UP : ICONS.FA_ANGLE_DOWN">
              Dropdown reference
            </ds-button>
          </template>
          <template #default="{ close }">
            <select-list>
              <select-list-item v-for="n in 8" :key="n" :label="'Item ' + n" @click="close" />
            </select-list>
          </template>
        </dropdown>
      </div>
    </div>\`
})`,...(M=(G=c.parameters)==null?void 0:G.docs)==null?void 0:M.source}}};const Ue=["Interactive","InModal","ActionMenu","SingleSelect","ScrollableGroupedList","RichListTrigger","ReferenceScrolledOutOfView"];export{m as ActionMenu,p as InModal,s as Interactive,c as ReferenceScrolledOutOfView,O as RichListTrigger,n as ScrollableGroupedList,u as SingleSelect,Ue as __namedExportsOrder,ve as default};
