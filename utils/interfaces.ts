export interface blockProps {
    name:string
    visibility: boolean
    onPress:()=>void
    show:boolean
    disabled: boolean
    motive:number
}
export interface historyItem{
    day:any
    hour:any
    mode:string
    motive:string
    moves:number
    index:number
}