import React from 'react'
import { Modal } from 'antd'

function MyModal({ isOpen, onClose }) {
    
    return (
        <Modal
        open={isOpen}
        title="提示信息"
        onCancel={onClose}
        onOk={onClose}
            width={400}
            centered
        
      >
        <p>弹窗内容</p>
        <p style={{color:'#999',marginTop:'8px'}}>点击确定，右上角/蒙层都能关闭</p>
      </Modal>
    )
}

export default MyModal