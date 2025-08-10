class Book3 {
	private id: number;
	private title: string;
	private author: string;
	private year: number;

	constructor(id: number, title: string, author: string, year: number) {
		this.id = id;
		this.title = title;
		this.author = author;
		this.year = year;
	}

	getId(): number {
		return this.id;
	}
	getInfo(): string {
		return `ID: ${this.id}, Tiêu đề: ${this.title}, Tác giả: ${this.author}, Năm xuất bản: ${this.year}`;
	}
	updateInfo(title: string, author: string, year: number): void {
		this.title = title;
		this.author = author;
		this.year = year;
	}
}

class Libraryyy {
	private books: Book3[] = [];

	addBook(book: Book3): void {
		this.books.push(book);
	}

	viewBooks(): void {
		if (this.books.length === 0) {
			console.log("Thư viện chưa có sách nào.");
			return;
		}
		this.books.forEach((book, index) => {
			console.log(`${index + 1}. ${book.getInfo()}`);
		});
	}

	deleteBookById(id: number): void {
		const initialLength = this.books.length;
		this.books = this.books.filter(book => book.getId() !== id);
		if (this.books.length < initialLength) {
			console.log(`Đã xóa sách có ID ${id}`);
		} else {
			console.log(`Không tìm thấy sách có ID ${id}`);
		}
	}

	updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number): void {
		const book = this.books.find(b => b.getId() === id);
		if (book) {
			book.updateInfo(newTitle, newAuthor, newYear);
			console.log(`Đã cập nhật sách có ID ${id}`);
		} else {
			console.log(`Không tìm thấy sách có ID ${id}`);
		}
	}
}

// Ví dụ sử dụng
const book1_ = new Book3(1, "Sách A", "Tác giả A", 2020);
const book2_ = new Book3(2, "Sách B", "Tác giả B", 2021);
const book3_ = new Book3(3, "Sách C", "Tác giả C", 2022);
const book4_ = new Book3(4, "Sách D", "Tác giả D", 2023);
const book5_ = new Book3(5, "Sách E", "Tác giả E", 2024);

const myLibrary2 = new Libraryyy();
myLibrary2.addBook(book1_);
myLibrary2.addBook(book2_);
myLibrary2.addBook(book3_);
myLibrary2.addBook(book4_);
myLibrary2.addBook(book5_);

console.log("--- Danh sách sách ban đầu ---");
myLibrary2.viewBooks();

// Xóa sách có id = 3
myLibrary2.deleteBookById(3);
console.log("--- Danh sách sau khi xóa sách có ID 3 ---");
myLibrary2.viewBooks();

// Cập nhật thông tin sách có id = 2
myLibrary2.updateBookById(2, "Sách B (Mới)", "Tác giả B (Mới)", 2025);
console.log("--- Danh sách sau khi cập nhật sách có ID 2 ---");
myLibrary2.viewBooks();
