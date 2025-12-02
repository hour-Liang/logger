在<script></script>中使用logger
使用方法如下：

```typescript
import { logger } from "./loggerMain"
import { logLevel } from "./logLevel"

// 创建logger实例
const loggerInstance = logger.getInstance(logLevel.info)

loggerInstance.printLog("这是一条日志") 
// 输出：logLevel: info 这是一条日志

// 写入文件
loggerInstance.WriteFile("log.txt", "这是一条info日志")

// 读取文件
const fileContent = loggerInstance.ReadFile()
console.log(fileContent)
// 输出：log.txt,这是一条info日志
```