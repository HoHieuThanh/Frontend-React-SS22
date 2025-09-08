import { Alert } from 'react-bootstrap'

function Ex5() {
  return (
    <div>
        <Alert variant= "primary" dismissible>
          Thêm tài khoản thành công!
        </Alert>
        <Alert variant= "danger" dismissible>
            Thêm tài khoản thất bại!
        </Alert>
        <Alert variant= "warning" dismissible>
          Tên không được để trống!
        </Alert>
    </div>
  )
}

export default Ex5