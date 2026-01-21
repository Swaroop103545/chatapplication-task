export interface Message {
  id: string
  senderId: string
  receiverId: string
  text?: string
  imageUrl?: string
  createdAt: number
  status: 'sent' | 'delivered' | 'seen'
}
