export interface Welcome {
  post: Post[];
  category: Category[];
}

export interface Category {
  all: CategoryAll[];
  template: string;
  title: string;
  class_name: string;
}

export interface CategoryAll {
  category_link: string;
  name: string;
}

export interface Post {
  all: PostAll[];
  template: string;
  title: string;
  class_name: string;
}

export interface PostAll {
  post_image: string;
  post_image_html: string;
  ID: number;
  post_title: string;
  post_link: string;
  custom_field_BookTitle: string;
  custom_field_Author: string;
}
