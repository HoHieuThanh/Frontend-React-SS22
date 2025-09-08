import { Button, Col, Form, Row } from 'react-bootstrap'

function Ex8() {
  return (
    <div>
        <h2 className='text-center'>Đăng ký tài khoản</h2>
        <Form className='w-50 mx-auto'>
      <Row className="mb-3">
        <Form.Group as={Col} controlId="formGridEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="Nhập email" />
        </Form.Group>

        <Form.Group as={Col} controlId="formGridPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Nhập mật khẩu" />
        </Form.Group>
      </Row>

      <Form.Group className="mb-3" controlId="formGridName">
        <Form.Label>Họ vè tên</Form.Label>
        <Form.Control placeholder="Ví dụ: Nguyễn Văn A" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formGridAddress">
        <Form.Label>Địa chỉ</Form.Label>
        <Form.Control placeholder="Ví dụ: Thanh Xuân, Hà Nội" />
      </Form.Group>

      <Row className="mb-3">
        <Form.Group as={Col} controlId="formGridCity">
          <Form.Label>Thành phố</Form.Label>
          <Form.Select defaultValue="Hà Nội">
            <option>Hà Nội</option>
            <option>...</option>
          </Form.Select>
        </Form.Group>

        <Form.Group as={Col} controlId="formGridState">
          <Form.Label>Quận</Form.Label>
          <Form.Select defaultValue="Thanh Xuân">
            <option>Thanh Xuân</option>
            <option>...</option>
          </Form.Select>
        </Form.Group>

        <Form.Group as={Col} controlId="formGridZip">
          <Form.Label>Mã bưu điện</Form.Label>
          <Form.Control />
        </Form.Group>
      </Row>
        <Row className='mx-auto flex justify-content-center'>

      <Button className='w-50' variant="primary" type="submit">
        Submit
      </Button>
        </Row>
    </Form>
    </div>
  )
}

export default Ex8