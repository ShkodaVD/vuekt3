export interface Comment {
  id: number
  text: string
}

export interface Post {
  id: number
  title: string
  comments: Comment[]
}

export interface PostsState {
  posts: Post[]
}