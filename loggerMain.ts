import { printLogger } from "./LoggerPrint"
import { logLevel } from "./logLevel"

export class logger implements printLogger {
    private logLevel: logLevel
    private filePath: string = "" // 文件路径
    private fileData: string = "" // 文件数据
    private constructor(logLevel: logLevel) {
        this.logLevel = logLevel
    }
    // 单例实例
    private static instance: logger
    // 静态方法获取单例实例
    public static getInstance(logLevel: logLevel): logger {
        if (!logger.instance) {
            logger.instance = new logger(logLevel)
        }
        return logger.instance
    }
    
    public printLog(msg: string): void {
        console.log("logLevel:",this.logLevel,msg)
    }

    public WriteFile(filePath: string,fileData: string): void {
        console.log("WriteFile:",filePath, fileData)
        this.fileData = fileData
        this.filePath = filePath
    }
    public ReadFile(): string {
        return this.filePath + "," + this.fileData
    }
}
