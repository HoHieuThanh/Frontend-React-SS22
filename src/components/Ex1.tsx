import { Button, Flex } from "antd"

function Ex1() {
  return (
    <>
    <Flex gap="small" wrap>
          <Button color="blue" variant="solid">
            Lưu
          </Button>
          <Button style={{background: "gray", color: "white"}} variant="solid">
            Hủy
          </Button>
          <Button color="green" variant="solid">
            Thành công
          </Button>
          <Button color="yellow" variant="solid">
            Cảnh báo
          </Button>
          <Button color="danger" variant="solid">
            Báo lỗi
          </Button>
          <Button type="link">
            Thông tin
          </Button>
          
        </Flex>
    </>
  )
}

export default Ex1