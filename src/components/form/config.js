export const defaultFormSchema = {
  id: 'form_root',
  type: 'form',
  label: '表单',
  props: {
    name: '未命名表单',
    labelWidth: '100px',
    labelPosition: 'right',
    size: 'default',
    sizeMode: 'pc',
    columns: 1
  },
  children: []
}

export const componentCategories = [
  {
    name: 'basic',
    label: '基础组件',
    components: [
      'input',
      'textarea',
      'number',
      'password',
      'select',
      'radio',
      'checkbox',
      'switch',
      'slider',
      'rate'
    ]
  },
  {
    name: 'advanced',
    label: '高级组件',
    components: [
      'datePicker',
      'timePicker',
      'dateRange',
      'cascader',
      'upload',
      'richText',
      'colorPicker',
      'treeSelect'
    ]
  },
  {
    name: 'layout',
    label: '布局组件',
    components: [
      'grid',
      'tabs',
      'collapse',
      'divider',
      'card'
    ]
  },
  {
    name: 'container',
    label: '容器组件',
    components: [
      'subForm',
      'table',
      'group'
    ]
  },
  {
    name: 'display',
    label: '展示组件',
    components: [
      'text',
      'html',
      'alert',
      'image',
      'link'
    ]
  }
]

export const componentConfig = {
  input: {
    type: 'input',
    label: '单行输入',
    icon: 'Edit',
    category: 'basic',
    isField: true,
    props: {
      field: 'input_field',
      label: '单行输入',
      placeholder: '请输入',
      defaultValue: '',
      maxlength: null,
      showWordLimit: false,
      clearable: true,
      disabled: false,
      readonly: false,
      required: false,
      size: 'default'
    }
  },
  textarea: {
    type: 'textarea',
    label: '多行输入',
    icon: 'EditPen',
    category: 'basic',
    isField: true,
    props: {
      field: 'textarea_field',
      label: '多行输入',
      placeholder: '请输入',
      defaultValue: '',
      rows: 4,
      maxlength: null,
      showWordLimit: false,
      clearable: false,
      disabled: false,
      readonly: false,
      required: false,
      autosize: false
    }
  },
  number: {
    type: 'number',
    label: '数字输入',
    icon: 'Plus',
    category: 'basic',
    isField: true,
    props: {
      field: 'number_field',
      label: '数字输入',
      placeholder: '请输入数字',
      defaultValue: null,
      min: null,
      max: null,
      step: 1,
      precision: null,
      controls: true,
      disabled: false,
      required: false,
      size: 'default'
    }
  },
  password: {
    type: 'password',
    label: '密码输入',
    icon: 'Lock',
    category: 'basic',
    isField: true,
    props: {
      field: 'password_field',
      label: '密码输入',
      placeholder: '请输入密码',
      defaultValue: '',
      showPassword: true,
      maxlength: null,
      clearable: false,
      disabled: false,
      required: false,
      size: 'default'
    }
  },
  select: {
    type: 'select',
    label: '下拉选择',
    icon: 'ArrowDown',
    category: 'basic',
    isField: true,
    props: {
      field: 'select_field',
      label: '下拉选择',
      placeholder: '请选择',
      defaultValue: '',
      options: [
        { value: 'option1', label: '选项1' },
        { value: 'option2', label: '选项2' },
        { value: 'option3', label: '选项3' }
      ],
      multiple: false,
      clearable: true,
      filterable: false,
      disabled: false,
      required: false,
      size: 'default',
      dataSourceType: 'static',
      dataSourceConfig: null
    }
  },
  radio: {
    type: 'radio',
    label: '单选框组',
    icon: 'CircleCheck',
    category: 'basic',
    isField: true,
    props: {
      field: 'radio_field',
      label: '单选框组',
      defaultValue: '',
      options: [
        { value: 'option1', label: '选项1' },
        { value: 'option2', label: '选项2' },
        { value: 'option3', label: '选项3' }
      ],
      direction: 'horizontal',
      disabled: false,
      required: false,
      size: 'default',
      buttonStyle: false
    }
  },
  checkbox: {
    type: 'checkbox',
    label: '多选框组',
    icon: 'Check',
    category: 'basic',
    isField: true,
    props: {
      field: 'checkbox_field',
      label: '多选框组',
      defaultValue: [],
      options: [
        { value: 'option1', label: '选项1' },
        { value: 'option2', label: '选项2' },
        { value: 'option3', label: '选项3' }
      ],
      direction: 'horizontal',
      disabled: false,
      required: false,
      size: 'default',
      buttonStyle: false
    }
  },
  switch: {
    type: 'switch',
    label: '开关',
    icon: 'Switch',
    category: 'basic',
    isField: true,
    props: {
      field: 'switch_field',
      label: '开关',
      defaultValue: false,
      activeText: '',
      inactiveText: '',
      disabled: false,
      size: 'default'
    }
  },
  slider: {
    type: 'slider',
    label: '滑块',
    icon: 'Rank',
    category: 'basic',
    isField: true,
    props: {
      field: 'slider_field',
      label: '滑块',
      defaultValue: 0,
      min: 0,
      max: 100,
      step: 1,
      showInput: false,
      showStops: false,
      range: false,
      disabled: false
    }
  },
  rate: {
    type: 'rate',
    label: '评分',
    icon: 'Star',
    category: 'basic',
    isField: true,
    props: {
      field: 'rate_field',
      label: '评分',
      defaultValue: 0,
      max: 5,
      allowHalf: false,
      showText: false,
      showScore: false,
      disabled: false
    }
  },
  datePicker: {
    type: 'datePicker',
    label: '日期选择',
    icon: 'Calendar',
    category: 'advanced',
    isField: true,
    props: {
      field: 'date_field',
      label: '日期选择',
      placeholder: '请选择日期',
      defaultValue: '',
      dateType: 'date',
      format: 'YYYY-MM-DD',
      valueFormat: 'YYYY-MM-DD',
      clearable: true,
      disabled: false,
      required: false,
      size: 'default'
    }
  },
  timePicker: {
    type: 'timePicker',
    label: '时间选择',
    icon: 'Clock',
    category: 'advanced',
    isField: true,
    props: {
      field: 'time_field',
      label: '时间选择',
      placeholder: '请选择时间',
      defaultValue: '',
      format: 'HH:mm:ss',
      valueFormat: 'HH:mm:ss',
      clearable: true,
      disabled: false,
      required: false,
      size: 'default'
    }
  },
  dateRange: {
    type: 'dateRange',
    label: '日期范围',
    icon: 'Calendar',
    category: 'advanced',
    isField: true,
    props: {
      field: 'dateRange_field',
      label: '日期范围',
      placeholder: '开始日期',
      endPlaceholder: '结束日期',
      defaultValue: [],
      dateType: 'daterange',
      format: 'YYYY-MM-DD',
      valueFormat: 'YYYY-MM-DD',
      clearable: true,
      disabled: false,
      required: false,
      size: 'default'
    }
  },
  cascader: {
    type: 'cascader',
    label: '级联选择',
    icon: 'Share',
    category: 'advanced',
    isField: true,
    props: {
      field: 'cascader_field',
      label: '级联选择',
      placeholder: '请选择',
      defaultValue: [],
      options: [
        {
          value: '1',
          label: '选项1',
          children: [
            { value: '1-1', label: '子选项1-1' },
            { value: '1-2', label: '子选项1-2' }
          ]
        },
        {
          value: '2',
          label: '选项2',
          children: [
            { value: '2-1', label: '子选项2-1' }
          ]
        }
      ],
      clearable: true,
      filterable: false,
      disabled: false,
      required: false,
      size: 'default'
    }
  },
  upload: {
    type: 'upload',
    label: '文件上传',
    icon: 'Upload',
    category: 'advanced',
    isField: true,
    props: {
      field: 'upload_field',
      label: '文件上传',
      defaultValue: [],
      action: '/api/upload',
      multiple: false,
      accept: '',
      limit: 3,
      fileSize: 10,
      listType: 'text',
      drag: false,
      disabled: false,
      required: false
    }
  },
  richText: {
    type: 'richText',
    label: '富文本编辑器',
    icon: 'Document',
    category: 'advanced',
    isField: true,
    props: {
      field: 'richtext_field',
      label: '富文本编辑器',
      defaultValue: '',
      placeholder: '请输入内容',
      height: 300,
      disabled: false,
      required: false
    }
  },
  colorPicker: {
    type: 'colorPicker',
    label: '颜色选择',
    icon: 'Brush',
    category: 'advanced',
    isField: true,
    props: {
      field: 'color_field',
      label: '颜色选择',
      defaultValue: '#409EFF',
      showAlpha: false,
      disabled: false,
      size: 'default'
    }
  },
  treeSelect: {
    type: 'treeSelect',
    label: '树形选择',
    icon: 'Menu',
    category: 'advanced',
    isField: true,
    props: {
      field: 'tree_field',
      label: '树形选择',
      placeholder: '请选择',
      defaultValue: '',
      data: [
        {
          value: '1',
          label: '节点1',
          children: [
            { value: '1-1', label: '子节点1-1' }
          ]
        },
        {
          value: '2',
          label: '节点2'
        }
      ],
      multiple: false,
      clearable: true,
      filterable: false,
      disabled: false,
      required: false,
      size: 'default'
    }
  },
  grid: {
    type: 'grid',
    label: '栅格布局',
    icon: 'Grid',
    category: 'layout',
    isField: false,
    isContainer: true,
    props: {
      label: '栅格布局',
      columns: 2,
      gutter: 20
    },
    columns: [
      { span: 12, children: [] },
      { span: 12, children: [] }
    ]
  },
  tabs: {
    type: 'tabs',
    label: '标签页',
    icon: 'Files',
    category: 'layout',
    isField: false,
    isContainer: true,
    props: {
      label: '标签页',
      type: 'default'
    },
    tabs: [
      { label: '标签1', name: 'tab1', children: [] },
      { label: '标签2', name: 'tab2', children: [] }
    ]
  },
  collapse: {
    type: 'collapse',
    label: '折叠面板',
    icon: 'CaretBottom',
    category: 'layout',
    isField: false,
    isContainer: true,
    props: {
      label: '折叠面板',
      accordion: false
    },
    panels: [
      { title: '面板1', name: 'panel1', children: [] },
      { title: '面板2', name: 'panel2', children: [] }
    ]
  },
  divider: {
    type: 'divider',
    label: '分割线',
    icon: 'Minus',
    category: 'layout',
    isField: false,
    props: {
      label: '',
      contentPosition: 'center',
      direction: 'horizontal'
    }
  },
  card: {
    type: 'card',
    label: '卡片',
    icon: 'Postcard',
    category: 'layout',
    isField: false,
    isContainer: true,
    props: {
      label: '卡片标题',
      shadow: 'hover'
    },
    children: []
  },
  subForm: {
    type: 'subForm',
    label: '子表单',
    icon: 'DocumentCopy',
    category: 'container',
    isField: true,
    isContainer: true,
    props: {
      field: 'subform_field',
      label: '子表单',
      defaultValue: [],
      minItems: 0,
      maxItems: 10,
      canAdd: true,
      canDelete: true,
      required: false
    },
    children: []
  },
  table: {
    type: 'table',
    label: '动态表格',
    icon: 'Grid',
    category: 'container',
    isField: true,
    isContainer: true,
    props: {
      field: 'table_field',
      label: '动态表格',
      defaultValue: [],
      canAdd: true,
      canDelete: true,
      showIndex: true,
      border: true,
      stripe: false,
      required: false
    },
    columns: []
  },
  group: {
    type: 'group',
    label: '分组',
    icon: 'FolderOpened',
    category: 'container',
    isField: false,
    isContainer: true,
    props: {
      label: '分组标题',
      showBorder: true
    },
    children: []
  },
  text: {
    type: 'text',
    label: '文本展示',
    icon: 'Warning',
    category: 'display',
    isField: false,
    props: {
      content: '这是一段展示文本',
      fontSize: 14,
      fontWeight: 'normal',
      color: '#303133',
      align: 'left'
    }
  },
  html: {
    type: 'html',
    label: 'HTML 片段',
    icon: 'Platform',
    category: 'display',
    isField: false,
    props: {
      content: '<div>自定义 HTML 内容</div>'
    }
  },
  alert: {
    type: 'alert',
    label: '提示信息',
    icon: 'InfoFilled',
    category: 'display',
    isField: false,
    props: {
      title: '提示信息标题',
      description: '',
      type: 'info',
      closable: true,
      showIcon: true
    }
  },
  image: {
    type: 'image',
    label: '图片展示',
    icon: 'Picture',
    category: 'display',
    isField: false,
    props: {
      src: 'https://via.placeholder.com/200x100',
      alt: '图片',
      width: 200,
      fit: 'cover',
      fit: 'contain',
      rounded: false
    }
  },
  link: {
    type: 'link',
    label: '链接',
    icon: 'Link',
    category: 'display',
    isField: false,
    props: {
      text: '点击跳转',
      href: 'https://example.com',
      type: 'primary',
      underline: true,
      target: '_blank'
    }
  }
}

export function getComponentConfig(type) {
  return componentConfig[type] || null
}

export function getComponentsByCategory(categoryName) {
  const category = componentCategories.find(c => c.name === categoryName)
  if (!category) return []
  return category.components.map(type => componentConfig[type]).filter(Boolean)
}
