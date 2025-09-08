import { Dropdown, DropdownButton } from 'react-bootstrap'

function Ex4() {
  return (
    <div>
        <DropdownButton variant="" id="dropdown-basic-button" title="Nguyễn Văn A">
            <Dropdown.Item href="#/action-1">Cài đặt</Dropdown.Item>
            <Dropdown.Item href="#/action-2">Đổi mật khẩu</Dropdown.Item>
            <Dropdown.Item href="#/action-3">Đăng xuất</Dropdown.Item>
        </DropdownButton>
    </div>
  )
}

export default Ex4