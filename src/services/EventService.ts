// 无需导入 axios，直接使用 fetch
const baseUrl = 'https://my-json-server.typicode.com/9H-HGFJFX/event-mock-server'

export default {
  getEvents() {
    // 返回 fetch  promise
    return fetch(`${baseUrl}/events`)
      .then(response => {
        if (!response.ok) throw new Error(`请求失败：${response.status}`)
        return response.json() // 解析 JSON 数据
      })
  }
}