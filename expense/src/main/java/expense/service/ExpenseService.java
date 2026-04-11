package expense.service;

import expense.entity.Expense;
import expense.repository.ExpenseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    public List<Expense> getAll() {
        return expenseRepository.findAllByOrderByCreatedAtDesc();
    }

    public Expense save(String description, Integer amount) {
        Expense expense = new Expense(description, amount);
        return expenseRepository.save(expense);
    }
}